// Highlight active sidebar link
const currentPage = window.location.pathname.split("/").pop();
document.querySelectorAll('.sidebar a').forEach(link => {
  if (link.getAttribute('href') === currentPage) {
    link.classList.add('active');
  }
});

// Show/Hide payment form
const payNow = document.getElementById('payNow');
const paymentForm = document.getElementById('paymentForm');

payNow.addEventListener('click', () => {
  const visible = paymentForm.style.display === 'block';
  paymentForm.style.display = visible ? 'none' : 'block';
  payNow.textContent = visible ? 'Pay Outstanding' : 'Cancel';
});

// Show extra details based on method
const paymentMethod = document.getElementById('paymentMethod');
const cardDetails = document.getElementById('cardDetails');
const upiDetails = document.getElementById('upiDetails');
const netbankingDetails = document.getElementById('netbankingDetails');

paymentMethod.addEventListener('change', () => {
  cardDetails.style.display = paymentMethod.value === 'card' ? 'block' : 'none';
  upiDetails.style.display = paymentMethod.value === 'upi' ? 'block' : 'none';
  netbankingDetails.style.display = paymentMethod.value === 'netbanking' ? 'block' : 'none';
});

// Handle form submit
paymentForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('studentName').value;
  const id = document.getElementById('studentId').value;
  const amount = document.getElementById('amount').value;
  const method = document.getElementById('paymentMethod').value;

  if (!name || !id || !amount || !method) {
    alert("Please fill all required fields!");
    return;
  }

  alert(`Payment of ₹${amount} via ${method.toUpperCase()} successful!\nThank you, ${name}.`);
  paymentForm.reset();
  paymentForm.style.display = 'none';
  payNow.textContent = 'Pay Outstanding';
});

// Language placeholder
document.getElementById('language').addEventListener('click', () => {
  alert("Language selection feature coming soon!");
});
