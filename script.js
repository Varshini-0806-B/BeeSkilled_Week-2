document.addEventListener('DOMContentLoaded', () => {
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const closeBtn = document.querySelector('.close-btn');

    // Open lightbox when a gallery item is clicked
    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgElement = item.querySelector('img');
            const imgSrc = imgElement.getAttribute('src');
            
            // Set lightbox image source
            lightboxImg.setAttribute('src', imgSrc);
            
            // Show lightbox
            lightbox.classList.add('active');
            
            // Prevent body scrolling while modal is open
            document.body.style.overflow = 'hidden';
        });
    });

    // Close lightbox function
    const closeLightbox = () => {
        lightbox.classList.remove('active');
        
        // Restore body scrolling after transition
        setTimeout(() => {
            document.body.style.overflow = 'auto';
            // Clear src to avoid flashing previous image on next open
            lightboxImg.setAttribute('src', '');
        }, 400); // Matches CSS transition duration
    };

    // Close button click listener
    closeBtn.addEventListener('click', closeLightbox);

    // Close when clicking outside the image
    lightbox.addEventListener('click', (e) => {
        // If the click target is the lightbox background itself (not the image)
        if (e.target === lightbox || e.target.classList.contains('lightbox-content')) {
            closeLightbox();
        }
    });

    // Close on Escape key press
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && lightbox.classList.contains('active')) {
            closeLightbox();
        }
    });
});
