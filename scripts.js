const viewer = document.getElementById("viewer");
const containers = document.querySelectorAll(".text");

const images = [
  { url: "resource/Img1.jpg", target: "c1" },
  { url: "resource/Img2.jpg", target: "c2" },
  { url: "resource/Img3.jpeg", target: "c3" }
];

let index = 0;

function showImage(i) {
  viewer.style.backgroundImage = `url(${images[i].url})`;
  containers.forEach(c => c.classList.remove("active"));
  document.getElementById(images[i].target).classList.add("text", "active");
}

document.getElementById("next").addEventListener("click", () => {
  index = (index + 1) % images.length;
  showImage(index);
});

document.getElementById("prev").addEventListener("click", () => {
  index = (index - 1 + images.length) % images.length;
  showImage(index);
});

// iniciar con la primera
showImage(index);