// Smooth scrolling for navigation links
document.querySelectorAll('.nav-links a').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();

        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            // Get the top position of the target element
            const elemTop = targetElement.getBoundingClientRect().top;
            
            // Get the current scroll position
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
            
            // Get the height of the fixed nav bar
            const navHeight = document.querySelector('nav').offsetHeight;
            
            // Calculate the final scroll position
            const targetPosition = elemTop + scrollTop - navHeight - 20; // 20px buffer

            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    });
});