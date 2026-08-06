// Step 1: Select all sections that we want to fade in
let sections = document.querySelectorAll(".about-section, .skills, .projects, .resume, .contact");

// Step 2: Add the "fade-in" class to each of them
sections.forEach(function (section) {
  section.classList.add("fade-in");
});

// Step 3: Create an Observer that watches when a section enters the screen
let observer = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    // entry.isIntersecting is true when the section is visible on screen
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
}, {
  threshold: 0.2 // section shows animation when 20% of it is visible
});

// Step 4: Tell the observer to watch every section
sections.forEach(function (section) {
  observer.observe(section);
});

// Step 5: Highlight active nav link based on scroll position
let navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", function () {
  let current = "";

  document.querySelectorAll("section").forEach(function (section) {
    let sectionTop = section.offsetTop;
    if (window.scrollY >= sectionTop - 200) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(function (link) {
    link.classList.remove("active-link");
    if (link.getAttribute("href") === "#" + current) {
      link.classList.add("active-link");
    }
  });
});

// Step 6: Search bar - filter skills and projects as user types
let searchInput = document.getElementById("searchInput");
let skillCards = document.querySelectorAll(".skill-card");
let projectCards = document.querySelectorAll(".project-card");

searchInput.addEventListener("input", function () {
  // get the text typed by user, in lowercase (so search is not case-sensitive)
  let searchText = searchInput.value.toLowerCase();

  // loop through skill cards and show/hide based on match
  skillCards.forEach(function (card) {
    let cardText = card.textContent.toLowerCase();

    if (cardText.includes(searchText)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });

  // loop through project cards and show/hide based on match
  projectCards.forEach(function (card) {
    let cardText = card.textContent.toLowerCase();

    if (cardText.includes(searchText)) {
      card.style.display = "block";
    } else {
      card.style.display = "none";
    }
  });
});