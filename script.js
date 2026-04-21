function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

function toggleTheme() {
  document.documentElement.classList.toggle("dark");
}

const lines = [
  { id: "nameLine", text: "Nikitha R Patil" },
  { id: "roleLine", text: "AI & Data Science Intern" },
  { id: "skillsLine" }
];

const skills = ["Python", "Machine Learning", "SQL", "Data Analysis"];

function typeLine(el, text, speed = 40) {
  return new Promise(resolve => {
    el.innerHTML = "";
    let i = 0;
    function typing() {
      if (i < text.length) {
        el.innerHTML += text.charAt(i);
        i++;
        setTimeout(typing, speed);
      } else resolve();
    }
    typing();
  });
}

function typeSkills(el) {
  el.innerHTML = "";
  skills.forEach(skill => {
    const span = document.createElement("span");
    span.className = "bg-slate-700 text-white px-2 py-1 rounded text-xs";
    span.innerText = skill;
    el.appendChild(span);
  });
}

async function loopTyping() {
  while (true) {
    for (let line of lines) {
      const el = document.getElementById(line.id);

      if (line.id === "skillsLine") {
        typeSkills(el);
        await new Promise(r => setTimeout(r, 1500));
      } else {
        await typeLine(el, line.text);
        await new Promise(r => setTimeout(r, 800));
      }
    }

    await new Promise(r => setTimeout(r, 1200));

    lines.forEach(l => {
      const el = document.getElementById(l.id);
      if (el) el.innerHTML = "";
    });
  }
}

window.onload = loopTyping;