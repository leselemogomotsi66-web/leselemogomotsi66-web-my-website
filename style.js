const projects = [
{ title: "Bio Page", description: "My first HTML and CSS page." },
{ title: "Responsive Nav", description: "A flexbox nav bar that adapts." },
{ title: "Grid Gallery", description: "Cards laid out with CSS Grid." },
{ title: "Contact Form", description: "A form with validation." }
];

console.log(projects[0].title);

const grid = document.querySelector("#projectsGrid");
projects.forEach(function (project) {
const card = document.createElement("div");
card.className = "project-card";
card.innerHTML = "<h3>" + project.title + "</h3><p>" + project.description + "</p>";
grid.appendChild(card);
});


 

const contactForm = document.getElementById("contactForm");
const formResponse = document.getElementById("formResponse");

if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault(); // Stops page reload and redirect to index.html

    const nameInput = document.getElementById("name").value.trim();
    formResponse.textContent = `Thanks, ${nameInput}! Your message was received.`;

    contactForm.reset(); // Clears Name, Email, Topic, and Message fields
  });
}