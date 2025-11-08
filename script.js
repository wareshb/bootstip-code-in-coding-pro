document.addEventListener('DOMContentLoaded', function() {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const email = document.getElementById('loginEmail').value;
            alert('Login successful! Welcome, ' + email);
            window.location.href = 'index.html';
        });
    }

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('registerName').value;
            const password = document.getElementById('registerPassword').value;
            const confirmPassword = document.getElementById('confirmPassword').value;
            
            if (password !== confirmPassword) {
                alert('Passwords do not match!');
                return;
            }
            
            alert('Registration successful! Welcome, ' + name);
            window.location.href = 'login.html';
        });
    }

    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const name = document.getElementById('contactName').value;
            alert('Thank you, ' + name + '! Your message has been sent successfully. We will get back to you soon.');
            contactForm.reset();
        });
    }

    const addToCartButtons = document.querySelectorAll('.btn-primary');
    addToCartButtons.forEach(function(button) {
        if (button.textContent === 'Add to Cart') {
            button.addEventListener('click', function() {
                alert('Product added to cart!');
            });
        }
    });
});
