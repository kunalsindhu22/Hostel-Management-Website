window.addEventListener("DOMContentLoaded", function () {
  const featureCards = document.querySelectorAll(".feature-card");

  // Function to show popup
  function showPopup(message) {
    const popup = document.createElement("div");
    popup.classList.add("popup-overlay");
    popup.innerHTML = `
      <div class="popup-box">
        <span class="close-btn">&times;</span>
        <h2>🔔 Notice</h2>
        <p>${message}</p>
      </div>
    `;
    document.body.appendChild(popup);

    // Close popup when clicking outside
    popup.addEventListener("click", (e) => {
      if (e.target === popup) popup.remove();
    });

    // Close popup when clicking the close button
    popup.querySelector(".close-btn").addEventListener("click", () => popup.remove());
  }

  // Assign messages to each feature card
  featureCards.forEach(card => {
    card.addEventListener("click", () => {
      switch (card.id) {
        case "dashboardFeature":
          showPopup("Please log in first to access your dashboard.");
          break;
        case "paymentFeature":
          showPopup("Please log in first to view your payments.");
          break;
        case "housekeepingFeature":
          showPopup("Please log in first to request housekeeping services.");
          break;
        case "laundryFeature":
          showPopup("Please log in first to use laundry services.");
          break;
        case "supportFeature":
          showPopup("✨ Feature coming soon!");
          break;
        case "visitorFeature":
          showPopup("🚧 Feature in progress. We’re currently working on this feature!");
          break;
        default:
          showPopup("Please log in first.");
      }
    });
  });
});



// Demo popup logic
const demoBtn = document.getElementById("demoBtn");
const demoPopup = document.getElementById("demoPopup");
const closeDemo = document.getElementById("closeDemo");

demoBtn.addEventListener("click", () => {
  demoPopup.style.display = "flex";
});

closeDemo.addEventListener("click", () => {
  demoPopup.style.display = "none";
});

// Optional: close popup if clicking outside the box
demoPopup.addEventListener("click", (e) => {
  if (e.target === demoPopup) {
    demoPopup.style.display = "none";
  }
});
