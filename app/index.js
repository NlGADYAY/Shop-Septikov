document.addEventListener("DOMContentLoaded", async () => {
  const headerContainer = document.getElementById("header_shapka");

  const headerResp = await fetch("../pages/header/header.html");
  const headerHTML = await headerResp.text();
  headerContainer.innerHTML = headerHTML;

  const modalContainer = document.getElementById("modalContainer");
  if (modalContainer) {
    const modalResp = await fetch("../pages/header/components/Modal/modal.html");
    const modalHTML = await modalResp.text();
    modalContainer.innerHTML = modalHTML;
  }

  const headerScript = document.createElement("script");
  headerScript.src = "../pages/header/header.js";
  document.body.appendChild(headerScript);
});
