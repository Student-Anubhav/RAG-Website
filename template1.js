
window.addEventListener("DOMContentLoaded", () => {
  // Data get karo
  const data = JSON.parse(localStorage.getItem("resumeInfo"));
  if (data) {
    console.log("Loaded user data:", data);
    // Example: tu chahe to ye data kahin show bhi kara sakta hai
    // document.querySelector("[data-field='experience']").textContent = data.experience;
  }

  // Make all fields editable
  document.querySelectorAll("[data-field]").forEach(el => {
    el.setAttribute("contenteditable", "true");
  });
});



window.addEventListener("DOMContentLoaded", () => {
  // Data get karo
  const data = JSON.parse(localStorage.getItem("resumeInfo"));
  if (data) {
    console.log("Loaded user data:", data);
    // Example: tu chahe to ye data kahin show bhi kara sakta hai
    // document.querySelector("[data-field='experience']").textContent = data.experience;
  }

  // Make all fields editable
  document.querySelectorAll("[data-field]").forEach(el => {
    el.setAttribute("contenteditable", "true");
  });
});


