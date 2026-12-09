// =====================================================
// MATCH MASALA SERVER
// Stores accounts and profiles in one shared file (server/data.json), so every PC that uses
// the website sees the same people.
// Uses only Node.js built-in modules, so no "npm install" is needed for the server.
// Run with:  node server/index.js
// =====================================================
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import { fileURLToPath } from "node:url";

const PORT = Number(process.env.PORT || 3001);
const DATA_FILE = process.env.DATA_FILE || path.join(path.dirname(fileURLToPath(import.meta.url)), "data.json");
const MAX_BODY_BYTES = 6 * 1024 * 1024; // room for a resized photo

// The profile fields a person can fill in (email and password are handled separately)
const PROFILE_FIELDS = ["name", "age", "city", "education", "looking_for", "vibe", "drink", "place", "bio"];
const REQUIRED_FIELDS = ["name", "age", "city", "education", "looking_for", "vibe", "drink", "place"];

// ---------- storage ----------
function loadDatabase() {
  try {
    return JSON.parse(fs.readFileSync(DATA_FILE, "utf8"));
  } catch (error) {
    return { accounts: [], sessions: {} };
  }
}
let database = loadDatabase();

function saveDatabase() {
  // Write to a temporary file first, then rename, so a crash never leaves a half-written file
  const temporaryFile = `${DATA_FILE}.tmp`;
  fs.writeFileSync(temporaryFile, JSON.stringify(database, null, 2));
  fs.renameSync(temporaryFile, DATA_FILE);
}

// ---------- helpers ----------
// Same id as the website uses: "user-" + hex of the email (see src/utils/profileAdapters.js)
function userIdFromEmail(email) {
  return `user-${Buffer.from(email, "utf8").toString("hex")}`;
}

function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

function checkPassword(password, account) {
  const attempt = Buffer.from(hashPassword(password, account.salt), "hex");
  const stored = Buffer.from(account.hash, "hex");
  return attempt.length === stored.length && crypto.timingSafeEqual(attempt, stored);
}

function newToken() {
  return crypto.randomBytes(24).toString("hex");
}

// Only the public parts of a profile are sent to other people
function publicAccount(account) {
  return { id: userIdFromEmail(account.email), profile: account.profile };
}

// Keep only known text fields, and check the photo is a small image
function cleanProfileFields(input) {
  const fields = {};
  for (const key of PROFILE_FIELDS) {
    if (input[key] !== undefined && input[key] !== null) fields[key] = String(input[key]).slice(0, 500);
  }
  if (input.photo !== undefined && input.photo !== null) {
    if (typeof input.photo !== "string" || !input.photo.startsWith("data:image/")) throw httpError(400, "The picture must be an image.");
    if (input.photo.length > 4 * 1024 * 1024) throw httpError(413, "The picture is too large. Please choose a smaller one.");
    fields.photo = input.photo;
  }
  return fields;
}

function httpError(status, message) {
  const error = new Error(message);
  error.status = status;
  return error;
}

function accountFromToken(request) {
  const header = request.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  const email = token && database.sessions[token];
  if (!email) return null;
  return database.accounts.find((account) => account.email === email) || null;
}

function readBody(request) {
  return new Promise((resolve, reject) => {
    let size = 0;
    const chunks = [];
    request.on("data", (chunk) => {
      size += chunk.length;
      if (size > MAX_BODY_BYTES) {
        reject(httpError(413, "The request is too large."));
        request.destroy();
        return;
      }
      chunks.push(chunk);
    });
    request.on("end", () => {
      if (chunks.length === 0) return resolve({});
      try {
        resolve(JSON.parse(Buffer.concat(chunks).toString("utf8")));
      } catch (error) {
        reject(httpError(400, "The request is not valid JSON."));
      }
    });
    request.on("error", reject);
  });
}

function send(response, status, body) {
  response.writeHead(status, { "Content-Type": "application/json" });
  response.end(JSON.stringify(body));
}

// ---------- routes ----------
async function handle(request, response) {
  const url = new URL(request.url, "http://localhost");
  const route = `${request.method} ${url.pathname}`;

  // Everyone can read the list of public profiles
  if (route === "GET /api/accounts") {
    return send(response, 200, { accounts: database.accounts.map(publicAccount) });
  }

  // Sign up: create an account, and log it in
  if (route === "POST /api/signup") {
    const body = await readBody(request);
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw httpError(400, "Please enter a valid email address.");
    if (password.length < 8) throw httpError(400, "Please use a password with at least 8 characters.");
    for (const field of REQUIRED_FIELDS) {
      if (!body[field]) throw httpError(400, `Please fill in "${field.replace("_", " ")}".`);
    }
    const age = Number(body.age);
    if (!Number.isInteger(age) || age < 18 || age > 80) throw httpError(400, "Age must be between 18 and 80.");
    if (database.accounts.some((account) => account.email === email)) {
      throw httpError(409, "An account with this email already exists. Please log in.");
    }

    const salt = crypto.randomBytes(16).toString("hex");
    const profile = cleanProfileFields({ ...body, age: String(age) });
    if (!profile.bio) profile.bio = "";
    const account = { email, salt, hash: hashPassword(password, salt), profile };
    database.accounts.push(account);

    const token = newToken();
    database.sessions[token] = email;
    saveDatabase();
    return send(response, 201, { token, account: { email, profile } });
  }

  // Log in: check email and password, and give a session token
  if (route === "POST /api/login") {
    const body = await readBody(request);
    const email = String(body.email || "").trim().toLowerCase();
    const account = database.accounts.find((item) => item.email === email);
    if (!account || !checkPassword(String(body.password || ""), account)) {
      throw httpError(401, "Email or password is incorrect. Create an account first if you are new here.");
    }
    const token = newToken();
    database.sessions[token] = email;
    saveDatabase();
    return send(response, 200, { token, account: { email, profile: account.profile } });
  }

  // Log out: forget this session token
  if (route === "POST /api/logout") {
    const header = request.headers.authorization || "";
    if (header.startsWith("Bearer ")) delete database.sessions[header.slice(7)];
    saveDatabase();
    return send(response, 200, { ok: true });
  }

  // Everything below needs a logged-in session
  if (url.pathname === "/api/me") {
    const account = accountFromToken(request);
    if (!account) throw httpError(401, "Please log in first.");

    if (request.method === "GET") {
      return send(response, 200, { email: account.email, profile: account.profile });
    }

    if (request.method === "PUT") {
      const body = await readBody(request);
      const changes = cleanProfileFields(body);
      // Photo: null means "remove the picture"
      if (body.photo === null) delete account.profile.photo;
      if (changes.age !== undefined) {
        const age = Number(changes.age);
        if (!Number.isInteger(age) || age < 18 || age > 80) throw httpError(400, "Age must be between 18 and 80.");
      }
      for (const field of REQUIRED_FIELDS) {
        if (changes[field] !== undefined && !changes[field]) throw httpError(400, `Please fill in "${field.replace("_", " ")}".`);
      }
      account.profile = { ...account.profile, ...changes };
      saveDatabase();
      return send(response, 200, { email: account.email, profile: account.profile });
    }

    if (request.method === "DELETE") {
      database.accounts = database.accounts.filter((item) => item.email !== account.email);
      for (const [token, email] of Object.entries(database.sessions)) {
        if (email === account.email) delete database.sessions[token];
      }
      saveDatabase();
      return send(response, 200, { ok: true });
    }
  }

  throw httpError(404, "Not found.");
}

const server = http.createServer(async (request, response) => {
  try {
    await handle(request, response);
  } catch (error) {
    if (!error.status) console.error(error);
    send(response, error.status || 500, { error: error.status ? error.message : "Something went wrong on the server." });
  }
});

server.listen(PORT, "127.0.0.1", () => {
  console.log(`Match Masala server running on http://localhost:${PORT}`);
});
