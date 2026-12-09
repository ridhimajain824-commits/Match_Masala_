import { useEffect, useRef, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import usePageSetup from "../hooks/usePageSetup.js";
import useTheme from "../hooks/useTheme.js";
import { useProfiles } from "../context/ProfilesContext.jsx";
import { shrinkPicture } from "../utils/photo.js";

// CREATE PROFILE = SIGN UP PAGE (was create-profile.html)
export default function CreateProfile() {
  usePageSetup("Create Your Profile - Match Masala", "account-page");
  useTheme(false); // the original signup page had no dark mode
  const navigate = useNavigate();

  // useContext: saving the account is done by the shared profiles context
  const { createAccount } = useProfiles();

  const [feedback, setFeedback] = useState(null);
  const [isSaving, setIsSaving] = useState(false);

  // The optional picture the user picked (a File) and a small preview of it
  const [pictureFile, setPictureFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);
  const redirectTimerRef = useRef(null);

  // useEffect: make a preview URL when a picture is chosen, and free it when it changes
  useEffect(() => {
    if (!pictureFile) {
      setPreviewUrl(null);
      return undefined;
    }
    const url = URL.createObjectURL(pictureFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [pictureFile]);

  useEffect(() => {
    return () => window.clearTimeout(redirectTimerRef.current);
  }, []);

  // Runs when the form is submitted. It is async because the picture is processed with Promises.
  async function handleSignup(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    // Collect the text fields. The picture is not in the form data (it has no name attribute).
    const data = Object.fromEntries(new FormData(form).entries());
    const email = (data.email || "").trim().toLowerCase();
    const password = data.password || "";

    // Validation: password length (HTML "minlength" is checked too, but this matches the original)
    if (password.length < 8) {
      setFeedback({ text: "Please use a password with at least 8 characters.", isError: true });
      return;
    }

    setIsSaving(true);
    setFeedback({ text: "Saving your profile…", isError: false });

    try {
      // Optional picture: wait for it to be shrunk (Promise) before saving
      const photo = pictureFile ? await shrinkPicture(pictureFile) : undefined;

      // The profile saved for this person (same keys as the original site, plus the photo)
      const profile = {
        name: data.name,
        age: data.age,
        city: data.city,
        education: data.education,
        looking_for: data.looking_for,
        vibe: data.vibe,
        drink: data.drink,
        place: data.place,
        bio: data.bio || "",
        photo,
        email,
        password,
      };

      // useContext function: checks for duplicate email and saves the account
      const result = await createAccount(profile);
      if (!result.ok) {
        setFeedback({ text: result.error, isError: true });
        setIsSaving(false);
        return;
      }

      setFeedback({ text: "Profile created! Taking you to your profile…", isError: false });

      // Give the success message time to show, then open the profile page
      redirectTimerRef.current = window.setTimeout(() => {
        navigate("/my-profile");
      }, 900);
    } catch (error) {
      setFeedback({ text: error.message, isError: true });
      setIsSaving(false);
    }
  }

  return (
    <div className="profile-form-card">
      <Link to="/" className="account-logo">
        Match <span>Masala</span> 💘
      </Link>{" "}
      <p className="section-kicker">CREATE YOUR PROFILE</p>
      <h1>
        Tell us a little about <em>you.</em>
      </h1>
      <p className="account-subtitle">
        This is your mini biodata, but make it fun. Fill in your details and choose your vibe.
      </p>

      <form id="signupForm" className="profile-form" onSubmit={handleSignup}>
        {/* Optional picture upload. It has no "name" so it is not part of the text fields above. */}
        <div className="choice-box">
          <p>Your photo (optional)</p>
          <div style={{ display: "flex", alignItems: "center", gap: "16px", flexWrap: "wrap" }}>
            <div
              style={{
                width: 90,
                height: 90,
                borderRadius: "50%",
                background: previewUrl
                  ? `url('${previewUrl}') center / cover`
                  : "linear-gradient(135deg, #f3c4d3, #d6c7ef)",
                flexShrink: 0,
              }}
            ></div>
            <input
              type="file"
              accept="image/*"
              id="profilePhoto"
              onChange={(event) => setPictureFile(event.target.files[0] || null)}
            />
          </div>
        </div>

        <div className="form-row">
          <label>
            Your name
            <input type="text" name="name" placeholder="e.g. Twinkle" required />
          </label>

          <label>
            Age
            <input type="number" name="age" min="18" max="80" placeholder="22" required />
          </label>
        </div>

        <div className="form-row">
          <label>
            City
            <input type="text" name="city" placeholder="e.g. Chandigarh" required />
          </label>

          <label>
            Education
            <input type="text" name="education" placeholder="e.g. B.E. CSE" required />
          </label>
        </div>

        <label>
          What are you looking for?
          <select name="looking_for" required>
            <option value="">Choose one</option>
            <option>Ready for shadi 💍</option>
            <option>Real relationship ❤️</option>
            <option>Dating / exploring ✨</option>
            <option>Situationship 👀</option>
          </select>
        </label>

        <label>
          Your vibe
          <select name="vibe" required>
            <option value="">Choose your vibe</option>
            <option>🟢 Green flags only</option>
            <option>👩‍🦳 Mom-approved</option>
            <option>🪔 Sanskari-ish</option>
            <option>🎓 Education matters</option>
            <option>🧃 Low drama</option>
          </select>
        </label>

        <div className="choice-box">
          <p>Quick vibe check</p>

          <div className="choice-question">
            <span>Chai or Coffee?</span>
            <label><input type="radio" name="drink" value="Chai" required /> ☕ Chai</label>
            <label><input type="radio" name="drink" value="Coffee" /> ☕ Coffee</label>
          </div>

          <div className="choice-question">
            <span>Mountains or Beaches?</span>
            <label><input type="radio" name="place" value="Mountains" required /> 🏔️ Mountains</label>
            <label><input type="radio" name="place" value="Beaches" /> 🌊 Beaches</label>
          </div>
        </div>

        <label>
          Tell us about yourself
          <textarea
            name="bio"
            rows="4"
            placeholder="Coffee, travel, books, cricket... what makes you, you?"
          ></textarea>
        </label>

        <div className="form-row">
          <label>
            Email
            <input type="email" name="email" placeholder="you@example.com" autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              type="password"
              name="password"
              placeholder="Create a password (8+ characters)"
              minLength="8"
              autoComplete="new-password"
              required
            />
          </label>
        </div>

        <button type="submit" className="btn btn-primary full-button" disabled={isSaving}>
          {isSaving ? "Saving..." : "Create Profile & Find Matches 💘"}
        </button>

        {feedback && (
          <p
            className="form-feedback"
            role="status"
            style={{
              margin: "12px 0",
              fontWeight: 600,
              textAlign: "center",
              color: feedback.isError ? "#c62828" : "#218838",
            }}
          >
            {feedback.text}
          </p>
        )}
      </form>

      <Link to="/" className="back-link">← Back to Match Masala</Link>
    </div>
  );
}
