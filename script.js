const photos = [
   {
      src: "assets/img-1.jpeg",
      alt: "First photo"
   },
   {
      src: "assets/img-2.jpeg",
      alt: "Second photo"
   },
   {
      src: "assets/img-5.jpeg",
      alt: "Third photo"
   },
   {
      src: "assets/img-6.jpeg",
      alt: "Fourth photo"
   },
   {
      src: "assets/img-7.jpeg",
      alt: "Fifth photo"
   },
   {
      src: "assets/img-8.jpeg",
      alt: "Sixth photo"
   },
   {
      src: "assets/img-9.jpeg",
      alt: "Seventh photo"
   },
   {
      src: "assets/img-10.jpeg",
      alt: "Eighth photo"
   },
   {
      src: "assets/img-11.jpeg",
      alt: "Ninth photo"
   },
   {
      src: "assets/img-12.jpeg",
      alt: "Tenth photo"
   },
   {
      src: "assets/img-13.jpeg",
      alt: "Eleventh photo"
   },
   {
      src: "assets/img-14.jpeg",
      alt: "Twelfth photo"
   },
   {
      src: "assets/img-15.jpeg",
      alt: "Thirteenth photo"
   },
   {
      src: "assets/img-16.jpeg",
      alt: "Fourteenth photo"
   },
];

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