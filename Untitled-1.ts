

    fetch('http://localhost:8000/users/login', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({email, password})
  })
  .then(async res => {
    const data = await res.json();
    if (res.ok) {
      // Save JWT token
       localStorage.setItem('token', data.access_token);
     const wishlistKey = `aura_wishlist_${email.toLowerCase()}`;
if (!localStorage.getItem(wishlistKey)) {
    localStorage.setItem(wishlistKey, JSON.stringify([]));
}



     showAlert(`Welcome back! Successfully logged in as: ${email}`, 'success');



      setTimeout(() => {
        window.location.href = 'buyerd.html';
      }, 1000);
    } else {
      throw new Error(data.detail || 'Login failed');
    }
  })


  .catch(error => {
    showAlert(error.message, 'error');
  })
  .finally(() => {
    btn.textContent = originalText;
    btn.style.opacity = '1';
  });
});







    registerForm.addEventListener('submit', function(e) {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const email = document.getElementById('email').value;
      const phone = document.getElementById('phone').value;
      const password = document.getElementById('password').value;
      
      // Validate email format
      if (!validateEmail(email)) {
        showAlert('Please enter a valid email address in the format: user@example.com', 'error');
        return;
      }
      
      // Validate password length
      if (!validatePassword(password)) {
        showAlert('Password must be exactly 5 characters long', 'error');
        return;
      }
      
      // Validate phone number (10 digits)
      if (phone.length !== 10 || !/^\d{10}$/.test(phone)) {
        showAlert('Please enter a valid 10-digit phone number', 'error');
        return;
      }
      
      // Validate name (not empty)
      if (name.trim().length < 2) {
        showAlert('Please enter your full name (at least 2 characters)', 'error');
        return;
      }
      
      // Add loading state
      const btn = this.querySelector('.btn');
      const originalText = btn.textContent;
      btn.textContent = 'Creating Account...';
      btn.style.opacity = '0.7';
      
      // Simulate registration process
      setTimeout(() => {
        // Persist login state
        localStorage.setItem('aura_isLoggedIn', 'true');
        localStorage.setItem('aura_userEmail', email);


        const userEmail = email.toLowerCase(); // normalize
if (!localStorage.getItem(`aura_wishlist_${userEmail}`)) {
    localStorage.setItem(`aura_wishlist_${userEmail}`, JSON.stringify([]));
}