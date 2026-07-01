document.addEventListener('DOMContentLoaded', () => {

    /* ==========================================
       1. NAVIGATION & SCROLL CONTROLLERS
       ========================================== */
    const header = document.getElementById('header');
    const navMenu = document.getElementById('nav-menu');
    const mobileToggle = document.getElementById('mobile-toggle');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky header shadow & background blur on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // Mobile Navigation Menu Toggle
    mobileToggle.addEventListener('click', () => {
        navMenu.classList.toggle('mobile-active');
        // Toggle icon lines between burger and close
        const isActive = navMenu.classList.contains('mobile-active');
        mobileToggle.innerHTML = isActive 
            ? `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>`
            : `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
    });

    // Close menu when navigation item clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('mobile-active');
            mobileToggle.innerHTML = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>`;
        });
    });

    // Intersection Observer for Active Nav highlight & Entrance Animation Reveal
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.25
    };

    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    if (link.getAttribute('href') === `#${id}`) {
                        link.classList.add('active');
                    } else {
                        link.classList.remove('active');
                    }
                });
            }
        });
    }, observerOptions);

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
            }
        });
    }, { threshold: 0.15 });

    // Track active sections and reveal-elements
    document.querySelectorAll('section').forEach(section => {
        sectionObserver.observe(section);
    });

    document.querySelectorAll('.reveal').forEach(el => {
        revealObserver.observe(el);
    });

    /* ==========================================
       2. TESTIMONIALS SLIDER
       ========================================== */
    const slides = document.querySelectorAll('.testimonial-slide');
    const dotsContainer = document.getElementById('slider-dots-container');
    const prevBtn = document.getElementById('prev-review');
    const nextBtn = document.getElementById('next-review');
    let currentSlide = 0;
    let slideInterval;

    function initSliderDots() {
        dotsContainer.innerHTML = '';
        slides.forEach((_, idx) => {
            const dot = document.createElement('span');
            dot.classList.add('slider-dot');
            if (idx === 0) dot.classList.add('active');
            dot.setAttribute('data-index', idx);
            dot.addEventListener('click', () => {
                goToSlide(idx);
                resetAutoSlide();
            });
            dotsContainer.appendChild(dot);
        });
    }

    function updateSliderUI() {
        slides.forEach((slide, idx) => {
            slide.classList.remove('active');
            slide.style.display = 'none';
            if (idx === currentSlide) {
                slide.classList.add('active');
                slide.style.display = 'flex';
            }
        });
        const dots = dotsContainer.querySelectorAll('.slider-dot');
        dots.forEach((dot, idx) => {
            dot.classList.toggle('active', idx === currentSlide);
        });
    }

    function goToSlide(n) {
        currentSlide = (n + slides.length) % slides.length;
        updateSliderUI();
    }

    function nextSlide() {
        goToSlide(currentSlide + 1);
    }

    function startAutoSlide() {
        slideInterval = setInterval(nextSlide, 5000);
    }

    function resetAutoSlide() {
        clearInterval(slideInterval);
        startAutoSlide();
    }

    if (slides.length > 0) {
        initSliderDots();
        updateSliderUI();
        startAutoSlide();

        prevBtn.addEventListener('click', () => {
            goToSlide(currentSlide - 1);
            resetAutoSlide();
        });

        nextBtn.addEventListener('click', () => {
            goToSlide(currentSlide + 1);
            resetAutoSlide();
        });
    }

    /* ==========================================
       3. CUSTOM MOCKUP CUSTOMIZER STUDIO
       ========================================== */
    const modelSelector = document.getElementById('device-model');
    const livePhoneMockup = document.getElementById('live-phone-mockup');
    const mockupBg = document.getElementById('mockup-bg');
    
    // File inputs & Drop Zone
    const dropZone = document.getElementById('drop-zone');
    const imageUpload = document.getElementById('image-upload');
    const alignmentControls = document.getElementById('alignment-controls');
    
    // Sliders
    const zoomSlider = document.getElementById('zoom-slider');
    const shiftXSlider = document.getElementById('shift-x-slider');
    const shiftYSlider = document.getElementById('shift-y-slider');
    const rotateSlider = document.getElementById('rotate-slider');
    const addCustomCartBtn = document.getElementById('add-custom-cart-btn');

    let userUploadedImage = null; // Stores dataURL string

    // Update phone styling classes (notches, bezel curves) based on selection
    modelSelector.addEventListener('change', (e) => {
        const selectedModel = e.target.value;
        livePhoneMockup.className = 'phone-mockup ' + selectedModel;
    });

    // Image Upload triggers
    dropZone.addEventListener('click', () => {
        imageUpload.click();
    });

    imageUpload.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) handleImageFile(file);
    });

    // Drag & Drop handlers
    ['dragenter', 'dragover'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            dropZone.classList.add('dragover');
        }, false);
    });

    ['dragleave', 'drop'].forEach(eventName => {
        dropZone.addEventListener(eventName, (e) => {
            e.preventDefault();
            dropZone.classList.remove('dragover');
        }, false);
    });

    dropZone.addEventListener('drop', (e) => {
        const dt = e.dataTransfer;
        const file = dt.files[0];
        if (file) handleImageFile(file);
    });

    function handleImageFile(file) {
        if (!file.type.startsWith('image/')) {
            alert('Please upload an image file (PNG, JPG, or JPEG).');
            return;
        }

        const reader = new FileReader();
        reader.onload = (e) => {
            userUploadedImage = e.target.result;
            // Update live mockup background pattern
            mockupBg.style.backgroundImage = `url(${userUploadedImage})`;
            
            // Activate alignment controls
            alignmentControls.style.opacity = '1';
            alignmentControls.style.pointerEvents = 'auto';

            // Reset adjusters
            zoomSlider.value = 100;
            shiftXSlider.value = 0;
            shiftYSlider.value = 0;
            rotateSlider.value = 0;
            applyMockupTransformations();
        };
        reader.readAsDataURL(file);
    }

    // Alignment Slider updates
    function applyMockupTransformations() {
        const scaleVal = zoomSlider.value / 100;
        const translateX = shiftXSlider.value;
        const translateY = shiftYSlider.value;
        const rotateDeg = rotateSlider.value;

        // Apply scale, translation shifts, and rotations
        mockupBg.style.transform = `scale(${scaleVal}) translate(${translateX}px, ${translateY}px) rotate(${rotateDeg}deg)`;
    }

    [zoomSlider, shiftXSlider, shiftYSlider, rotateSlider].forEach(slider => {
        slider.addEventListener('input', applyMockupTransformations);
    });

    /* ==========================================
       4. SHOPPING CART STATE MANAGEMENT
       ========================================== */
    let cart = [];
    const cartBadgeCount = document.getElementById('cart-badge-count');
    const cartSummaryItems = document.getElementById('cart-summary-items');
    const summarySubtotal = document.getElementById('summary-subtotal');
    const summaryTotal = document.getElementById('summary-total');
    const placeOrderBtn = document.getElementById('place-order-btn');
    const cartToggle = document.getElementById('cart-toggle');

    // Init Cart from LocalStorage cache
    function initCart() {
        const cachedCart = localStorage.getItem('dropcovers_cart');
        if (cachedCart) {
            cart = JSON.parse(cachedCart);
        }
        updateCartUI();
    }

    function saveCart() {
        localStorage.setItem('dropcovers_cart', JSON.stringify(cart));
        updateCartUI();
    }

    function updateCartUI() {
        // Update badge count
        const totalItemsCount = cart.length;
        cartBadgeCount.textContent = totalItemsCount;

        if (totalItemsCount === 0) {
            cartSummaryItems.innerHTML = `
                <div class="cart-empty-message">Your shopping cart is empty. Choose a featured design or use the Customizer to start.</div>
            `;
            summarySubtotal.textContent = '₹0';
            summaryTotal.textContent = '₹0';
            placeOrderBtn.disabled = true;
        } else {
            cartSummaryItems.innerHTML = '';
            let subtotal = 0;

            cart.forEach((item, index) => {
                subtotal += item.price;
                
                const itemEl = document.createElement('div');
                itemEl.classList.add('cart-item');
                itemEl.innerHTML = `
                    <img src="${item.img}" alt="${item.name}" class="cart-item-img" onerror="this.src='https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=100&h=100&fit=crop&q=80';">
                    <div class="cart-item-details">
                        <div class="cart-item-name">${item.name}</div>
                        <div class="cart-item-model">${item.model}</div>
                    </div>
                    <div class="cart-item-price">₹${item.price}</div>
                    <div class="cart-item-remove" data-index="${index}" title="Remove Item">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="3 6 5 6 21 6"></polyline>
                            <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path>
                        </svg>
                    </div>
                `;
                cartSummaryItems.appendChild(itemEl);
            });

            summarySubtotal.textContent = `₹${subtotal}`;
            summaryTotal.textContent = `₹${subtotal}`;
            placeOrderBtn.disabled = false;
        }

        // Add event listeners to remove buttons
        document.querySelectorAll('.cart-item-remove').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const idx = parseInt(btn.getAttribute('data-index'));
                cart.splice(idx, 1);
                saveCart();
            });
        });
    }

    // Scroll to cart container / Checkout
    cartToggle.addEventListener('click', (e) => {
        e.preventDefault();
        document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    });

    // Add Featured item click handlers
    document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const id = btn.getAttribute('data-id');
            const name = btn.getAttribute('data-name');
            const price = parseInt(btn.getAttribute('data-price'));
            const img = btn.getAttribute('data-img');
            
            // Featured items prompt model selection or default to active selection/iPhone 15
            const activeModelEl = document.getElementById('device-model');
            const modelName = activeModelEl.options[activeModelEl.selectedIndex].text;

            // Animate button feedback
            btn.textContent = '✓ Added';
            btn.classList.add('added-to-cart');
            setTimeout(() => {
                btn.textContent = 'Add to Cart';
                btn.classList.remove('added-to-cart');
            }, 1500);

            // Add item
            cart.push({
                id: `${id}-${Date.now()}`,
                name: name,
                price: price,
                model: modelName,
                img: img,
                isCustom: false
            });
            saveCart();
        });
    });

    // Add Custom design click handler
    addCustomCartBtn.addEventListener('click', () => {
        const modelValue = modelSelector.value;
        const modelName = modelSelector.options[modelSelector.selectedIndex].text;

        const defaultCoverPath = 'assets/astral_void.jpg';
        const coverImg = userUploadedImage ? userUploadedImage : defaultCoverPath;
        const coverName = userUploadedImage ? 'My Custom Design' : 'DropCovers Custom Cover';
        
        // Custom covers are premium priced: ₹1,199
        cart.push({
            id: `custom-${Date.now()}`,
            name: coverName,
            price: 1199,
            model: modelName,
            img: coverImg,
            isCustom: true
        });
        saveCart();

        // Animate button feedback
        addCustomCartBtn.textContent = '✓ Added to Cart';
        addCustomCartBtn.style.background = '#10b981';
        setTimeout(() => {
            addCustomCartBtn.innerHTML = `
                Add Custom Design to Cart
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <circle cx="9" cy="21" r="1"></circle>
                    <circle cx="20" cy="21" r="1"></circle>
                    <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
                </svg>
            `;
            addCustomCartBtn.style.background = '';
        }, 2000);

        // Smooth scroll down to order form checkout summary
        document.getElementById('order').scrollIntoView({ behavior: 'smooth' });
    });

    // Direct image upload optional field logic on form
    const directUploadInput = document.getElementById('direct-upload-input');
    directUploadInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const imgData = e.target.result;
                const modelName = modelSelector.options[modelSelector.selectedIndex].text;
                // Add directly as custom item
                cart.push({
                    id: `direct-${Date.now()}`,
                    name: 'Uploaded Design Cover',
                    price: 1199,
                    model: modelName,
                    img: imgData,
                    isCustom: true
                });
                saveCart();
                alert('Vibrant image loaded directly and added to checkout cart summary!');
                directUploadInput.value = '';
            };
            reader.readAsDataURL(file);
        }
    });

    /* ==========================================
       5. SECURE CHECKOUT SUBMISSION & MODAL
       ========================================== */
    const checkoutForm = document.getElementById('checkout-form');
    const orderSuccessModal = document.getElementById('order-success-modal');
    const successOrderId = document.getElementById('success-order-id');
    const modalCloseBtn = document.getElementById('modal-close-btn');

    checkoutForm.addEventListener('submit', (e) => {
        e.preventDefault();

        // Perform validation
        const nameVal = document.getElementById('shipping-name').value.trim();
        const phoneVal = document.getElementById('shipping-phone').value.trim();
        const emailVal = document.getElementById('shipping-email').value.trim();
        const addressVal = document.getElementById('shipping-address').value.trim();
        const cityVal = document.getElementById('shipping-city').value.trim();
        const pincodeVal = document.getElementById('shipping-pincode').value.trim();

        if (!nameVal || !phoneVal || !emailVal || !addressVal || !cityVal || !pincodeVal) {
            alert('Please fill out all required shipping and address fields.');
            return;
        }

        if (cart.length === 0) {
            alert('Your shopping cart is empty. Please select a design cover first.');
            return;
        }

        // Generate mock Order ID
        const randomNum = Math.floor(100000 + Math.random() * 900000);
        const orderId = `DC-${randomNum}`;
        successOrderId.textContent = orderId;

        // Open checkout success modal
        orderSuccessModal.classList.add('active');

        // Clear shopping cart state
        cart = [];
        saveCart();

        // Reset forms
        checkoutForm.reset();
    });

    // Close Modal and scroll to top
    modalCloseBtn.addEventListener('click', () => {
        orderSuccessModal.classList.remove('active');
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // Close modal on escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && orderSuccessModal.classList.contains('active')) {
            orderSuccessModal.classList.remove('active');
        }
    });

    /* ==========================================
       6. BOOTSTRAP INITIALIZATION
       ========================================== */
    initCart();
});
