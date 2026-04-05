document.addEventListener('DOMContentLoaded', () => {
    // Navigasyon Mantığı
    const navButtons = document.querySelectorAll('.nav-btn');
    const sections = document.querySelectorAll('.section');

    navButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active from all buttons
            navButtons.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');

            // Hide all sections with fade out
            const targetId = btn.getAttribute('data-target');
            
            sections.forEach(section => {
                section.style.opacity = 0;
                section.style.transform = 'translateY(20px)';
                
                setTimeout(() => {
                    section.classList.remove('active');
                    if(section.id === targetId) {
                        section.classList.add('active');
                        // Small delay to allow display:block to apply before animation
                        requestAnimationFrame(() => {
                            section.style.opacity = 1;
                            section.style.transform = 'translateY(0)';
                        });
                    }
                }, 300); // match CSS transition time
            });
        });
    });

    // Lightbox Mantığı
    const projectItems = document.querySelectorAll('.project-item');
    const modal = document.getElementById('imageModal');
    const modalImage = document.getElementById('modalImage');
    const closeModal = document.querySelector('.close-modal');

    const closeLightbox = () => {
        modal.classList.remove('active');
        setTimeout(() => {
            modalImage.src = '';
        }, 300);
    };

    projectItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-src');
            if (imgSrc) {
                modalImage.src = imgSrc;
                modal.classList.add('active');
            }
        });
    });

    closeModal.addEventListener('click', closeLightbox);
    
    // Arkaya Tıklayınca Kapatma
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeLightbox();
        }
    });

    // ESC Tuşu ile Kapatma
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            closeLightbox();
        }
    });
});
