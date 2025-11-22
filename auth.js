
// SIGNUP
function signupUser() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const password = document.getElementById("password").value;
  const msg = document.getElementById("msg");

  if (!name || !phone || !password) {
    msg.textContent = "⚠️ Please fill all fields!";
    return;
  }

  let users = JSON.parse(localStorage.getItem("users")) || [];
  users.push({ name, phone, password });
  localStorage.setItem("users", JSON.stringify(users));

  alert("✅ Signup successful! You can login now.");
  window.location.href = "login.html";
}

// LOGIN
function loginUser() {
  const name = document.getElementById("loginName").value;
  const password = document.getElementById("loginPassword").value;
  const msg = document.getElementById("msg");

  if (!name || !password) {
    msg.textContent = "⚠️ Please fill all fields!";
    return;
  }

  // Admin login
  if (name === "admin" && password === "admin123") {
    localStorage.setItem("isAdmin", true);
    window.location.href = "admin.html";
    return;
  }

  // User login
  const users = JSON.parse(localStorage.getItem("users")) || [];
  const validUser = users.find(u => u.name === name && u.password === password);

  if (validUser) {
    localStorage.setItem("currentUser", name);
    window.location.href = "index.html";
  } else {
    msg.textContent = "❌ Invalid name or password!";
  }
}
