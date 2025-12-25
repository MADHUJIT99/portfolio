// Wait for the page to load
document.addEventListener('DOMContentLoaded', function() {
    
    // 1. SMOOTH SCROLLING FOR NAVIGATION LINKS
    // This makes clicking nav links smoothly scroll to sections
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault(); // Stop normal link behavior
            
            // Find the section to scroll to
            const target = document.querySelector(this.getAttribute('href'));
            
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // 2. CONTACT FORM HANDLING
    // This handles the contact form submission
    const contactForm = document.querySelector('.contact-form');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault(); // Stop form from actually submitting
        
        // Get the form data
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const message = document.getElementById('message').value;
        
        // Simple validation - check if all fields are filled
        if (name && email && message) {
            // Show success message
            alert('Thank you for your message! I\'ll get back to you soon.');
            
            // Clear the form
            this.reset();
        } else {
            // Show error message
            alert('Please fill in all fields.');
        }
    });

    // 3. NAVBAR SCROLL EFFECT
    // This changes the navbar appearance when scrolling
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        
        // If user scrolled more than 100px
        if (window.scrollY > 100) {
            // Make navbar more solid and add stronger shadow
            navbar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            navbar.style.boxShadow = '0 4px 25px rgba(0, 0, 0, 0.2)';
        } else {
            // Keep original gradient at top
            navbar.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.1)';
        }
    });

    // 4. SKILL CARDS ANIMATION ON SCROLL (Optional Enhancement)
    // This adds animation when skill cards come into view
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Apply observer to skill cards
    document.querySelectorAll('.skill-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

    // Apply observer to project cards too
    document.querySelectorAll('.project-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });

});

// 5. UTILITY FUNCTIONS (You can add more features here)

// Function to highlight active navigation link
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
}

// Call the function on scroll
window.addEventListener('scroll', updateActiveNavLink);

// Console message for developers who inspect the site
console.log('👋 Hey there! Thanks for checking out my portfolio code!');
console.log('🚀 Built with HTML, CSS, and JavaScript');
console.log('💼 Feel free to reach out if you want to collaborate!');