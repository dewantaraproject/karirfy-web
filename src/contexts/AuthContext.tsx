import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { Session, User } from "@supabase/supabase-js";
import type { CareerGoal, ProfileRecord } from "../types";
import {
  clearAllLocalUserSessionData,
  KIPRAH_STORAGE_KEYS,
  performSessionTeardown,
} from "../lib/sessionCleanup";
import {
  deleteRemoteAccount,
  getSafeSession,
  readOfflineAuthUser,
  signOutSupabase,
  supabase,
  withTimeout,
} from "../lib/supabase";
import { setOfflineAttemptOwner } from "../lib/offlineSyncService";
import { setStudyVaultOwner } from "../lib/studyVaultSyncService";
import { resetFunnelSessionKey, trackFunnelEvent } from "../lib/funnelAnalytics";
import {
  migrateGuestSnapshotToAccount,
  restoreGuestSnapshotLocally,
  snapshotGuestLocalData,
  type GuestLocalSnapshot,
} from "../lib/guestMigration";

export const DEFAULT_GUEST_PROFILE: ProfileRecord = {
  id: "guest",
  name: "Mode Tamu",
  email: "",
  careerGoal: "CPNS",
  target_accuracy: 80,
  tier: "Starter",
  is_premium: false,
  premium_expiry_date: null,
  education: "Sarjana (S1)",
  institution: "",
  major: "",
  bio: "",
  target_instansi: null,
  target_formasi: null,
};

const STUDY_OWNER_KEY = "karirfy_study_owner";

interface AuthContextValue {
  authReady: boolean;
  session: Session | null;
  user: User | null;
  userId: string | null;
  isGuest: boolean;
  passwordRecoveryMode: boolean;
  clearPasswordRecovery: () => void;
  profile: ProfileRecord;
  setProfile: React.Dispatch<React.SetStateAction<ProfileRecord>>;
  refreshProfile: () => Promise<void>;
  updateProfilePatch: (patch: Partial<ProfileRecord>) => Promise<void>;
  applyQrSessionTokens: (tokens: { access_token: string; refresh_token: string }) => Promise<User | null>;
  enterGuestMode: (careerGoal?: CareerGoal) => void;
  exitGuestMode: () => void;
  signOut: () => Promise<void>;
  deleteAccount: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [authReady, setAuthReady] = useState(false);
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [passwordRecoveryMode, setPasswordRecoveryMode] = useState(false);
  const [isGuest, setIsGuest] = useState<boolean>(() => {
    try {
      return localStorage.getItem(KIPRAH_STORAGE_KEYS.guestMode) === "true";
    } catch {
      return false;
    }
  });

  const [profile, setProfile] = useState<ProfileRecord>(() => {
    try {
      const raw = localStorage.getItem(KIPRAH_STORAGE_KEYS.guestProfile);
      if (raw) {
        return { ...DEFAULT_GUEST_PROFILE, ...JSON.parse(raw) };
      }
    } catch {
      // ignore parse errors
    }
    return DEFAULT_GUEST_PROFILE;
  });

  const lastSyncedUserIdRef = useRef<string | null>(null);
  const trackedLoginUserIdRef = useRef<string | null>(null);
  const profileSyncSeqRef = useRef(0);

  const clearPasswordRecovery = useCallback(() => {
    setPasswordRecoveryMode(false);
  }, []);

  const syncUserProfile = useCallback(async (activeUser: User | null, options?: { force?: boolean }) => {
    const seq = ++profileSyncSeqRef.current;

    if (!activeUser) {
      lastSyncedUserIdRef.current = null;
      setSession(null);
      setUser(null);
      await Promise.all([
        setOfflineAttemptOwner(null, false),
        Promise.resolve(setStudyVaultOwner(null)),
      ]);
      return;
    }

    if (!options?.force && lastSyncedUserIdRef.current === activeUser.id) {
      setUser(activeUser);
      return;
    }
    lastSyncedUserIdRef.current = activeUser.id;

    let shouldCleanLocalSandbox = false;
    let guestSnapshot: GuestLocalSnapshot | null = null;
    try {
      const prevOwner = localStorage.getItem(STUDY_OWNER_KEY);
      const wasGuest = localStorage.getItem(KIPRAH_STORAGE_KEYS.guestMode) === "true";
      if (wasGuest) {
        guestSnapshot = snapshotGuestLocalData();
      }
      if (wasGuest || (prevOwner && prevOwner !== activeUser.id)) {
        shouldCleanLocalSandbox = true;
      }
      if (shouldCleanLocalSandbox) {
        clearAllLocalUserSessionData({
          preserveTheme: true,
          preserveAuthSession: true,
        });
      }
      localStorage.setItem(STUDY_OWNER_KEY, activeUser.id);
      localStorage.removeItem(KIPRAH_STORAGE_KEYS.guestMode);
      if (guestSnapshot) {
        restoreGuestSnapshotLocally(guestSnapshot);
      }
    } catch {
      // ignore storage error
    }

    await Promise.all([
      setOfflineAttemptOwner(activeUser.id, shouldCleanLocalSandbox),
      Promise.resolve(setStudyVaultOwner(activeUser.id)),
    ]);

    if (guestSnapshot) {
      await migrateGuestSnapshotToAccount(activeUser.id, guestSnapshot).catch(() => {});
    }

    setUser(activeUser);
    setIsGuest(false);

    const email = activeUser.email || "";
    const metaName =
      typeof activeUser.user_metadata?.name === "string"
        ? activeUser.user_metadata.name
        : email.split("@")[0] || "Pembelajar";
    const metaAvatar =
      typeof activeUser.user_metadata?.avatar_url === "string"
        ? activeUser.user_metadata.avatar_url
        : undefined;

    try {
      const baseColumns =
        "id, name, username, avatar, careerGoal, target_accuracy, tier, is_premium, premium_expiry_date, phone, education, institution, major, bio";
      const extendedColumns = `${baseColumns}, target_instansi, target_formasi`;

      let queryRes = await withTimeout(
        supabase
          .from("profiles")
          .select(extendedColumns)
          .eq("id", activeUser.id)
          .maybeSingle(),
        5000,
      );

      if (
        queryRes.error &&
        (queryRes.error.code === "42703" ||
          queryRes.error.code === "PGRST204" ||
          /target_instansi|target_formasi/i.test(queryRes.error.message || ""))
      ) {
        queryRes = await withTimeout(
          supabase
            .from("profiles")
            .select(baseColumns)
            .eq("id", activeUser.id)
            .maybeSingle(),
          5000,
        );
      }

      const { data, error } = queryRes;

      if (seq !== profileSyncSeqRef.current) return;

      if (error) {
        setProfile((prev) =>
          prev.id === activeUser.id
            ? prev
            : {
                ...DEFAULT_GUEST_PROFILE,
                id: activeUser.id,
                name: metaName,
                email,
                avatar: metaAvatar,
                careerGoal: guestSnapshot?.careerGoal || "CPNS",
              },
        );
        return;
      }

      if (data) {
        const row = data as Record<string, unknown>;
        const resolvedCareerGoal =
          (typeof row.careerGoal === "string" && row.careerGoal) ||
          guestSnapshot?.careerGoal ||
          "CPNS";
        setProfile({
          id: activeUser.id,
          name: (typeof row.name === "string" && row.name) || metaName,
          username: typeof row.username === "string" ? row.username : undefined,
          email,
          phone: typeof row.phone === "string" ? row.phone : undefined,
          avatar: (typeof row.avatar === "string" && row.avatar) || metaAvatar,
          careerGoal: resolvedCareerGoal,
          target_accuracy: Number(row.target_accuracy) || 80,
          tier: (typeof row.tier === "string" && row.tier) || "Starter",
          is_premium: Boolean(row.is_premium),
          premium_expiry_date:
            typeof row.premium_expiry_date === "string" ? row.premium_expiry_date : null,
          education: (typeof row.education === "string" && row.education) || "Sarjana (S1)",
          institution: typeof row.institution === "string" ? row.institution : "",
          major: typeof row.major === "string" ? row.major : "",
          bio: typeof row.bio === "string" ? row.bio : "",
          target_instansi: typeof row.target_instansi === "string" ? row.target_instansi : null,
          target_formasi: typeof row.target_formasi === "string" ? row.target_formasi : null,
        });
      } else {
        setProfile({
          ...DEFAULT_GUEST_PROFILE,
          id: activeUser.id,
          name: metaName,
          email,
          avatar: metaAvatar,
          careerGoal: guestSnapshot?.careerGoal || "CPNS",
        });
      }
    } catch {
      if (seq !== profileSyncSeqRef.current) return;
      setProfile((prev) =>
        prev.id === activeUser.id
          ? prev
          : {
              ...DEFAULT_GUEST_PROFILE,
              id: activeUser.id,
              name: metaName,
              email,
              avatar: metaAvatar,
              careerGoal: guestSnapshot?.careerGoal || "CPNS",
            },
      );
    }
  }, []);

  useEffect(() => {
    let mounted = true;
    const safety = window.setTimeout(() => {
      if (mounted) setAuthReady(true);
    }, 6000);

    void getSafeSession().then(({ session: initialSession, user: initialUser }) => {
      if (!mounted) return;
      setSession(initialSession);
      let storedOwner: string | undefined;
      try {
        storedOwner = localStorage.getItem(STUDY_OWNER_KEY) ?? undefined;
      } catch {
        storedOwner = undefined;
      }
      const fallbackOffline = !initialUser ? readOfflineAuthUser(storedOwner) : null;
      void syncUserProfile(initialUser ?? fallbackOffline, { force: true }).finally(() => {
        window.clearTimeout(safety);
        if (mounted) setAuthReady(true);
      });
    });

    const { data: listener } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!mounted) return;
      if (event === "PASSWORD_RECOVERY") {
        setPasswordRecoveryMode(true);
      }
      if (event === "SIGNED_OUT") {
        trackedLoginUserIdRef.current = null;
        resetFunnelSessionKey();
        setPasswordRecoveryMode(false);
        setSession(null);
        void syncUserProfile(null, { force: true }).finally(() => {
          if (mounted) setAuthReady(true);
        });
        return;
      }
      if (
        event === "SIGNED_IN" &&
        nextSession?.user &&
        trackedLoginUserIdRef.current !== nextSession.user.id &&
        lastSyncedUserIdRef.current !== nextSession.user.id
      ) {
        trackedLoginUserIdRef.current = nextSession.user.id;
        const provider =
          typeof nextSession.user.app_metadata?.provider === "string"
            ? nextSession.user.app_metadata.provider
            : "email";
        trackFunnelEvent(
          "login_complete",
          "auth_login",
          { method: provider },
          { isAuthenticated: true, isPro: false },
        );
      }
      if (event === "INITIAL_SESSION") {
        if (!nextSession?.user && typeof navigator !== "undefined" && navigator.onLine === false) {
          return;
        }
        if (nextSession?.user && nextSession.user.id === lastSyncedUserIdRef.current) {
          setSession(nextSession);
          return;
        }
      }
      setSession(nextSession);
      const shouldForce = event === "SIGNED_IN" || event === "USER_UPDATED";
      void syncUserProfile(nextSession?.user ?? null, { force: shouldForce }).finally(() => {
        if (mounted) setAuthReady(true);
      });
    });

    return () => {
      mounted = false;
      window.clearTimeout(safety);
      listener.subscription.unsubscribe();
    };
  }, [syncUserProfile]);

  const refreshProfile = useCallback(async () => {
    if (user) {
      await syncUserProfile(user, { force: true });
    }
  }, [user, syncUserProfile]);

  const updateProfilePatch = useCallback(
    async (patch: Partial<ProfileRecord>) => {
      let previousProfile: ProfileRecord | null = null;
      setProfile((prev) => {
        previousProfile = prev;
        const next = { ...prev, ...patch };
        if (!user) {
          try {
            localStorage.setItem(KIPRAH_STORAGE_KEYS.guestProfile, JSON.stringify(next));
          } catch {
            // ignore
          }
        }
        return next;
      });

      if (user) {
        const dbPatch: Record<string, unknown> = {
          updated_at: new Date().toISOString(),
        };
        if (patch.name !== undefined) dbPatch.name = patch.name;
        if (patch.avatar !== undefined) dbPatch.avatar = patch.avatar;
        if (patch.username !== undefined) dbPatch.username = patch.username;
        if (patch.phone !== undefined) dbPatch.phone = patch.phone;
        if (patch.careerGoal !== undefined) dbPatch.careerGoal = patch.careerGoal;
        if (patch.target_accuracy !== undefined) dbPatch.target_accuracy = patch.target_accuracy;
        if (patch.education !== undefined) dbPatch.education = patch.education;
        if (patch.institution !== undefined) dbPatch.institution = patch.institution;
        if (patch.major !== undefined) dbPatch.major = patch.major;
        if (patch.bio !== undefined) dbPatch.bio = patch.bio;
        if (patch.target_instansi !== undefined) dbPatch.target_instansi = patch.target_instansi;
        if (patch.target_formasi !== undefined) dbPatch.target_formasi = patch.target_formasi;

        try {
          const { error } = await withTimeout(
            supabase.from("profiles").update(dbPatch).eq("id", user.id),
            6000,
          );
          if (error) {
            throw new Error(error.message || "Gagal menyimpan perubahan profil ke server.");
          }
        } catch (err) {
          if (previousProfile) {
            setProfile(previousProfile);
          }
          throw err instanceof Error
            ? err
            : new Error("Gagal menyimpan perubahan profil ke server.");
        }
      }
    },
    [user],
  );

  const applyQrSessionTokens = useCallback(
    async (tokens: { access_token: string; refresh_token: string }) => {
      const { data, error } = await withTimeout(
        supabase.auth.setSession({
          access_token: tokens.access_token,
          refresh_token: tokens.refresh_token,
        }),
        12000,
      );
      if (error) throw error;
      let resolvedUser = data.user ?? data.session?.user ?? null;
      if (!resolvedUser) {
        const userRes = await withTimeout(supabase.auth.getUser(), 8000);
        resolvedUser = userRes.data.user ?? null;
      }
      setSession(data.session ?? null);
      if (resolvedUser && trackedLoginUserIdRef.current !== resolvedUser.id) {
        trackedLoginUserIdRef.current = resolvedUser.id;
        trackFunnelEvent(
          "login_complete",
          "auth_qr_sync",
          { method: "qr" },
          { isAuthenticated: true, isPro: false },
        );
      }
      await syncUserProfile(resolvedUser, { force: true });
      return resolvedUser;
    },
    [syncUserProfile],
  );

  const enterGuestMode = useCallback((careerGoal: CareerGoal = "CPNS") => {
    clearAllLocalUserSessionData({ preserveTheme: true });
    lastSyncedUserIdRef.current = null;
    const nextProfile: ProfileRecord = {
      ...DEFAULT_GUEST_PROFILE,
      careerGoal,
    };
    try {
      localStorage.setItem(STUDY_OWNER_KEY, "guest");
      localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
      localStorage.setItem(KIPRAH_STORAGE_KEYS.guestProfile, JSON.stringify(nextProfile));
    } catch {
      // ignore
    }
    setProfile(nextProfile);
    setIsGuest(true);
    trackFunnelEvent(
      "guest_start",
      "auth_guest",
      { career_goal: careerGoal },
      { isAuthenticated: false, isPro: false },
    );
  }, []);

  const exitGuestMode = useCallback(() => {
    clearAllLocalUserSessionData({ preserveTheme: true });
    resetFunnelSessionKey();
    setIsGuest(false);
    setProfile(DEFAULT_GUEST_PROFILE);
  }, []);

  const signOut = useCallback(async () => {
    lastSyncedUserIdRef.current = null;
    trackedLoginUserIdRef.current = null;
    resetFunnelSessionKey();
    setPasswordRecoveryMode(false);
    try {
      await signOutSupabase();
    } catch {
      // ignore network error on local signout
    }
    await performSessionTeardown({ preserveTheme: true });
    setSession(null);
    setUser(null);
    setIsGuest(false);
    setProfile(DEFAULT_GUEST_PROFILE);
  }, []);

  const deleteAccount = useCallback(async () => {
    if (!user?.id) {
      throw new Error("Masuk dengan akun terdaftar untuk menghapus akun.");
    }
    const uid = user.id;
    // Cancel in-flight background pushes before deleting remote account
    setStudyVaultOwner(null);
    await setOfflineAttemptOwner(null, true);

    // Best-effort cleanup of uploaded avatar objects in profiles bucket
    try {
      const { data: files } = await withTimeout(
        supabase.storage.from("profiles").list(uid, { limit: 100 }),
        5000,
      );
      if (Array.isArray(files) && files.length > 0) {
        const paths = files
          .filter((f) => Boolean(f.name))
          .map((f) => `${uid}/${f.name}`);
        if (paths.length > 0) {
          await withTimeout(supabase.storage.from("profiles").remove(paths), 5000);
        }
      }
    } catch {
      // ignore storage cleanup errors so account deletion can still proceed
    }

    await deleteRemoteAccount(uid);
    lastSyncedUserIdRef.current = null;
    trackedLoginUserIdRef.current = null;
    resetFunnelSessionKey();
    setPasswordRecoveryMode(false);
    await performSessionTeardown({ preserveTheme: true });
    setSession(null);
    setUser(null);
    setIsGuest(false);
    setProfile(DEFAULT_GUEST_PROFILE);
  }, [user]);

  return (
    <AuthContext.Provider
      value={{
        authReady,
        session,
        user,
        userId: user?.id ?? null,
        isGuest,
        passwordRecoveryMode,
        clearPasswordRecovery,
        profile,
        setProfile,
        refreshProfile,
        updateProfilePatch,
        applyQrSessionTokens,
        enterGuestMode,
        exitGuestMode,
        signOut,
        deleteAccount,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used inside AuthProvider");
  return ctx;
}
