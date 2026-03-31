document.addEventListener("DOMContentLoaded", function () {

  const steps = document.querySelectorAll(".form-step");
  const nextBtns = document.querySelectorAll(".next-btn");
  const prevBtns = document.querySelectorAll(".prev-btn");

  let currentStep = 0;

  nextBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      steps[currentStep].classList.remove("active");
      currentStep++;
      steps[currentStep].classList.add("active");
    });
  });

  prevBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      steps[currentStep].classList.remove("active");
      currentStep--;
      steps[currentStep].classList.add("active");
    });
  });

});

function goToEditor() {
  let experience = document.getElementById("experience").value;
  let role = document.getElementById("role").value;
  let age = document.getElementById("age").value;

  const urlParams = new URLSearchParams(window.location.search);
  const templateId = urlParams.get("template");

  window.location.href = `editor.html?template=${templateId}&experience=${experience}&role=${role}&age=${age}`;
}