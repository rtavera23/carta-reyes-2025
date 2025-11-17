document.addEventListener("DOMContentLoaded", () => {
  const toggleBtn = document.getElementById("toggle-gifts-btn");
  const giftsSection = document.getElementById("gifts-section");

  if (toggleBtn && giftsSection) {
    let visible = false;

    toggleBtn.addEventListener("click", () => {
      visible = !visible;

      if (visible) {
        giftsSection.classList.remove("hidden");
        toggleBtn.textContent = "Ocultar lista de regalos 🎁";
      } else {
        giftsSection.classList.add("hidden");
        toggleBtn.textContent = "Mostrar lista de regalos ✨";
      }
    });
  }
});
