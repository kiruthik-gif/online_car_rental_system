
const ADMIN_PASSWORD = "kiruthik098";

document.getElementById('adminCheckBtn').addEventListener('click', function() {
  const val = document.getElementById('adminPass').value.trim();
  const msg = document.getElementById('msg');

  if (!val) { msg.textContent = "Please enter password."; return; }

  if (val === ADMIN_PASSWORD) {
    // mark admin session
    localStorage.setItem('isAdmin', 'true');
    // optional: record who entered, time
    localStorage.setItem('adminLastLogin', new Date().toISOString());
    // redirect to admin dashboard
    window.location.href = 'admin.html';
  } else {
    msg.textContent = "Incorrect password!";
    // small shake animation (optional)
    const input = document.getElementById('adminPass');
    input.classList.add('shake');
    setTimeout(()=> input.classList.remove('shake'), 500);
  }
});

// allow Enter key
document.getElementById('adminPass').addEventListener('keydown', function(e){
  if (e.key === 'Enter') document.getElementById('adminCheckBtn').click();
});
