const output = document.getElementById("output");
const btn = document.getElementById("download-images-button");

let loadingDiv = document.getElementById("loading");
if (!loadingDiv) {
  loadingDiv = document.createElement("div");
  loadingDiv.id = "loading";
  loadingDiv.textContent = "Loading...";
  loadingDiv.style.display = "none";
  document.body.insertBefore(loadingDiv, output);
}

let errorDiv = document.getElementById("error");
if (!errorDiv) {
  errorDiv = document.createElement("div");
  errorDiv.id = "error";
  document.body.insertBefore(errorDiv, output);
}

const images = [
  { url: "https://picsum.photos" },
  { url: "https://picsum.photos" },
  { url: "https://picsum.photos" },
];

function downloadImage(image) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load image: ${image.url}`));

    // Set src AFTER attaching handlers so cached images never miss onload
    img.src = image.url;
  });
}

function downloadImages() {
  output.innerHTML = "";
  errorDiv.textContent = "";
  loadingDiv.style.display = "block";

  const imagePromises = images.map((image) => downloadImage(image));

  Promise.all(imagePromises)
    .then((downloadedImages) => {
      loadingDiv.style.display = "none";
      downloadedImages.forEach((img) => {
        output.appendChild(img);
      });
    })
    .catch((error) => {
      loadingDiv.style.display = "none";
      errorDiv.textContent = error.message;
    });
}

btn.addEventListener("click", downloadImages);
