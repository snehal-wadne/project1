document.addEventListener("DOMContentLoaded", () => {
  // ================== THEME TOGGLE ==================
  const themeToggle = document.getElementById("themeToggle");
  const sem1 = document.getElementById("sem1");
  const sem2 = document.getElementById("sem2");

  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    if (document.body.classList.contains("dark-theme")) {
      themeToggle.textContent = "Light Theme";
    } else {
      themeToggle.textContent = "Dark Theme";
    }
  });

  // ================== NEXT SEMESTER SCROLL ==================
  const nextButton = document.createElement("button");
  nextButton.textContent = "Next Semester";
  nextButton.style.marginTop = "30px";
  nextButton.style.padding = "10px 20px";
  nextButton.style.fontSize = "1rem";
  nextButton.style.cursor = "pointer";
  nextButton.style.borderRadius = "8px";
  nextButton.style.border = "none";
  nextButton.style.backgroundColor = "#004080";
  nextButton.style.color = "#ffd700";
  nextButton.style.fontWeight = "bold";

  sem1.appendChild(nextButton);

  nextButton.addEventListener("click", () => {
    sem2.scrollIntoView({ behavior: "smooth" });
  });
});
