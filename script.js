// Sample product data
        const products = [
            {
                id: 1,
                name: "Apple iPhone 13 Pro",
                price: 99990,
                category: "Electronics",
                image: imgsrc="./assets/iphone.jpg"
            },
            {
                id: 2,
                name: "Samsung Galaxy S22 Ultra",
                price: 109990,
                category: "Electronics",
                image: imgsrc="./assets/samsung ultra.avif"
            },
            {
                id: 3,
                name: "Sony WH-1000XM5 Headphones",
                price: 29990,
                category: "Electronics",
                image: imgsrc= "./assets/headphones.webp"
            },
            {
                id: 4,
                name: "Nike Air Max 270",
                price: 11999,
                category: "Fashion",
                image: imgsrc= "./assets/Alfarun-Men's-Sneakers.avif"
            },
            {
                id: 5,
                name: "Adidas Ultraboost 22",
                price: 15999,
                category: "Fashion",
                image: imgsrc="./assets/GX6640_09_standard.avif"
            },
            {
                id: 6,
                name: "Apple Watch Series 8",
                price: 45900,
                category: "Electronics",
                image: imgsrc="./assets/watch.webp"
            },
            {
                id: 7,
                name: "Instant Pot Duo 7-in-1",
                price: 8990,
                category: "Home & Kitchen",
                image: imgsrc="./assets/cooker.webp"
            },
            {
                id: 8,
                name: "Dyson V11 Vacuum Cleaner",
                price: 49990,
                category: "Home & Kitchen",
                image: imgsrc="./assets/cordless.webp"
            }
        ];

        // Shopping cart
        let cart = [];
        let currentStep = 1;

        // Initialize the application
        function init() {
            renderProducts();
            setupEventListeners();
            updateCartCount();
        }

        // Render products on the page
        function renderProducts() {
            const container = document.getElementById('products-container');
            container.innerHTML = '';
            
            products.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <img src="${product.image}" alt="${product.name}" class="product-img">
                    <div class="product-info">
                        <div class="product-category">${product.category}</div>
                        <div class="product-title">${product.name}</div>
                        <div class="product-price">₹${product.price.toLocaleString()}</div>
                        <div class="product-actions">
                            <button class="btn-add-to-cart" data-id="${product.id}">Add to Cart</button>
                            <button class="btn-wishlist"><i class="far fa-heart"></i></button>
                        </div>
                    </div>
                `;
                container.appendChild(productCard);
            });
            
            // Add event listeners to Add to Cart buttons
            document.querySelectorAll('.btn-add-to-cart').forEach(button => {
                button.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.dataset.id);
                    addToCart(productId);
                });
            });
        }

        // Add product to cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;
            
            const existingItem = cart.find(item => item.id === productId);
            
            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    id: product.id,
                    name: product.name,
                    price: product.price,
                    image: product.image,
                    quantity: 1
                });
            }
            
            updateCartCount();
            
            // Show notification
            showNotification(`${product.name} added to cart!`);
        }

        // Remove item from cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            renderCartItems();
            updateCartCount();
        }

        // Update item quantity in cart
        function updateQuantity(productId, newQuantity) {
            if (newQuantity < 1) {
                removeFromCart(productId);
                return;
            }
            
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity = newQuantity;
                renderCartItems();
            }
        }

        // Render cart items in modal
        function renderCartItems() {
            const container = document.getElementById('cart-items');
            container.innerHTML = '';
            
            if (cart.length === 0) {
                container.innerHTML = '<p style="text-align: center; padding: 30px;">Your cart is empty</p>';
                document.getElementById('cart-subtotal').textContent = '₹0';
                document.getElementById('cart-total').textContent = '₹0';
                return;
            }
            
            let subtotal = 0;
            
            cart.forEach(item => {
                const itemTotal = item.price * item.quantity;
                subtotal += itemTotal;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <img src="${item.image}" alt="${item.name}" class="cart-item-img">
                    <div class="cart-item-details">
                        <div class="cart-item-title">${item.name}</div>
                        <div class="cart-item-price">₹${item.price.toLocaleString()}</div>
                        <div class="cart-item-actions">
                            <button class="quantity-btn minus" data-id="${item.id}">-</button>
                            <span class="item-quantity">${item.quantity}</span>
                            <button class="quantity-btn plus" data-id="${item.id}">+</button>
                            <button class="btn-remove" data-id="${item.id}">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </div>
                `;
                container.appendChild(cartItem);
            });
            
            document.getElementById('cart-subtotal').textContent = `₹${subtotal.toLocaleString()}`;
            document.getElementById('cart-total').textContent = `₹${subtotal.toLocaleString()}`;
            
            // Add event listeners to quantity buttons
            document.querySelectorAll('.quantity-btn.minus').forEach(button => {
                button.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.dataset.id);
                    const item = cart.find(item => item.id === productId);
                    if (item) {
                        updateQuantity(productId, item.quantity - 1);
                    }
                });
            });
            
            document.querySelectorAll('.quantity-btn.plus').forEach(button => {
                button.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.dataset.id);
                    const item = cart.find(item => item.id === productId);
                    if (item) {
                        updateQuantity(productId, item.quantity + 1);
                    }
                });
            });
            
            document.querySelectorAll('.btn-remove').forEach(button => {
                button.addEventListener('click', (e) => {
                    const productId = parseInt(e.target.closest('.btn-remove').dataset.id);
                    removeFromCart(productId);
                });
            });
        }

        // Update cart count in header
        function updateCartCount() {
            const count = cart.reduce((total, item) => total + item.quantity, 0);
            document.querySelector('.cart-count').textContent = count;
        }

        // Show notification
        function showNotification(message) {
            const notification = document.createElement('div');
            notification.className = 'notification';
            notification.textContent = message;
            notification.style.cssText = `
                position: fixed;
                bottom: 20px;
                right: 20px;
                background: var(--success);
                color: white;
                padding: 15px 25px;
                border-radius: 4px;
                box-shadow: 0 4px 12px rgba(0,0,0,0.15);
                z-index: 1000;
                animation: fadeIn 0.3s, fadeOut 0.3s 2.7s;
            `;
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        // Setup event listeners
        function setupEventListeners() {
            // Cart icon click
            document.getElementById('cart-icon').addEventListener('click', () => {
                renderCartItems();
                document.getElementById('cart-modal').style.display = 'flex';
            });
            
            // Close cart modal
            document.getElementById('close-cart').addEventListener('click', () => {
                document.getElementById('cart-modal').style.display = 'none';
            });
            
            // Proceed to checkout
            document.getElementById('proceed-to-checkout').addEventListener('click', () => {
                if (cart.length === 0) {
                    showNotification('Your cart is empty!');
                    return;
                }
                
                document.getElementById('cart-modal').style.display = 'none';
                document.getElementById('checkout-container').style.display = 'block';
                document.querySelector('.products').style.display = 'none';
                document.querySelector('.hero').style.display = 'none';
                document.querySelector('footer').style.display = 'none';
                window.scrollTo(0, 0);
            });
            
            // Back to cart from checkout
            document.getElementById('back-to-cart').addEventListener('click', () => {
                document.getElementById('checkout-container').style.display = 'none';
                document.querySelector('.products').style.display = 'block';
                document.querySelector('.hero').style.display = 'block';
                document.querySelector('footer').style.display = 'block';
                document.getElementById('cart-modal').style.display = 'flex';
            });
            
            // Continue to payment
            document.getElementById('continue-to-payment').addEventListener('click', () => {
                // Validate address form
                const firstName = document.getElementById('first-name').value;
                const lastName = document.getElementById('last-name').value;
                const address = document.getElementById('address').value;
                const city = document.getElementById('city').value;
                const state = document.getElementById('state').value;
                const zip = document.getElementById('zip').value;
                const phone = document.getElementById('phone').value;
                
                if (!firstName || !lastName || !address || !city || !state || !zip || !phone) {
                    showNotification('Please fill all required fields');
                    return;
                }
                
                // Move to payment step
                document.getElementById('step-address').classList.remove('active');
                document.getElementById('step-payment').classList.add('active');
                document.getElementById('address-form').style.display = 'none';
                document.getElementById('payment-form').style.display = 'block';
                currentStep = 2;
            });
            
            // Back to address
            document.getElementById('back-to-address').addEventListener('click', () => {
                document.getElementById('step-payment').classList.remove('active');
                document.getElementById('step-address').classList.add('active');
                document.getElementById('payment-form').style.display = 'none';
                document.getElementById('address-form').style.display = 'block';
                currentStep = 1;
            });
            
            // Place order
            document.getElementById('place-order').addEventListener('click', () => {
                // Get total
                const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
                document.getElementById('order-total').textContent = `₹${total.toLocaleString()}`;
                
                // Move to confirmation step
                document.getElementById('step-payment').classList.remove('active');
                document.getElementById('step-confirmation').classList.add('active');
                document.getElementById('payment-form').style.display = 'none';
                document.getElementById('confirmation').style.display = 'block';
                currentStep = 3;
            });
            
            // Continue shopping after order
            document.getElementById('continue-shopping').addEventListener('click', () => {
                // Reset the cart
                cart = [];
                updateCartCount();
                
                // Reset the UI
                document.getElementById('checkout-container').style.display = 'none';
                document.querySelector('.products').style.display = 'block';
                document.querySelector('.hero').style.display = 'block';
                document.querySelector('footer').style.display = 'block';
                
                // Reset checkout steps
                document.getElementById('step-confirmation').classList.remove('active');
                document.getElementById('step-address').classList.add('active');
                document.getElementById('confirmation').style.display = 'none';
                document.getElementById('address-form').style.display = 'block';
                currentStep = 1;
            });
        }

        // Initialize the app when the page loads
        window.addEventListener('DOMContentLoaded', init);