document.addEventListener("DOMContentLoaded", function () {
  const languageLink = document.querySelector('.nav-links a[href="#language"]');

  if (languageLink) {
    languageLink.addEventListener("click", function (event) {
      event.preventDefault();

      const popup = document.createElement("div");
      popup.innerHTML = `
        <div class="coming-soon-popup">
          <div class="popup-content">
            <h2>🌍 Feature Coming Soon!</h2>
            <p>We’re working on adding multiple languages for a better experience.</p>
            <button id="close-popup">OK</button>
          </div>
        </div>
      `;
      document.body.appendChild(popup);

      document.getElementById("close-popup").addEventListener("click", () => {
        popup.remove();
      });
    });
  }
});

