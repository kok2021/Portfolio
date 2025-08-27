document.addEventListener('DOMContentLoaded', function () {
    const modal = document.getElementById('modal');
    const modalImg = document.getElementById('modalImg');
    const modalTitle = document.getElementById('modalTitle');
    const modalClose = document.getElementById('modalClose');
    const portfolioItems = document.querySelectorAll('.portfolio-item img');

    portfolioItems.forEach(img => {
        img.addEventListener('click', function () {
            modal.style.display = 'flex';
            modalImg.src = this.src;
            modalImg.alt = this.alt;
            modalTitle.textContent = this.alt;
        });
    });

    modalClose.addEventListener('click', function () {
        modal.style.display = 'none';
        modalImg.src = '';
        modalTitle.textContent = '';
    });

    // Fermer la modale en cliquant en dehors du contenu
    modal.addEventListener('click', function (e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            modalImg.src = '';
            modalTitle.textContent = '';
        }
    });

    // Animation d'apparition des sections au scroll
    const sections = document.querySelectorAll('.portfolio-section');
    const onScroll = () => {
        sections.forEach(section => {
            const rect = section.getBoundingClientRect();
            if (rect.top < window.innerHeight - 80) {
                section.classList.add('visible');
            }
        });
    };
    window.addEventListener('scroll', onScroll);
    onScroll();

    const skillLevels = document.querySelectorAll('.skill-level');
    function animateSkills() {
        const skillsSection = document.querySelector('.skills-section');
        if (!skillsSection) return;
        const rect = skillsSection.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            skillLevels.forEach(bar => {
                bar.style.width = bar.getAttribute('style').split('width:')[1];
            });
            window.removeEventListener('scroll', animateSkills);
        }
    }
    window.addEventListener('scroll', animateSkills);
    animateSkills();
});