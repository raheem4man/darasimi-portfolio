
// Welcome message
console.log("Welcome to Darasimi's Developer Portfolio!");

// Smooth navigation
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', function(event) {
        const target = document.querySelector(
            this.getAttribute('href')
        );

        if (target) {
            event.preventDefault();

            target.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});

// Welcome interaction
window.addEventListener('load', function() {
    console.log("Portfolio loaded successfully!");
});

// Button interaction
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('click', function() {
        console.log("Portfolio button clicked!");
    });
});
