
document.getElementById("searchInput").addEventListener("keyup", function() {
  const filter = this.value.toLowerCase();
  const cars = document.querySelectorAll(".carcard");

  cars.forEach(car => {
    const name = car.querySelector("h3").textContent.toLowerCase();
    car.style.display = name.includes(filter) ? "block" : "none";
  });
});

document.querySelectorAll(".book-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    alert("Welcome....Booking Confirmed!!!!---Happy journey 🚗---");
  });
});
document.addEventListener("DOMContentLoaded", () => {
  // show username
  const user = localStorage.getItem("currentUser") || "Guest";
  const userSpan = document.getElementById("userName");
  if (userSpan) userSpan.textContent = user;

  // handle book button click
  document.querySelectorAll(".book-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const carName = btn.closest(".carcard").querySelector("h3").textContent;
      const booking = {
        user: user,
        car: carName,
        time: new Date().toLocaleString(),
      };

      // save in localStorage
      let allBookings = JSON.parse(localStorage.getItem("bookings") || "[]");
      allBookings.push(booking);
      localStorage.setItem("bookings", JSON.stringify(allBookings));

      alert(`${carName} booked successfully!`);
    });
  });
});

