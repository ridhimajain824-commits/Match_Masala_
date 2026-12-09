// Used for links like href="#" that exist only as placeholders in the design.
// Clicking them should do nothing (the original site called preventDefault on them too).
export function preventDefault(event) {
  event.preventDefault();
}

// Converts a background image path into the inline style the original HTML used:
// style="background-image: url('aanya.jpeg'); background-size: cover; background-position: center;"
// If there is no picture (a profile created without an upload), return no inline style.
export function photoStyle(imageFile) {
  if (!imageFile) return {};
  return {
    backgroundImage: `url('${imageFile}')`,
    backgroundSize: "cover",
    backgroundPosition: "center",
  };
}
