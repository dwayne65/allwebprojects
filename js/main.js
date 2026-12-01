// Replace these sample assets with two photos of yourself in the assets folder.
const portraits = [
  { src: "assets/portrait-one.svg", alt: "Portrait placeholder one. Replace with your photo.", caption: "A glimpse of the person behind the projects." },
  { src: "assets/portrait-two.svg", alt: "Portrait placeholder two. Replace with your second photo.", caption: "A different side of me, one click away." }
];

let activePortrait = 0;
const portraitImage = document.querySelector("#portrait-image");
const portraitButton = document.querySelector("#portrait-toggle");
const photoCount = document.querySelector("#photo-count");
const photoCaption = document.querySelector("#photo-caption");

function showPortrait(index) {
  activePortrait = (index + portraits.length) % portraits.length;
  const portrait = portraits[activePortrait];
  portraitImage.src = portrait.src;
  portraitImage.alt = portrait.alt;
  photoCaption.textContent = portrait.caption;
  photoCount.innerHTML = `0${activePortrait + 1} <span>/ 0${portraits.length}</span>`;
  portraitButton.setAttribute("aria-label", `Show portrait ${((activePortrait + 1) % portraits.length) + 1}`);
}

portraitButton.addEventListener("click", () => showPortrait(activePortrait + 1));
document.querySelector("#next-photo").addEventListener("click", () => showPortrait(activePortrait + 1));
document.querySelector("#previous-photo").addEventListener("click", () => showPortrait(activePortrait - 1));
