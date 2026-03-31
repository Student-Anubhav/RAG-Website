// Wait until page is fully loaded
document.addEventListener("DOMContentLoaded", () => {
  const loginBtn = document.getElementById("btn");

  loginBtn.addEventListener("click", (e) => {
    e.preventDefault(); // prevent form reload

    // Get username and password fields
    const username = document.querySelector('input[placeholder="Username"]').value.trim();
    const password = document.querySelector('input[placeholder="Password"]').value.trim();

    // Simple validation
    if (username === "" || password === "") {
      alert("Please enter both username and password!");
    } else {
      alert("You have logged in successfully 🎉");

      // Redirect to start.html after 2 seconds
      setTimeout(() => {
        window.location.href = "start.html";
      }, 2000);
    }
  });
});
