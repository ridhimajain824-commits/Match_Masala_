// =====================================================
// API: talks to the Match Masala server (server/index.js).
// Every call goes to /api/... on the same website. Vite forwards those calls to the server.
// The login token is kept in localStorage, so the visitor stays logged in after a reload.
// =====================================================
const SESSION_KEY = "matchMasalaSession";

export function getToken() {
  return localStorage.getItem(SESSION_KEY);
}

export function saveToken(token) {
  localStorage.setItem(SESSION_KEY, token);
}

export function clearToken() {
  localStorage.removeItem(SESSION_KEY);
}

// One helper for every request. Returns the parsed JSON, or throws an Error with a readable message.
async function request(method, url, body) {
  const headers = {};
  if (body !== undefined) headers["Content-Type"] = "application/json";
  const token = getToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  let response;
  try {
    response = await fetch(url, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch (error) {
    throw new Error("Cannot reach the Match Masala server. Please make sure it is running (npm run server).");
  }

  let data = null;
  try {
    data = await response.json();
  } catch (error) {
    data = null;
  }

  if (!response.ok) {
    const failure = new Error((data && data.error) || `Something went wrong (${response.status}).`);
    failure.status = response.status;
    throw failure;
  }
  return data;
}

export const api = {
  listAccounts: () => request("GET", "/api/accounts"),
  signup: (profile) => request("POST", "/api/signup", profile),
  login: (email, password) => request("POST", "/api/login", { email, password }),
  logout: () => request("POST", "/api/logout"),
  me: () => request("GET", "/api/me"),
  updateMe: (changes) => request("PUT", "/api/me", changes),
  deleteMe: () => request("DELETE", "/api/me"),
};
