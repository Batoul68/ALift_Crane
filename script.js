const photos = [];

for (let i = 1; i <= 21; i++) {
   if (i === 3 || i === 4) continue;

   photos.push({
      src: `assets/img-${i}.jpeg`,
      alt: `Photo ${photos.length + 1}`
   });
}

let currentPhoto = 0;

const galleryPhoto = document.getElementById("gallery-photo");
const previousButton = document.getElementById("previous-photo");
const nextButton = document.getElementById("next-photo");

function showPhoto(index) {
   currentPhoto = (index + photos.length) % photos.length;

   galleryPhoto.src = photos[currentPhoto].src;
   galleryPhoto.alt = photos[currentPhoto].alt;
}

previousButton.addEventListener("click", () => {
   showPhoto(currentPhoto - 1);
});

nextButton.addEventListener("click", () => {
   showPhoto(currentPhoto + 1);
});

// Consultation form
const consultationDialog = document.getElementById("consultation-dialog");
const openConsultation = document.getElementById("open-consultation");
const closeConsultation = document.getElementById("close-consultation");

openConsultation.addEventListener("click", () => {
  consultationDialog.showModal();
});

closeConsultation.addEventListener("click", () => {
  consultationDialog.close();
});