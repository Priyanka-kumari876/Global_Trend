const data = [
  {
    id: 101,
    image: "assets/images/w1.jpg",
    name: "Women Fit and Flare Elegant Dress - Perfect for Casual and Semi-Formal Occasions",
    new_price: 500.00,
    old_price: 700.50,
    category: "Women",
    description: "This fit and flare dress combines elegance and comfort, making it a perfect choice for casual and semi-formal occasions."
  },
  {
    id: 102,
    image: "assets/images/w2.jpg",
    name: "Women Off-Shoulder Floral Dress - Light and Airy with a Trendy Design",
    new_price: 800.00,
    old_price: 1000.00,
    category: "Women",
    description: "An off-shoulder floral dress for women that is light, airy, and designed to keep you looking trendy and chic."
  },
  {
    id: 103,
    image: "assets/images/w3.jpg",
    name: "Women Bodycon Stylish Evening Dress - A Sleek and Elegant Choice for Night Outs",
    new_price: 1200.00,
    old_price: 1500.00,
    category: "Women",
    description: "This bodycon evening dress offers a sleek silhouette and elegant design, perfect for night outs and formal events."
  },
  {
    id: 104,
    image: "assets/images/w4.jpg",
    name: "Women A-Line Sleeveless Casual Dress - Comfortable and Stylish Everyday Wear",
    new_price: 600.00,
    old_price: 850.00,
    category: "Women",
    description: "A sleeveless A-line dress offering comfort and style, ideal for everyday wear and casual outings."
  }
  ,
    {
      id: 105,
      image: "assets/images/w5.jpeg",
      name: "Women High-Low Party Dress - Flowy and Fun Design for Special Events",
      new_price: 750.00,
      old_price: 900.00,
      category: "Women",
      description: "This high-low party dress is flowy and fun, designed to make you stand out at any special event."
    },
    {
      id: 106,
      image: "assets/images/w6.jpg",
      name: "Women Polka Dot Vintage Dress - A Charming Retro Look with Modern Comfort",
      new_price: 950.00,
      old_price: 1200.00,
      category: "Women",
      description: "A vintage-inspired polka dot dress that combines retro charm with modern comfort, perfect for any occasion."
    },
    {
      id: 107,
      image: "assets/images/w7.jpg",
      name: "Women Wrap Style Chic Dress - A Versatile Option for Both Work and Leisure",
      new_price: 700.00,
      old_price: 950.00,
      category: "Women",
      description: "This wrap-style chic dress offers versatility and elegance, making it suitable for both work and leisure."
    },
    {
      id: 108,
      image: "assets/images/w8.jpg",
      name: "Women Maxi Dress with Slit - Elegant and Breezy, Perfect for Summer Days",
      new_price: 1100.00,
      old_price: 1400.00,
      category: "Women",
      description: "An elegant maxi dress with a slit, designed to be breezy and stylish, perfect for summer days and outdoor events."
    },
    {
      id: 109,
      image: "assets/images/w9.jpg",
      name: "Women Pleated Stylish Midi Dress - A Modern Take on a Classic Design",
      new_price: 850.00,
      old_price: 1100.00,
      category: "Women",
      description: "This pleated midi dress blends a classic design with modern touches, offering a stylish look for any occasion."
    },
    {
      id: 110,
      image: "assets/images/7.webp",
      name: "Women Ruffle Sleeve Solid Dress - Simple Yet Sophisticated for Any Occasion",
      new_price: 650.00,
      old_price: 800.00,
      category: "Women",
      description: "A solid ruffle sleeve dress that is simple yet sophisticated, making it a versatile choice for any occasion."
    }
    
];

const colorButtons = document.querySelectorAll('.color-swatches .color');
let selectedColor = 'Red'; 
colorButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    colorButtons.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedColor = btn.classList.contains('red') ? 'Red' : btn.classList.contains('green') ? 'Green' : 'Blue';
  });
});

const sizeButtons = document.querySelectorAll('.productdisplay-right-sizes div');
let selectedSize = 'S'; // default size
sizeButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    sizeButtons.forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    selectedSize = btn.textContent;
  });
});

// Thumbnail scroll buttons functionality
const thumbScroll = document.getElementById('thumbnailScroll');
document.querySelector('.thumb-btn.left').addEventListener('click', () => {
  thumbScroll.scrollBy({ left: -110, behavior: 'smooth' });
});
document.querySelector('.thumb-btn.right').addEventListener('click', () => {
  thumbScroll.scrollBy({ left: 110, behavior: 'smooth' });
});

// Thumbnail click updates main image and active state
const thumbnails = document.querySelectorAll('#thumbnailContainer img');
const mainImage = document.getElementById('mainImage');
thumbnails.forEach(thumb => {
  thumb.addEventListener('click', () => {
    mainImage.src = thumb.src;
    thumbnails.forEach(t => t.classList.remove('active'));
    thumb.classList.add('active');
  });
});

// Modal open/close logic
function openModal(id) {
  document.getElementById(id).style.display = 'block';
}
function closeModal(id) {
  document.getElementById(id).style.display = 'none';
}
document.querySelectorAll('.modal .close').forEach(closeBtn => {
  closeBtn.addEventListener('click', e => {
    closeModal(e.target.closest('.modal').id);
  });
});
window.addEventListener('click', e => {
  document.querySelectorAll('.modal').forEach(modal => {
    if (e.target === modal) closeModal(modal.id);
  });
});
window.addEventListener('keydown', e => {
  if (e.key === 'Escape') {
    document.querySelectorAll('.modal').forEach(modal => modal.style.display = 'none');
  }
});
document.getElementById('sizeChartBtn').addEventListener('click', () => openModal('sizeModal'));
document.getElementById('compareColorsBtn').addEventListener('click', () => openModal('compareModal'));

// Compare colors modal selection
const compareSwatches = document.querySelectorAll('#compareModal .compare-swatches .color');
compareSwatches.forEach(btn => {
  btn.addEventListener('click', () => {
    const isSelected = btn.classList.toggle('selected');
    btn.setAttribute('aria-pressed', isSelected);
  });
});

// Tabs toggle functionality
const tabButtons = document.querySelectorAll('.tab-btn');
const tabContents = document.querySelectorAll('.tab-content');
tabButtons.forEach((btn, i) => {
  btn.addEventListener('click', () => {
    tabButtons.forEach(b => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    tabContents.forEach(c => c.classList.remove('active'));
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');
    tabContents[i].classList.add('active');
  });
});

// Populate Related Products
const relatedGrid = document.getElementById('relatedProductsGrid');
data.forEach(product => {
  const item = document.createElement('div');
  item.className = 'related-item';
  item.innerHTML = `
      <img src="${product.image}" alt="${product.name}" tabindex="0" />
      <p>${product.name}</p>
      <div class="item-price">
        <div class="new-price">₹${product.new_price.toFixed(2)}</div>
        <div class="old-price">₹${product.old_price.toFixed(2)}</div>
      </div>
  `;
  relatedGrid.appendChild(item);
});

// Pair Well With Carousel using first 4 but skipping the current example product
const pwCarousel = document.getElementById('pairWellCarousel');
data.slice(1, 7).forEach(product => {
  const pwItem = document.createElement('div');
  pwItem.className = 'pw-item';
  pwItem.innerHTML = `
    <img src="${product.image}" alt="${product.name}" />
    <div class="pw-info">${product.name}</div>
    <div class="pw-price">₹${product.new_price.toFixed(2)}</div>
    <button class="add-basket-btn" aria-label="Add ${product.name} to cart">Add to Cart</button>
  `;
  pwCarousel.appendChild(pwItem);
});

// Product  Suggestion 
const bundleItemsContainer = document.getElementById('bundleItems');
const bundleProducts = data.slice(0, 7);
bundleProducts.forEach(p => {
  const item = document.createElement('div');
  item.className = 'bundle-item';
  item.innerHTML = `
    <img src="${p.image}" alt="${p.name}" />
    <div>${p.name}</div>
    <div class="price">₹${p.new_price.toFixed(2)}</div>
  `;
  bundleItemsContainer.appendChild(item);
});
const bundleTotal = bundleProducts.reduce((acc, p) => acc + p.new_price, 0);
document.getElementById('bundleTotal').textContent = `Total Price: ₹${bundleTotal.toFixed(2)}`;

// Add bundle to cart button click
document.getElementById('addBundleToCartBtn').addEventListener('click', () => {
  alert('Bundle added to cart!');
});

// Add to Cart button click
document.getElementById('addToCartBtn').addEventListener('click', () => {
  alert(`Added ${selectedColor} color, size ${selectedSize} to cart.`);
});
