document.addEventListener("click", (e) => {
  const modal = document.getElementById("citiModal");
  const openBtn = document.getElementById("openModal");
  const closeBtn = document.getElementById("closedModal");
  const currentCity = document.getElementById("currentCity");
  const cityButtons = document.querySelectorAll(".modal_btn-citi"); 

  if (!modal) return;

  openBtn.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  closeBtn.addEventListener("click", () => {
    modal.style.display = "none";
  });

  if (e.target.id === "citiModal") {
    modal.style.display = "none";
  }

  cityButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const cityName = btn.querySelector(".modal_citi_text").textContent;
      currentCity.textContent = cityName;

      cityButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      modal.style.display = "none";
    });
  });

  if (
    btn.querySelector(".modal_citi_text").textContent ===
    currentCity.textContent
  ) {
    btn.classList.add("active");
  }
});




