// Highlight active sidebar link
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll('.sidebar a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// Toggle request form visibility
const requestBtn = document.getElementById('requestBtn');
const requestForm = document.getElementById('requestForm');

requestBtn.addEventListener('click', () => {
  const visible = requestForm.style.display === 'block';
  requestForm.style.display = visible ? 'none' : 'block';
  requestBtn.textContent = visible ? 'Request Room Change' : 'Cancel Request';
});

// Handle request form submission
requestForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('fullname').value.trim();
  const id = document.getElementById('studentId').value.trim();
  const contact = document.getElementById('contact').value.trim();
  const reason = document.getElementById('reason').value.trim();

  if (!name || !id || !contact || !reason) {
    alert("Please fill out all fields before submitting.");
    return;
  }

  alert(`Thank you ${name}! Your room change request has been submitted. The support team will contact you within 1 hour.`);
  requestForm.reset();
  requestForm.style.display = 'none';
  requestBtn.textContent = 'Request Room Change';
});

// Placeholder for language option
document.getElementById('language').addEventListener('click', () => {
  alert("Language selection feature coming soon!");
});
