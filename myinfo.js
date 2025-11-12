// Highlight current sidebar link
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll('.sidebar a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// Edit / Save toggle
const editBtn = document.getElementById('editBtn');
const saveBtn = document.getElementById('saveBtn');
const inputs = document.querySelectorAll('#infoForm input');

editBtn.addEventListener('click', () => {
  inputs.forEach(input => input.disabled = false);
  editBtn.style.display = 'none';
  saveBtn.style.display = 'inline-block';
});

saveBtn.addEventListener('click', (e) => {
  e.preventDefault();
  inputs.forEach(input => input.disabled = true);
  editBtn.style.display = 'inline-block';
  saveBtn.style.display = 'none';
  alert("Information saved successfully!");
});

// Profile picture change
const uploadPic = document.getElementById('uploadPic');
const profilePic = document.getElementById('profilePic');

uploadPic.addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (file) {
    profilePic.src = URL.createObjectURL(file);
  }
});

// Placeholder for language option
document.getElementById('language').addEventListener('click', () => {
  alert("Language selection feature coming soon!");
});
