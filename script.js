function toggleMenu() {
    var navLinks = document.querySelector(".nav-links");
    navLinks.classList.toggle("open");
}

// Close menu when a nav link is tapped
document.querySelectorAll(".nav-links a").forEach(function(link) {
    link.addEventListener("click", function() {
        var navLinks = document.querySelector(".nav-links");
        navLinks.classList.remove("open");
    });
});

function submitForm() {
    var name = document.getElementById("name").value;
    var phone = document.getElementById("phone").value;
    var issue = document.getElementById("issue").value;

    if (name === "" || phone === "" || issue === "") {
        document.getElementById("msg").innerText = "Please fill all details!";
        document.getElementById("msg").style.color = "#e74c3c";
        return;
    }

    document.getElementById("msg").innerText =
        "Thank you " + name + "! We will contact you soon.";
    document.getElementById("msg").style.color = "#25d366";

    document.getElementById("name").value = "";
    document.getElementById("phone").value = "";
    document.getElementById("issue").value = "";
}
