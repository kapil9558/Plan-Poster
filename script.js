const buttons = document.querySelectorAll(".select-btn");

buttons.forEach((btn) => {
  btn.addEventListener("click", () => {
    buttons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    console.log("Selected:", btn.dataset.plan);
  });
});
