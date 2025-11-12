// Highlight active sidebar link
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll('.sidebar a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// Toggle form visibility
const requestBtn = document.getElementById('requestBtn');
const requestForm = document.getElementById('requestForm');

requestBtn.addEventListener('click', () => {
  const visible = requestForm.style.display === 'block';
  requestForm.style.display = visible ? 'none' : 'block';
  requestBtn.textContent = visible ? 'Request Extra Cleaning' : 'Cancel Request';
});

// Handle form submission
requestForm.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById('name').value.trim();
  const studentId = document.getElementById('studentId').value.trim();
  const room = document.getElementById('room').value.trim();
  const cleaningType = document.getElementById('cleaningType').value;
  const description = document.getElementById('description').value.trim();

  if (!name || !studentId || !room || !cleaningType) {
    alert("Please fill out all required fields.");
    return;
  }

  alert(`Thank you ${name}! Your ${cleaningType.toLowerCase()} request for Room ${room} has been received. Our housekeeping team will contact you shortly.`);
  requestForm.reset();
  requestForm.style.display = 'none';
  requestBtn.textContent = 'Request Extra Cleaning';
});

// Placeholder for language option
document.getElementById('language').addEventListener('click', () => {
  alert("Language selection feature coming soon!");
});
