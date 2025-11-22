// document.getElementById("loginForm").addEventListener("submit", function(e) {
//     e.preventDefault();

//     const username = document.getElementById("username").value;
//     localStorage.setItem("loggedUser", username);

//     // Redirect to next page after login
//     window.location.href = "index.html";
// });
function loginUser() {
    const name = document.getElementById("username").value;
    const phone = document.getElementById("phone").value;
    const password = document.getElementById("password").value;
    const msg = document.getElementById("msg");

    if (!name || !phone || !password) {
        msg.textContent = "⚠️ Please fill all fields!";
        return;
    }

    // ✅ Admin check
    if (name === "admin" && password === "admin123") {
        localStorage.setItem("isAdmin", true);
        window.location.href = "admin.html";
        return;
    }

    // ✅ Normal user
    let users = JSON.parse(localStorage.getItem("users")) || [];
    users.push({ name, phone, password });
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", name);

    alert("✅ Login successful!");
    window.location.href = "index.html";
}
