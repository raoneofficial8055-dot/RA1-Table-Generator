const form = document.getElementById("tableForm");
    const input = document.getElementById("tableNum");
    const output = document.getElementById("outputScreen");
    const toggle = document.getElementById("themeToggle");

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const num = parseInt(input.value);
      if (isNaN(num)) {
        output.innerHTML = "<h3 style='color:red;text-align:center;'>Please enter a valid number ⚠️</h3>";
        return;
      }

      output.innerHTML = "";
      for (let i = 1; i <= 10; i++) {
        const line = document.createElement("p");
        line.classList.add("table-line");
        line.style.animationDelay = `${i * 0.1}s`;
        line.textContent = `${num} × ${i} = ${num * i}`;
        output.appendChild(line);
      }
    });

    // 🌈 Toggle Theme + 🦋 Butterflies
    toggle.addEventListener("click", () => {
      toggle.classList.toggle("active");
      document.body.classList.toggle("baby-mode");

      if (document.body.classList.contains("baby-mode")) {
        for (let i = 0; i < 5; i++) {
          const butterfly = document.createElement("img");
          butterfly.src = "https://cdn-icons-png.flaticon.com/512/616/616408.png";
          butterfly.classList.add("butterfly");
          butterfly.style.top = `${Math.random() * 80 + 10}%`;
          butterfly.style.animationDuration = `${8 + Math.random() * 5}s`;
          document.body.appendChild(butterfly);
        }
      } else {
        document.querySelectorAll(".butterfly").forEach(b => b.remove());
      }
    });