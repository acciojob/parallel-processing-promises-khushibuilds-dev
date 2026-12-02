const output = document.getElementById("output");
const btn = document.getElementById("download-images-button");
const loadingDiv = document.getElementById("loading");
const errorDiv = document.getElementById("error");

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
