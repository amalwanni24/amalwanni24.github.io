// Validates the contact form: checks every field is filled in,
// then shows a confirmation alert on success.

document.addEventListener('DOMContentLoaded', function () {
  var form = document.getElementById('contactForm');
  if (!form) return; // script also loads harmlessly on index.html if reused

  var status = document.getElementById('formStatus');

  form.addEventListener('submit', function (e) {
    e.preventDefault();

    var fullName = document.getElementById('fullName').value.trim();
    var email = document.getElementById('email').value.trim();
    var country = document.getElementById('country').value.trim();
    var comments = document.getElementById('comments').value.trim();

    if (!fullName || !email || !country || !comments) {
      status.textContent = 'Please fill in all fields before submitting.';
      status.className = 'form-status error';
      return;
    }

    // Simple email sanity check
    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      status.textContent = 'Please enter a valid email address.';
      status.className = 'form-status error';
      return;
    }

    status.textContent = '';
    alert('Thanks, ' + fullName + '! Your message has been submitted successfully.');

    form.reset();
  });
});
