  // Mobile Menu Toggle
        const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
        const nav = document.querySelector('nav');

        mobileMenuBtn.addEventListener('click', () => {
            nav.classList.toggle('active');
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (!nav.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                nav.classList.remove('active');
            }
        });

        // Simple testimonial slider
        const testimonials = [
            {
                text: '"NigerCloud a transformé notre infrastructure IT. Leur cloud souverain nous offre à la fois performance et sécurité, avec un support réactif."',
                author: "Fatouma Diallo",
                role: "Directrice Technique, Entreprise XYZ"
            },
            {
                text: '"La migration vers NigerCloud s\'est faite en toute transparence. Leur équipe nous a accompagnés à chaque étape avec professionnalisme."',
                author: "Ibrahim Sani",
                role: "DSI, Groupe ABC"
            },
            {
                text: '"Depuis que nous avons adopté les solutions NigerCloud, nous avons gagné en performance tout en réduisant nos coûts d\'infrastructure."',
                author: "Aïchatou Ousmane",
                role: "Directrice Financière, Société 123"
            }
        ];

        let currentTestimonial = 0;
        const testimonialElement = document.querySelector('.testimonial-card');

        function changeTestimonial() {
            testimonialElement.style.opacity = 0;

            setTimeout(() => {
                testimonialElement.innerHTML = `
                    <p class="testimonial-text">${testimonials[currentTestimonial].text}</p>
                    <div class="testimonial-author">${testimonials[currentTestimonial].author}</div>
                    <div class="testimonial-role">${testimonials[currentTestimonial].role}</div>
                `;

                testimonialElement.style.opacity = 1;

                currentTestimonial = (currentTestimonial + 1) % testimonials.length;
            }, 500);
        }

        // Change testimonial every 5 seconds
        setInterval(changeTestimonial, 5000);

          document.addEventListener('DOMContentLoaded', function() {
            const faqItems = document.querySelectorAll('.faq-item');
            
            faqItems.forEach(item => {
                const question = item.querySelector('.faq-question');
                
                question.addEventListener('click', () => {
                    // Fermer les autres éléments FAQ ouverts
                    faqItems.forEach(otherItem => {
                        if (otherItem !== item && otherItem.classList.contains('active')) {
                            otherItem.classList.remove('active');
                        }
                    });
                    
                    // Basculer l'élément actuel
                    item.classList.toggle('active');
                });
            });
            
            // Ouvrir le premier élément FAQ par défaut
            if (faqItems.length > 0) {
                faqItems[0].classList.add('active');
            }
        });


        // Fonction pour le bouton de retour en haut
        const backToTopButton = document.querySelector('.back-to-top');
        
        // Afficher ou masquer le bouton selon la position de défilement
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                backToTopButton.classList.add('show');
            } else {
                backToTopButton.classList.remove('show');
            }
        });
        
        // Retour en haut quand on clique sur le bouton
        backToTopButton.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
       