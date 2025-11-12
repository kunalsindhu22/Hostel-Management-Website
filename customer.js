// Highlight active sidebar link
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll('.sidebar a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// Form submission handling
const supportForm = document.getElementById('supportForm');
const successMessage = document.getElementById('successMessage');

supportForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const studentId = document.getElementById('studentId').value.trim();
  const category = document.getElementById('category').value;
  const message = document.getElementById('message').value.trim();

  if (!name || !studentId || !category || !message) {
    alert("Please fill in all required fields!");
    return;
  }

  supportForm.style.display = 'none';
  successMessage.style.display = 'block';
});

// Language placeholder
document.getElementById('language').addEventListener('click', () => {
  alert("Language selection feature coming soon!");
});
