import { useEffect, useState } from "react";
import { Link, Navigate } from "react-router-dom";
import usePageSetup from "../hooks/usePageSetup.js";
import useTheme from "../hooks/useTheme.js";
import { useProfiles } from "../context/ProfilesContext.jsx";
import { shrinkPicture } from "../utils/photo.js";
import { photoStyle } from "../utils/links.js";

// MY PROFILE PAGE (own profile, with edit options). Opened from the navbar picture.
// Shows the logged-in person's details. "Edit profile" opens a form to change the bio, picture and other fields.
export default function OwnProfile() {
  usePageSetup("My Profile - Match Masala", "account-page");
  useTheme(false);

  // useContext: the logged-in account and the functions that change it
  const { currentAccount, sessionChecked, updateProfile, deleteAccount, logout } = useProfiles();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [feedback, setFeedback] = useState(null);

  // Picture choices made in the edit form
  const [pictureFile, setPictureFile] = useState(null); // a new picture the user picked
  const [removePicture, setRemovePicture] = useState(false); // user asked to delete the picture
  const [previewUrl, setPreviewUrl] = useState(null);

  // useEffect: preview of the picture picked in the form (the preview address is freed when it changes)
  useEffect(() => {
    if (!pictureFile) {
      setPreviewUrl(null);
      return undefined;
    }
    const url = URL.createObjectURL(pictureFile);
    setPreviewUrl(url);
    return () => URL.revokeObjectURL(url);
  }, [pictureFile]);

  // Still checking the saved session on this PC
  if (!sessionChecked) {
    return <p style={{ textAlign: "center", padding: "80px 16px" }}>Loading your profile… 💘</p>;
  }

  // Nobody logged in (or just logged out): go to the login page
  if (!currentAccount) {
    return <Navigate to="/login" replace />;
  }

  const profile = currentAccount.profile;

  function startEditing() {
    setFeedback(null);
    setPictureFile(null);
    setRemovePicture(false);
    setIsEditing(true);
  }

  function cancelEditing() {
    setPictureFile(null);
    setRemovePicture(false);
    setFeedback(null);
    setIsEditing(false);
  }

  // Delete this profile for everyone (after asking to confirm)
  async function handleDelete() {
    if (!window.confirm("Delete your profile? It will disappear for everyone on every PC. This cannot be undone.")) return;
    const result = await deleteAccount();
    if (!result.ok) setFeedback({ text: result.error, isError: true });
  }

  // Save the form. Async because a new picture is shrunk with a Promise first.
  async function handleSave(event) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;

    // The picture has no "name", so it is not in the form data
    const data = Object.fromEntries(new FormData(form).entries());

    setIsSaving(true);
    try {
      // Only the fields that changed are sent. The picture is left out unless it is changed or removed.
      const changes = {
        name: data.name,
        age: data.age,
        city: data.city,
        education: data.education,
        looking_for: data.looking_for,
        vibe: data.vibe,
        drink: data.drink,
        place: data.place,
        bio: data.bio || "",
      };
      if (removePicture) changes.photo = null;             // null tells the server to delete the picture
      if (pictureFile) changes.photo = await shrinkPicture(pictureFile); // a new picture, shrunk first

      const result = await updateProfile(changes);

      if (!result.ok) {
        setFeedback({ text: result.error, isError: true });
        return;
      }

      setIsEditing(false);
      setPictureFile(null);
      setRemovePicture(false);
      setFeedback({ text: "Your profile is updated ✨", isError: false });
    } catch (error) {
      setFeedback({ text: error.message, isError: true });
    } finally {
      setIsSaving(false);
    }
  }

  const feedbackLine = feedback && (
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
  );

  // ---------- EDIT MODE ----------
  if (isEditing) {
    const shownPicture = previewUrl ? previewUrl : removePicture ? undefined : profile.photo;

    return (
      <div className="profile-form-card">
        <p className="section-kicker">EDIT PROFILE</p>
        <h1>
          Update your <em>details.</em>
        </h1>
        <p className="account-subtitle">Change anything below, then save. Your email and password stay the same.</p>

        <form className="profile-form" onSubmit={handleSave}>
          {/* Picture: preview, choose a new one, or remove it */}
          <div className="choice-box">
            <p>Your photo</p>
            <div className="own-edit-photo">
              <div className="own-preview" style={photoStyle(shownPicture)}></div>
              <input
                type="file"
                accept="image/*"
                id="ownPhoto"
                onChange={(event) => {
                  setPictureFile(event.target.files[0] || null);
                  setRemovePicture(false);
                }}
              />
              {(profile.photo || previewUrl) && !removePicture && (
                <button
                  type="button"
                  className="btn btn-secondary btn-small"
                  onClick={() => {
                    setPictureFile(null);
                    setRemovePicture(true);
                  }}
                >
                  Remove picture
                </button>
              )}
            </div>
          </div>

          <div className="form-row">
            <label>
              Your name
              <input type="text" name="name" defaultValue={profile.name} required />
            </label>
            <label>
              Age
              <input type="number" name="age" min="18" max="80" defaultValue={profile.age} required />
            </label>
          </div>

          <div className="form-row">
            <label>
              City
              <input type="text" name="city" defaultValue={profile.city} required />
            </label>
            <label>
              Education
              <input type="text" name="education" defaultValue={profile.education} required />
            </label>
          </div>

          <label>
            What are you looking for?
            <select name="looking_for" defaultValue={profile.looking_for} required>
              <option value="">Choose one</option>
              <option>Ready for shadi 💍</option>
              <option>Real relationship ❤️</option>
              <option>Dating / exploring ✨</option>
              <option>Situationship 👀</option>
            </select>
          </label>

          <label>
            Your vibe
            <select name="vibe" defaultValue={profile.vibe} required>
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
              <label><input type="radio" name="drink" value="Chai" defaultChecked={profile.drink === "Chai"} required /> ☕ Chai</label>
              <label><input type="radio" name="drink" value="Coffee" defaultChecked={profile.drink === "Coffee"} /> ☕ Coffee</label>
            </div>
            <div className="choice-question">
              <span>Mountains or Beaches?</span>
              <label><input type="radio" name="place" value="Mountains" defaultChecked={profile.place === "Mountains"} required /> 🏔️ Mountains</label>
              <label><input type="radio" name="place" value="Beaches" defaultChecked={profile.place === "Beaches"} /> 🌊 Beaches</label>
            </div>
          </div>

          {/* Bio */}
          <label>
            Your bio
            <textarea name="bio" rows="4" defaultValue={profile.bio || ""} placeholder="Coffee, travel, books, cricket... what makes you, you?"></textarea>
          </label>

          <div className="own-actions">
            <button type="submit" className="btn btn-primary" disabled={isSaving}>
              {isSaving ? "Saving..." : "Save changes 💚"}
            </button>
            <button type="button" className="btn btn-secondary" onClick={cancelEditing} disabled={isSaving}>
              Cancel
            </button>
          </div>

          {feedbackLine}
        </form>
      </div>
    );
  }

  // ---------- VIEW MODE ----------
  return (
    <div className="profile-form-card own-profile-card">
      <div className="own-avatar" style={photoStyle(profile.photo)}>
        {!profile.photo && (profile.name || "?").charAt(0).toUpperCase()}
      </div>

      <p className="section-kicker">MY PROFILE</p>
      <h1>
        {profile.name}, <em>{profile.age}</em>
      </h1>
      <p className="account-subtitle">📍 {profile.city} • 🎓 {profile.education}</p>

      {feedbackLine}

      <div className="success-box own-details">
        <strong>About me</strong>
        <p>{profile.bio || "You have not written a bio yet. Click Edit profile to add one."}</p>
      </div>

      <div className="choice-box own-details">
        <p>My preferences</p>
        <p><strong>Looking for:</strong> {profile.looking_for}</p>
        <p><strong>Vibe:</strong> {profile.vibe}</p>
        <p><strong>Chai or coffee:</strong> {profile.drink}</p>
        <p><strong>Mountains or beaches:</strong> {profile.place}</p>
        <p><strong>Email (login):</strong> {currentAccount.email}</p>
      </div>

      <div className="own-actions">
        <button type="button" className="btn btn-primary" onClick={startEditing}>
          Edit profile ✏️
        </button>
        <button type="button" className="btn btn-secondary" onClick={() => logout()}>
          Log out
        </button>
        <button type="button" className="btn btn-secondary" onClick={handleDelete}>
          Delete my profile
        </button>
      </div>

      <Link to="/" className="back-link">← Back to Match Masala</Link>
    </div>
  );
}
