
// Mobile navigation menu

const menuBtn = document.getElementById("menuBtn");
const navbar = document.getElementById("navbar");

menuBtn.addEventListener("click", function () {
    navbar.classList.toggle("open");
});

// Close menu after clicking a link

document.querySelectorAll("#navbar a").forEach(function(link) {
    link.addEventListener("click", function() {
        navbar.classList.remove("open");
    });
});

// Automatically update copyright year

document.getElementById("year").textContent =
    new Date().getFullYear();

// Select programme automatically

const applyLinks = document.querySelectorAll(".apply-link");
const programSelect = document.getElementById("program");

applyLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        programSelect.value = link.dataset.program;
    });
});

// Application form

const supportForm = document.getElementById("supportForm");
const formMessage = document.getElementById("formMessage");

supportForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const request = {
        program: programSelect.value,
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        location: document.getElementById("location").value,
        message: document.getElementById("message").value,
        date: new Date().toLocaleString()
    };

    // Save demo request in browser storage

    let requests = JSON.parse(
        localStorage.getItem("rajaMiahRequests") || "[]"
    );

    requests.push(request);

    localStorage.setItem(
        "rajaMiahRequests",
        JSON.stringify(requests)
    );

    formMessage.textContent =
        "Thank you! Your demo request has been saved in this browser. It has not been sent to the foundation.";

    supportForm.reset();
});
