// Function to handle the navigation
function handleGetStartedClick() {
    // Ye line browser ko seedha 'index.html' file pe redirect kar degi.
    window.location.href = "index.html";
}

// Wait for the entire page to load completely
document.addEventListener('DOMContentLoaded', function() {
    // 'Get Started' button ko select karte hain using its class 'btn-primary'
    // Hum pehle 'hero-actions' ke andar waale button ko target karenge.
    const getStartedButton = document.querySelector('.hero-actions .btn-primary');

    // Agar button milta hai toh uspe click event listener laga denge
    if (getStartedButton) {
        getStartedButton.addEventListener('click', function(event) {
            // Default action (like navigating due to <a> tag) ko rok dete hain
            event.preventDefault(); 
            
            // Apni JavaScript function call karte hain
            handleGetStartedClick();
        });
    }
    
    // Top-right header waale button ko bhi handle karte hain (if needed)
    const getStartedTop = document.querySelector('.main-header .get-started-top');
    if (getStartedTop) {
        getStartedTop.addEventListener('click', function(event) {
            event.preventDefault(); 
            handleGetStartedClick();
        });
    }
});