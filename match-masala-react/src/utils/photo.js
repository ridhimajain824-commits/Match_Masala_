// PROMISE-BASED PHOTO HELPERS
// Reading a picture from the user's computer takes time, so each step returns a Promise
// and we wait for it with async / await.

// Step 1: read the chosen file as a text string (a "data URL" that <img> can show)
export function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read that picture."));
    reader.readAsDataURL(file);
  });
}

// Step 2: load the data URL into an <img> so we know its size
function loadImage(src) {
  return new Promise((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error("That file is not a valid picture."));
    image.src = src;
  });
}

// Shrinks the picture to at most `maxSize` pixels and compresses it as JPEG.
// This keeps each profile small enough to store in localStorage (about 5 MB total).
export async function shrinkPicture(file, maxSize = 400) {
  const dataUrl = await readFileAsDataUrl(file);
  const image = await loadImage(dataUrl);

  const scale = Math.min(1, maxSize / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.round(image.width * scale);
  canvas.height = Math.round(image.height * scale);
  canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);

  return canvas.toDataURL("image/jpeg", 0.8);
}
