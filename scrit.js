// JavaScript for Blue Bells - Handcrafted Jewelry

const whatsappNumber = '2348071648606';

// --- Product Data ---
// All your jewelry items are stored in a single JavaScript array.
// This is what makes your website a "Single Page Application."
const products = [
    {
        id: 1,
        name: 'Golden Serenity Necklace',
        image: 'Assets/WEDDINGS/Jewelry Set For Women.jpeg',
        price: '95.00',
        category: 'weddings',
        details: '18K Gold Plated'
    },
    {
        id: 2,
        name: 'Emerald Elegance',
        image: 'Assets/WEDDINGS/Hyacinth Bridgerton _ It’s in his kiss by Julia Quinn _ The Bridgerton Series _ Aesthetic.jpeg',
        price: '150.00',
        category: 'weddings',
        details: 'Silver Stone'
    },
    {
        id: 3,
        name: 'Celestial Sparkle',
        image: 'Assets/WEDDINGS/Indian Wedding Jewelry Sets.jpeg',
        price: '150.00',
        category: 'wedding',
        details: 'Cubic Zirconia'
    },
    {
        id: 4,
        name: 'Rose Gold Charm Bracelet',
        image: 'Assets/TO GIFT/goldbeauty.jpeg',
        price: '55.00',
        category: 'gifts',
        details: 'Rose Gold Plated'
    },
    {
        id: 5,
        name: 'Talking Beads',
        image: 'Assets/TO GIFT/talking beads.jpeg',
        price: '99.00',
        category: 'gifts',
        details: 'Choose your bead'
    },
    {
        id: 6,
        name: 'Warm Gold',
        image: 'Assets/TO GIFT/silent gold.jpeg',
        price: '88.00',
        category: 'gifts',
        details: 'Silent Gold'
    },
     {
        id: 7,
        name: 'Hyacinth Drop',
        image: 'Assets/TO GIFT/Hyacinth Bridgerton _ It’s in his kiss by Julia Quinn _ The Bridgerton Series _ Aesthetic.jpeg',
        price: '150.00',
        category: 'gifts',
        details: 'Bead like Water Drop'
    },
    {
        id: 8,
        name: 'Ceremony Shine Set',
        image: 'Assets/TO GIFT/ceremony shine.jpeg',
        price: '88.00',
        category: 'gifts',
        details: 'Events Shine; Statements'
    },
    {
        id: 9,
        name: 'Ceremony Sparkle',
        image: 'Assets/TO GIFT/ceremony sparkle.jpeg',
        price: '98.00',
        category: 'gifts',
        details: 'Made to Spark!'
    },
    {
        id: 10,
        name: 'Emerald Tear Drop',
        image: 'Assets/WEDDINGS/Hyacinth Bridgerton _ It’s in his kiss by Julia Quinn _ The Bridgerton Series _ Aesthetic.jpeg',
        price: '150.00',
        category: 'gems',
        details: 'Genuine Emerald Stone'
    },
     {
        id: 11,
        name: 'Clear stone',
        image: 'Assets/GEMS & STONES/crystal clear stone.jpeg',
        price: '160.00',
        category: 'gifts',
        details: 'Choose your stone'
    },
     {
        id: 12,
        name: 'Hot-pink stone',
        image: 'Assets/GEMS & STONES/download.jpeg',
        price: '180.00',
        category: 'gifts',
        details: 'Elegance! perfectly made!'
    },
    {
        id: 13,
        name: 'Golden Flower',
        image: 'Assets/CASUALS/Golden Flower.jpeg',
        price: '100.00',
        category: 'casuals',
        details: 'Freshwater Pearls Flower'
    },
    {
        id: 14,
        name: 'Simple Gold Hoops',
        image: 'Assets/CASUALS/2pc TEEM SET.jpeg',
        price: '35.00',
        category: 'casuals',
        details: 'Simple and elegant'
    },
    {
        id: 15,
        name: 'Ceremony Sparkle; AISH SET',
        image: 'Assets/CASUALS/5pc AISH SET.jpeg',
        price: '50.00',
        category: 'casuals',
        details: 'Choose your birthstone'
    },

    {
        id: 16,
        name: 'Crystal Stone',
        image: 'Assets/CASUALS/5pc MK SET.jpeg',
        price: '60.00',
        category: 'casuals',
        details: 'Clear Sparkle Stone'
    },
    {
        id: 17,
        name: 'Alloy Smooth Butterfly Rings',
        image: 'Assets/CASUALS/Alloy Smooth Butterfly Rings Set.jpeg',
        price: '30.00',
        category: 'casuals',
        details: 'Your Butterfly Favorites'
    },
    {
        id: 18,
        name: 'Black Rings set',
        image: 'Assets/CASUALS/black ring set.jpeg',
        price: '30.00',
        category: 'casuals',
        details: 'Sets of Black Beautiful Rings'
    },
    {
        id: 19,
        name: 'Bracelets in Fives',
        image: 'Assets/CASUALS/Bracelets IN 5cs BY CRESENT.jpeg',
        price: '55.00',
        category: 'casuals',
        details: 'Bracelets by Crescent'
    },
    {
        id: 20,
        name: 'Bracelets in Eights',
        image: 'Assets/CASUALS/Bracelets IN 8cs BY MOON.jpeg',
        price: '87.00',
        category: 'casuals',
        details: 'Bracelets by MOON'
    },
    {
        id: 21,
        name: 'Classy Three',
        image: 'Assets/CASUALS/BY 3 Classy.jpeg',
        price: '15.00',
        category: 'casuals',
        details: 'Classy Casual'
    },
    {
        id: 22,
        name: 'Cute Hand wear',
        image: 'Assets/CASUALS/Cute hAND.jpeg',
        price: '20.00',
        category: 'casuals',
        details: 'Designed for your cute wrist'
    },
    {
        id: 23,
        name: 'Set of Gold neckchain',
        image: 'Assets/CASUALS/GOLD RED 11pc.jpeg',
        price: '50.00',
        category: 'casuals',
        details: 'Gold chains with red stones'
    },
    {
        id: 24,
        name: 'Rings in pink',
        image: 'Assets/CASUALS/pink ring set.jpeg',
        price: '15.00',
        category: 'casuals',
        details: 'pink ring sets'
    },
    {
        id: 25,
        name: 'Stone RIngs in purple',
        image: 'Assets/CASUALS/purple stone ring set.jpeg',
        price: '30.00',
        category: 'casuals',
        details: 'purple stone rings'
    },
    {
        id: 26,
        name: 'Simple Gold Chain',
        image: 'Assets/CASUALS/SIMpLE GOLD.jpeg',
        price: '15.00',
        category: 'casuals',
        details: 'Tiny goldchain with bead'
    },
    {
        id: 27,
        name: 'Simple Ring Set',
        image: 'Assets/CASUALS/simple ring sets ❤️.jpeg',
        price: '20.00',
        category: 'casuals',
        details: 'casual ring set'
    },
    {
        id: 28,
        name: 'Stone Chains By AFFY',
        image: 'Assets/CASUALS/Stone Chains BY 12.jpeg',
        price: '25.00',
        category: 'casuals',
        details: 'set of casual stone chains'
    },
    {
        id: 29,
        name: 'White Ring Set',
        image: 'Assets/CASUALS/white ring set.jpeg',
        price: '25.00',
        category: 'casuals',
        details: 'set of white casual rings'
    },
    {
        id: 30,
        name: 'Crystal clear Stone',
        image: 'Assets/GEMS & STONES/crystal clear stone.jpeg',
        price: '200.00',
        category: 'gems',
        details: 'Crystal clear Stone'
    },
    {
        id: 31,
        name: 'Sparkle-pink Teardrop',
        image: 'Assets/GEMS & STONES/download.jpeg',
        price: '220.00',
        category: 'gems',
        details: 'Sparkle-pink Teardrop'
    }
];

// --- DOM Elements ---
const productGrid = document.getElementById('product-grid');
const searchInput = document.getElementById('searchInput');
const navLinks = document.querySelectorAll('.nav-link');
const subscribeForm = document.getElementById('subscribeForm');
const subscribeMessage = document.getElementById('subscribe-message');

// Modal Elements
const modal = document.getElementById('whatsappModal');
const closeModalButton = document.getElementById('closeModal');
const whatsappLink = document.getElementById('whatsappLink');
const modalItemName = document.getElementById('modal-item-name');

// --- Functions ---

/**
 * Renders a set of products to the main product grid.
 * @param {Array} productList - The array of products to display.
 */
function renderProducts(productList) {
    productGrid.innerHTML = ''; // Clear existing products
    if (productList.length === 0) {
        productGrid.innerHTML = '<p class="no-results-message">No items found. Please try a different search or category.</p>';
        return;
    }
    productList.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}">
            <div class="card-content">
                <span class="category">${product.category}</span>
                <h3>${product.name}</h3>
                <p class="price">$${product.price}</p>
                <button class="dm-button" data-item="${product.name}">DM on WhatsApp</button>
            </div>
        `;
        productGrid.appendChild(productCard);
    });

    // Attach event listeners to the newly created buttons
    const dmButtons = document.querySelectorAll('.dm-button');
    dmButtons.forEach(button => {
        button.addEventListener('click', () => {
            const itemName = button.getAttribute('data-item');
            showModal(itemName);
        });
    });
}

/**
 * Filters and renders products based on the search query.
 */
function handleSearch() {
    const query = searchInput.value.toLowerCase();
    const filteredProducts = products.filter(product => {
        return product.name.toLowerCase().includes(query) || 
               product.category.toLowerCase().includes(query) || 
               product.details.toLowerCase().includes(query);
    });
    renderProducts(filteredProducts);
}

/**
 * Filters and renders products based on the selected category.
 * @param {string} category - The category to filter by ('all', 'casuals', etc.).
 */
function handleCategoryClick(category) {
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.dataset.category === category) {
            link.classList.add('active');
        }
    });

    let filteredProducts = products;
    if (category !== 'all') {
        filteredProducts = products.filter(product => product.category === category);
    }
    renderProducts(filteredProducts);
}

/**
 * Handles the email subscription form submission.
 * This is a basic front-end example and does not save the email.
 * It provides user feedback on the submission.
 */
function handleSubscription(event) {
    event.preventDefault(); // Prevent the default form submission behavior.
    const email = document.getElementById('emailInput').value;

    if (email) {
        // Here you would typically send the email to a backend service.
        // For this project, we'll just show a success message.
        
        subscribeMessage.textContent = 'Thank you for subscribing!';
        subscribeMessage.classList.remove('hidden');
        subscribeMessage.classList.remove('error');
        subscribeMessage.classList.add('success');

        // Clear the input field
        document.getElementById('emailInput').value = '';
    } else {
        subscribeMessage.textContent = 'Please enter a valid email address.';
        subscribeMessage.classList.remove('hidden');
        subscribeMessage.classList.remove('success');
        subscribeMessage.classList.add('error');
    }
}

// --- WhatsApp Modal Functions ---
/**
 * @function showModal
 * @param {string} itemName The name of the product to display in the modal.
 */
function showModal(itemName) {
    modalItemName.textContent = itemName;
    modal.classList.add('is-visible');
    
    const message = `Hello, I would like to inquire about the ${itemName}. Is it still available?`;
    const encodedMessage = encodeURIComponent(message);
    const url = `https://wa.me/${whatsappNumber}?text=${encodedMessage}`;
    whatsappLink.href = url;
}

/**
 * @function hideModal
 */
function hideModal() {
    modal.classList.remove('is-visible');
}

// --- Event Listeners ---
document.addEventListener('DOMContentLoaded', () => {
    // Render all products when the page first loads
    renderProducts(products);

    // Add event listener for the search input
    searchInput.addEventListener('input', handleSearch);

    // Add event listeners for category navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', (event) => {
            event.preventDefault();
            handleCategoryClick(event.target.dataset.category);
        });
    });

    // Add event listener for the subscription form
    subscribeForm.addEventListener('submit', handleSubscription);
});

// Modal Event Listeners
closeModalButton.addEventListener('click', hideModal);
window.addEventListener('click', (event) => {
    if (event.target === modal) {
        hideModal();
    }
});
