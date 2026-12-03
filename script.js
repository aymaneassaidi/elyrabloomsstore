tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        burgundy: {
                            DEFAULT: '#641226',
                            dark: '#520D1E',
                            deep: '#3A0814',
                            light: '#821B34',
                        },
                        blush: {
                            50: '#FFF8FA',
                            100: '#FCE7EC',
                            200: '#F8D0DA',
                            300: '#F2B5C4',
                            400: '#E592A7',
                        },
                        gold: {
                            light: '#F3E5AB',
                            DEFAULT: '#D4AF37',
                            rose: '#C99E67',
                            dark: '#9E7823',
                        }
                    },
                    fontFamily: {
                        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
                        script: ['"Great Vibes"', 'cursive'],
                        sans: ['"Plus Jakarta Sans"', 'sans-serif'],
                    },
                    boxShadow: {
                        'luxury': '0 20px 50px -12px rgba(100, 18, 38, 0.14)',
                        'gold-glow': '0 0 25px rgba(212, 175, 55, 0.25)',
                        'medallion': '0 8px 20px -4px rgba(100, 18, 38, 0.12), inset 0 2px 4px rgba(255, 255, 255, 0.8)',
                    }
                }
            }
        }
// Mobile & Touch UX Enhancements
(function () {
    function syncBodyScrollLock() {
        const anyModalOpen = ['checkout-modal', 'account-modal', 'search-modal', 'quickview-modal'].some(id => {
            const el = document.getElementById(id);
            return el && !el.classList.contains('hidden');
        });
        const anyDrawerOpen = ['cart-drawer', 'wishlist-drawer'].some(id => {
            const el = document.getElementById(id);
            return el && !el.classList.contains('translate-x-full');
        });
        document.body.style.overflow = (anyModalOpen || anyDrawerOpen) ? 'hidden' : '';
    }

    const observer = new MutationObserver(syncBodyScrollLock);
    document.addEventListener('DOMContentLoaded', () => {
        ['checkout-modal', 'account-modal', 'search-modal', 'quickview-modal', 'cart-drawer', 'wishlist-drawer'].forEach(id => {
            const target = document.getElementById(id);
            if (target) {
                observer.observe(target, { attributes: true, attributeFilter: ['class'] });
            }
        });

        // Swipe right to close side drawers on mobile touch screens
        ['cart-drawer', 'wishlist-drawer'].forEach(id => {
            const drawer = document.getElementById(id);
            if (!drawer) return;
            let touchStartX = 0;
            let touchCurrentX = 0;

            drawer.addEventListener('touchstart', (e) => {
                if (e.touches.length === 1) {
                    touchStartX = e.touches[0].clientX;
                    touchCurrentX = touchStartX;
                }
            }, { passive: true });

            drawer.addEventListener('touchmove', (e) => {
                if (e.touches.length === 1) {
                    touchCurrentX = e.touches[0].clientX;
                }
            }, { passive: true });

            drawer.addEventListener('touchend', () => {
                const deltaX = touchCurrentX - touchStartX;
                if (deltaX > 85) {
                    if (id === 'cart-drawer' && typeof toggleCartDrawer === 'function') {
                        toggleCartDrawer();
                    } else if (id === 'wishlist-drawer' && typeof toggleWishlistDrawer === 'function') {
                        toggleWishlistDrawer();
                    }
                }
                touchStartX = 0;
                touchCurrentX = 0;
            }, { passive: true });
        });
    });
})();
