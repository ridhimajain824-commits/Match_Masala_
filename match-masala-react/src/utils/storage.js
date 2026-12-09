// =====================================================
// LOCAL STORAGE HELPERS
// These keys and data shapes are IDENTICAL to the original
// HTML/JS project, so accounts created in the old site still work here.
// =====================================================

// localStorage key -> JSON array: [{ email, password, profile }, ...]
export const ACCOUNTS_KEY = "matchMasalaAccounts";
// localStorage key -> plain string: the logged-in user's email (NOT JSON)
export const CURRENT_USER_KEY = "matchMasalaCurrentUser";
// localStorage key -> JSON object: the profile form data
export const PROFILE_KEY = "matchMasalaProfile";
// localStorage key -> "light" or "dark"
export const THEME_KEY = "theme";
// localStorage key -> JSON array of profile ids the visitor added to their wishlist, e.g. ["aanya"]
export const WISHLIST_KEY = "matchMasalaWishlist";
// sessionStorage key -> "true" once the guest pop-up was dismissed this session
export const GUEST_DISMISSED_KEY = "guestSessionDismissed";

// Read all accounts. If the stored text is broken, return an empty list instead of crashing.
export function readAccounts() {
  try {
    return JSON.parse(localStorage.getItem(ACCOUNTS_KEY) || "[]");
  } catch (error) {
    return [];
  }
}

// Read the saved profile object (or null if there is none).
export function readSavedProfile() {
  try {
    return JSON.parse(localStorage.getItem(PROFILE_KEY) || "null");
  } catch (error) {
    return null;
  }
}

// Read the saved theme. Anything other than "dark" is treated as light.
export function readSavedTheme() {
  return localStorage.getItem(THEME_KEY) === "dark" ? "dark" : "light";
}

// Read the wishlist (a list of profile ids). Broken or missing data means an empty wishlist.
export function readWishlist() {
  try {
    const ids = JSON.parse(localStorage.getItem(WISHLIST_KEY) || "[]");
    return Array.isArray(ids) ? ids : [];
  } catch (error) {
    return [];
  }
}

// Logout = forget the current user. The account itself stays saved.
export function clearCurrentUser() {
  localStorage.removeItem(CURRENT_USER_KEY);
}
