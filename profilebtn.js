function openProfile() {
  window.location.href = "profilebtn.html"; 
}
// after login success (signup or login)
function showWelcome(userName) {
    document.getElementById("welcome").innerHTML = "Welcome " + userName;
    document.getElementById("welcome").style.color = "black"; // name black color
    document.getElementById("signoutBtn").style.display = "inline-block"; // show sign out button
}

// Sign out function
document.getElementById("signoutBtn").addEventListener("click", function() {
    // Clear user data
    localStorage.removeItem("loggedUser");

    // Redirect to login page
    window.location.href = "login.html";
});
window.onload = function() {
    const user = localStorage.getItem("loggedUser");
    if (user) {
        showWelcome(user);
    }
};
