window.addEventListener("DOMContentLoaded", () => {
  const featureCards = document.querySelectorAll(".feature-card");

  // ✅ Function to show popup with working close button
  function showPopup(message) {
    const popup = document.createElement("div");
    popup.classList.add("popup-overlay");

    popup.innerHTML = `
      <div class="popup-box">
        <span class="close-btn" title="Close">&times;</span>
        <h2>🔔 Notice</h2>
        <p>${message}</p>
      </div>
    `;

    document.body.appendChild(popup);

    // Close when clicking ❌ button
    const closeBtn = popup.querySelector(".close-btn");
    closeBtn.addEventListener("click", () => {
      popup.classList.add("fade-out");
      setTimeout(() => popup.remove(), 400);
    });

    // Also close when clicking outside the popup box
    popup.addEventListener("click", (e) => {
      if (e.target === popup) {
        popup.classList.add("fade-out");
        setTimeout(() => popup.remove(), 400);
      }
    });
  }

  // ✅ Attach click events to feature cards
  featureCards.forEach(card => {
    card.addEventListener("click", () => {
      const title = card.querySelector("h3").textContent;
      switch (title) {
        case "Personal Dashboard":
          showPopup("Please log in first to access your dashboard.");
          break;
        case "Fee Payment Options":
          showPopup("Please log in first to view your payments.");
          break;
        case "Housekeeping":
          showPopup("Please log in first to request housekeeping services.");
          break;
        case "Laundry Services":
          showPopup("Please log in first to use laundry services.");
          break;
        case "24/7 Support":
          showPopup("✨ Feature coming soon!");
          break;
        case "Visitor Management":
          showPopup("🚧 Feature in progress. We’re currently working on this feature!");
          break;
        default:
          showPopup("Please log in first.");
      }
    });
  });

  // ✅ Reveal feature cards on scroll
  function revealCards() {
    featureCards.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (rect.top < window.innerHeight - 100) {
        card.classList.add("show");
      }
    });
  }

  revealCards();
  window.addEventListener("scroll", revealCards);
});

