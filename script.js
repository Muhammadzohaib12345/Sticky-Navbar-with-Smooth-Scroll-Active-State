document.addEventListener('DOMContentLoaded', () => {
    const header = document.querySelector('.header');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const progressBar = document.getElementById('myBar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    let lastScrollTop = 0;

    // Debounce function to limit the rate at which a function fires
    function debounce(func, wait = 10, immediate = true) {
        let timeout;
        return function() {
            let context = this, args = arguments;
            let later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            let callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }

    function handleScroll() {
        let currentScroll = window.scrollY || document.documentElement.scrollTop;

        // 1. Sticky Navbar & Background Color Change
        if (currentScroll > 50) {
            header.classList.add('sticky');
        } else {
            header.classList.remove('sticky');
        }

        // Hide/Show navbar on scroll (Advanced UX)
        // Adjust condition to avoid hiding near the very top
        if (currentScroll > lastScrollTop && currentScroll > header.offsetHeight + 100) {
            // Scroll Down
            header.classList.add('hidden');
        } else {
            // Scroll Up
            header.classList.remove('hidden');
        }
        lastScrollTop = currentScroll <= 0 ? 0 : currentScroll;

        // 2. Active Link Highlighting
        let currentSection = '';
        sections.forEach(section => {
            // Adjusted offset to trigger earlier when scrolling down
            const sectionTop = section.offsetTop - header.offsetHeight - 100; 
            const sectionHeight = section.clientHeight;
            if (currentScroll >= sectionTop && currentScroll < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        // Add active class to current section's link
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (currentSection && link.getAttribute('href').includes(currentSection)) {
                link.classList.add('active');
            } else if (!currentSection && currentScroll < 100) {
                // Default to home if near the top
                if(link.getAttribute('href') === '#home') {
                    link.classList.add('active');
                }
            }
        });

        // 3. Scroll Progress Indicator
        let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        let scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + "%";
    }

    // Attach scroll event with debounce
    window.addEventListener('scroll', debounce(handleScroll, 10));

    // Initial check in case page is reloaded in the middle
    handleScroll();

    // 4. Mobile Hamburger Menu
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

    // Smooth Scrolling using JavaScript (scrollIntoView) as an alternative to CSS scroll-behavior
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            const targetSection = document.getElementById(targetId);
            
            if (targetSection) {
                // Calculate position considering sticky header
                const headerOffset = document.querySelector('.header').offsetHeight;
                const elementPosition = targetSection.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});
