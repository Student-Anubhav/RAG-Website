// ================= Navbar Dropdown =================
document.querySelectorAll('.dropbtn').forEach(btn => {
    btn.addEventListener('click', function (e) {
        e.preventDefault();

        // Close other open dropdowns
        document.querySelectorAll('.dropdown-content').forEach(menu => {
            if (menu !== this.nextElementSibling) {
                menu.style.display = "none";
            }
        });

        // Toggle this dropdown
        let dropdown = this.nextElementSibling;
        dropdown.style.display = dropdown.style.display === "block" ? "none" : "block";
    });
});

// Close dropdown if clicked outside
window.addEventListener('click', function (e) {
    if (!e.target.matches('.dropbtn')) {
        document.querySelectorAll('.dropdown-content').forEach(menu => {
            menu.style.display = "none";
        });
    }
});


// ================= Hero Button Navigation =================
document.addEventListener('DOMContentLoaded', function() {
    const buildButton = document.querySelector('.button'); 
    
    if (buildButton) {
        buildButton.addEventListener('click', function() {
            window.location.href = "index2.html";
        });
    } else {
        console.error("Error: 'Build Your Resume Now' button with class .button not found.");
    }
});


// ================= Hero Section Links Animation =================
const links = document.querySelectorAll(".links a");

links.forEach(link => {
    link.addEventListener("mouseover", () => {
        link.style.transform = "scale(1.2)";
        link.style.transition = "0.3s";
        link.style.color = "#f39c12";
    });

    link.addEventListener("mouseout", () => {
        link.style.transform = "scale(1)";
        link.style.color = "#0073e6";
    });
});



// function useTemplate(templateId) {
//     // Ye user ko builder page pe le jayega aur template id ke saath bhejega
//     window.location.href = "builder.html?template=" + templateId;
// }

function selectTemplate(templateId) {
    window.location.href = `info-form.html?template=${templateId}`;
}
