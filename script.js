const output = document.getElementById("output");
const btn = document.getElementById("download-images-button");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");

const images = [
  { url: "https://picsum.photos/id/237/200/300" },
  { url: "https://picsum.photos/id/238/200/300" },
  { url: "https://picsum.photos/id/239/200/300" },
];

// Helper function to download a single image and return a Promise
function downloadImage(image) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.src = image.url;

    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${image.url}`));
  });
}

// Main function to download all images in parallel
function downloadImages() {
  // Reset previous output/errors and show the loading spinner
  output.innerHTML = "";
  errorDiv.textContent = "";
  loadingDiv.style.display = "block";

  const imagePromises = images.map((image) => downloadImage(image));

  Promise.all(imagePromises)
    .then((downloadedImages) => {
      // Hide loading spinner and append all loaded <img> elements
      loadingDiv.style.display = "none";
      downloadedImages.forEach((img) => {
        output.appendChild(img);
      });
    })
    .catch((error) => {
      // Hide loading spinner and show the error message
      loadingDiv.style.display = "none";
      errorDiv.textContent = error.message;
    });
}

// Trigger download when the button is clicked
btn.addEventListener("click", downloadImages);
