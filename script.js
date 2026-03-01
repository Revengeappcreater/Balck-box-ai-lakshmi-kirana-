// Initialize Cart Count
let cartCount = 0;

// Function to update the badge UI
function updateCartBadge() {
    const badge = document.getElementById('cart-badge');
    badge.innerText = cartCount;
    
    // Simple animation effect for the badge
    badge.classList.add('animate__bounce'); // If you add animate.css, otherwise standard css transition
}

// Function called when "Buy Ingredients" is clicked in Recipe Card
function addIngredientsToCart() {
    // In a real app, this would add multiple items to the cart array
    // Here we simulate adding a "Bundle"
    cartCount++; 
    
    updateCartBadge();
    
    // Provide feedback to user
    alert("Puran Poli ingredients added to cart!");
}

// Optional: Function to toggle cart dropdown (placeholder for future expansion)
function toggleCart() {
    console.log("Cart clicked - Open Cart Modal");
    // You will implement the cart modal in a later task
}
