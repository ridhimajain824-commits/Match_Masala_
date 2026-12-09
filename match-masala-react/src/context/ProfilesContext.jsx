import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import { api, clearToken, getToken, saveToken } from "../api.js";
import { CURRENT_USER_KEY, WISHLIST_KEY, readWishlist } from "../utils/storage.js";
import {
  toDetailProfile,
  toExploreCard,
  toTrendingCard,
  userIdFromEmail,
} from "../utils/profileAdapters.js";
import builtInProfiles from "../data/profiles.js";
import trendingProfiles from "../data/trendingProfiles.js";
import exploreProfiles from "../data/exploreProfiles.js";

// =====================================================
// CONTEXT (useContext topic)
// Shared state for every page: the people who signed up (loaded from the server, so they are
// the same on every PC), the logged-in account, the wishlist, and the functions that change them.
// Pages read it with useProfiles(). Nothing has to be passed down through props.
// =====================================================
const ProfilesContext = createContext(null);

export function ProfilesProvider({ children }) {
  const location = useLocation();

  // Public profiles from the server: [{ id, profile }]
  const [signedUpAccounts, setSignedUpAccounts] = useState([]);
  const [accountsLoaded, setAccountsLoaded] = useState(false);
  // The logged-in person: { email, profile } or null
  const [currentAccount, setCurrentAccount] = useState(null);
  // true once we know whether a saved session is valid
  const [sessionChecked, setSessionChecked] = useState(false);
  // Ids of the profiles the visitor saved with the heart (wishlist, stored on this PC)
  const [wishlist, setWishlist] = useState(readWishlist);

  // useEffect + async: fetch the public list from the server
  const refreshAccounts = useCallback(async () => {
    try {
      const data = await api.listAccounts();
      setSignedUpAccounts(data.accounts);
    } catch (error) {
      // Keep whatever list we had. The built-in profiles still show.
    } finally {
      setAccountsLoaded(true);
    }
  }, []);

  // On the first load: get the public list and, if a session is saved, the logged-in account
  useEffect(() => {
    refreshAccounts();
    if (getToken()) {
      api
        .me()
        .then((data) => setCurrentAccount(data))
        .catch((error) => {
          // The saved session is no longer valid (for example, the account was deleted)
          if (error.status === 401) clearToken();
        })
        .finally(() => setSessionChecked(true));
    } else {
      setSessionChecked(true);
    }
  }, [refreshAccounts]);

  // Refresh the public list when a visitor opens the home or explore page,
  // so people who signed up on another PC appear without a full reload.
  useEffect(() => {
    if (location.pathname === "/" || location.pathname === "/explore") refreshAccounts();
  }, [location.pathname, refreshAccounts]);

  // Sign up: the server saves the account and returns a session token
  const createAccount = useCallback(
    async (profileData) => {
      try {
        const data = await api.signup(profileData);
        saveToken(data.token);
        localStorage.setItem(CURRENT_USER_KEY, data.account.email);
        setCurrentAccount(data.account);
        refreshAccounts();
        return { ok: true };
      } catch (error) {
        return { ok: false, error: error.message, status: error.status };
      }
    },
    [refreshAccounts]
  );

  // Log in: the server checks the email and password
  const login = useCallback(async (email, password) => {
    try {
      const data = await api.login(email, password);
      saveToken(data.token);
      localStorage.setItem(CURRENT_USER_KEY, data.account.email);
      setCurrentAccount(data.account);
      return { ok: true };
    } catch (error) {
      return { ok: false, error: error.message, status: error.status };
    }
  }, []);

  // Log out: tell the server, and forget the session on this PC
  const logout = useCallback(async () => {
    try {
      await api.logout();
    } catch (error) {
      // Even if the server cannot be reached, log out on this PC
    }
    clearToken();
    localStorage.removeItem(CURRENT_USER_KEY);
    setCurrentAccount(null);
  }, []);

  // Edit the logged-in profile. Returns { ok, error }.
  const updateProfile = useCallback(
    async (changes) => {
      try {
        const data = await api.updateMe(changes);
        setCurrentAccount(data);
        refreshAccounts();
        return { ok: true };
      } catch (error) {
        return { ok: false, error: error.message };
      }
    },
    [refreshAccounts]
  );

  // Delete the logged-in account. It disappears from every PC's lists.
  const deleteAccount = useCallback(async () => {
    try {
      await api.deleteMe();
    } catch (error) {
      return { ok: false, error: error.message };
    }
    clearToken();
    localStorage.removeItem(CURRENT_USER_KEY);
    setCurrentAccount(null);
    refreshAccounts();
    return { ok: true };
  }, [refreshAccounts]);

  // Add the profile to the wishlist, or remove it if it is already there
  const toggleWishlist = useCallback(
    (profileId) => {
      const nextWishlist = wishlist.includes(profileId)
        ? wishlist.filter((id) => id !== profileId)
        : [...wishlist, profileId];
      try {
        localStorage.setItem(WISHLIST_KEY, JSON.stringify(nextWishlist));
      } catch (error) {
        // Storage full or blocked: still update the heart for this visit
      }
      setWishlist(nextWishlist);
    },
    [wishlist]
  );

  // Everyone who signed up, except the logged-in person (your own card is not shown to you).
  // Newest first.
  const currentId = currentAccount ? userIdFromEmail(currentAccount.email) : null;
  const otherSignedUp = useMemo(
    () => signedUpAccounts.filter((account) => account.id !== currentId).slice().reverse(),
    [signedUpAccounts, currentId]
  );

  // Lists for the pages: built-in profiles first, then the other signed-up people
  const trendingCards = useMemo(
    () => [
      ...trendingProfiles,
      ...otherSignedUp.map((account, index) => toTrendingCard(account, trendingProfiles.length + index)),
    ],
    [otherSignedUp]
  );

  const exploreCards = useMemo(
    () => [...exploreProfiles, ...otherSignedUp.map(toExploreCard)],
    [otherSignedUp]
  );

  // Find one profile for the profile page: built-in first, then any signed-up person
  const findProfile = useCallback(
    (id) => {
      if (builtInProfiles[id]) return builtInProfiles[id];
      const account = signedUpAccounts.find((item) => item.id === id);
      return account ? toDetailProfile(account) : null;
    },
    [signedUpAccounts]
  );

  const value = {
    currentAccount,
    sessionChecked,
    accountsLoaded,
    wishlist,
    toggleWishlist,
    trendingCards,
    exploreCards,
    findProfile,
    createAccount,
    login,
    logout,
    updateProfile,
    deleteAccount,
  };

  return <ProfilesContext.Provider value={value}>{children}</ProfilesContext.Provider>;
}

// Custom hook: the one line pages use to read the shared data
export function useProfiles() {
  const context = useContext(ProfilesContext);
  if (!context) throw new Error("useProfiles must be used inside <ProfilesProvider>");
  return context;
}
