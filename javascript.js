document.addEventListener("DOMContentLoaded", function () {
  const slatContainer = document.getElementById("slatContainer");
  const numberOfSlats = 5;
  const delayIncrement = 0.1;
  for (let i = 0; i < numberOfSlats; i++) {
    const slat = document.createElement("div");
    slat.classList.add("slat");
    slat.style.flex = "1";
    slat.style.animationDelay = `${i * delayIncrement}s`;
    if (i % 2 === 0) slat.style.backgroundColor = "#68df3c";
    slatContainer.appendChild(slat);
  }
  const myCarousel = document.getElementById("brandCarousel");
  myCarousel.addEventListener("slide.bs.carousel", function () {});
});

/* grouped-product-0805 */

/* hare-img */
function changeImage(element) {
  const mainImg = document.getElementById("main-product-img");
  mainImg.src = element.src;

  document.getElementById("main-product-img").src = element.src;
  document
    .querySelectorAll(".thumb")
    .forEach((img) => img.classList.remove("active"));
  element.classList.add("active");
}

/* zoo-imf */
const container = document.querySelector(".zoom-container");
const img = document.querySelector("#main-product-img");

container.addEventListener("mousemove", (e) => {
  const x = e.clientX - e.target.offsetLeft;
  const y = e.clientY - e.target.offsetTop;

  img.style.transformOrigin = `${x}px ${y}px`;
  img.style.transform = "scale(2.5)";
});

container.addEventListener("mouseleave", () => {
  img.style.transformOrigin = "center center";
  img.style.transform = "scale(1)";
});

/* say-text */
function changeValue(delta) {
  const input = document.getElementById("pickerInput");
  let currentValue = parseInt(input.value);

  let newValue = currentValue + delta;

  if (newValue < 0) {
    newValue = 0;
  }

  input.value = newValue;
}
