document.addEventListener("DOMContentLoaded", () => {
  const photos = document.querySelectorAll(".photo-grid img");

  photos.forEach(photo => {
    photo.addEventListener("click", () => {
      alert(`You clicked on: ${photo.alt}`);
    });
  });
});
