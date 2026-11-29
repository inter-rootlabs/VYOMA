// Properties page JavaScript

// Property data
const properties = [
    {
        id: '1',
        title: 'The Presidential Penthouse',
        location: 'Bandra West, Mumbai',
        price: 85000000,
        type: 'penthouse',
        status: 'available',
        beds: 5,
        baths: 6,
        area: 6500,
        description: 'An iconic penthouse offering unparalleled views of the Arabian Sea.',
        images: ['https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'],
        features: ['Sea View', 'Private Terrace', 'Smart Home', 'Concierge'],
        agent: {
            name: 'Arjun Kapoor',
            phone: '+91 63623 51909',
            email: 'arjun@vyoma.com',
            photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
            whatsapp: '916362351909'
        }
    },
    {
        id: '2',
        title: 'Garden Villa Estate',
        location: 'Juhu, Mumbai',
        price: 125000000,
        type: 'villa',
        status: 'available',
        beds: 6,
        baths: 7,
        area: 12000,
        description: 'A sprawling estate with lush gardens and contemporary architecture.',
        images: ['https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800'],
        features: ['Private Garden', 'Home Theater', 'Wine Cellar', 'Staff Quarters'],
        agent: {
            name: 'Priya Sharma',
            phone: '+91 63623 51909',
            email: 'priya@vyoma.com',
            photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
            whatsapp: '916362351909'
        }
    },
    {
        id: '3',
        title: 'Skyline Residences',
        location: 'Powai, Mumbai',
        price: 45000000,
        type: 'apartment',
        status: 'available',
        beds: 3,
        baths: 3,
        area: 2400,
        description: 'Modern living with panoramic city views in a premium tower.',
        images: ['https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'],
        features: ['City View', 'Modular Kitchen', 'Floor-to-Ceiling Windows'],
        agent: {
            name: 'Rahul Verma',
            phone: '+91 63623 51909',
            email: 'rahul@vyoma.com',
            photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
            whatsapp: '916362351909'
        }
    }
];

// Format price
function formatPrice(price) {
    if (price >= 10000000) {
        return `₹${(price / 10000000).toFixed(1)} Cr`;
    }
    return `₹${(price / 100000).toFixed(0)} L`;
}

// Render property card
function renderPropertyCard(property) {
    return `
        <div class="property-card" data-type="${property.type}" data-status="${property.status}" data-location="${property.location.toLowerCase()}">
            <div class="property-image">
                <img src="${property.images[0]}" alt="${property.title}" loading="lazy">
                <div class="property-overlay">
                    <div class="property-price">${formatPrice(property.price)}</div>
                    <a href="property-detail.html?id=${property.id}" class="property-link">
                        View Details
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M5 12h14M12 5l7 7-7 7"/>
                        </svg>
                    </a>
                </div>
                <button class="property-favorite" onclick="toggleFavorite(this)">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                    </svg>
                </button>
                <span class="property-status">${property.status}</span>
            </div>
            <div class="property-content">
                <h3 class="property-title">${property.title}</h3>
                <div class="property-location">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                        <circle cx="12" cy="10" r="3"/>
                    </svg>
                    ${property.location}
                </div>
                <div class="property-features">
                    <span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M2 4v16h20V4H2z"/>
                            <path d="M2 9h20"/>
                        </svg>
                        ${property.beds} Beds
                    </span>
                    <span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M9 2v6"/><path d="M12 2v6"/><path d="M15 2v6"/>
                            <path d="M3 12h18"/><path d="M3 18h18"/>
                        </svg>
                        ${property.baths} Baths
                    </span>
                    <span>
                        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <rect x="3" y="3" width="18" height="18" rx="2"/>
                        </svg>
                        ${property.area.toLocaleString()} sq ft
                    </span>
                </div>
                <div class="property-type">${property.type}</div>
            </div>
        </div>
    `;
}

// Load properties
function loadProperties() {
    const grid = document.getElementById('propertiesGrid');
    const emptyState = document.getElementById('emptyState');
    const urlParams = new URLSearchParams(window.location.search);

    // Get filter values from URL or inputs
    const location = urlParams.get('location') || document.getElementById('filterLocation')?.value || '';
    const type = urlParams.get('type') || document.getElementById('filterType')?.value || '';
    const status = urlParams.get('status') || document.getElementById('filterStatus')?.value || '';

    // Filter properties
    const filtered = properties.filter(property => {
        if (location && !property.location.toLowerCase().includes(location.toLowerCase())) return false;
        if (type && property.type !== type) return false;
        if (status && property.status !== status) return false;
        return true;
    });

    if (filtered.length > 0) {
        grid.innerHTML = filtered.map(renderPropertyCard).join('');
        grid.style.display = 'grid';
        emptyState.style.display = 'none';
    } else {
        grid.style.display = 'none';
        emptyState.style.display = 'block';
    }
}

// Clear filters
function clearFilters() {
    if (document.getElementById('filterLocation')) document.getElementById('filterLocation').value = '';
    if (document.getElementById('filterType')) document.getElementById('filterType').value = '';
    if (document.getElementById('filterStatus')) document.getElementById('filterStatus').value = '';
    window.location.href = 'properties.html';
}

// Set view mode
function setView(mode) {
    const grid = document.getElementById('propertiesGrid');
    const buttons = document.querySelectorAll('.view-toggle button');

    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (mode === 'list') {
        grid.style.gridTemplateColumns = '1fr';
    } else {
        grid.style.gridTemplateColumns = 'repeat(3, 1fr)';
    }
}

// Toggle favorite
function toggleFavorite(button) {
    button.classList.toggle('active');
    const svg = button.querySelector('svg');
    if (button.classList.contains('active')) {
        svg.setAttribute('fill', 'currentColor');
        button.style.color = '#D4AF37';
    } else {
        svg.setAttribute('fill', 'none');
        button.style.color = '';
    }
}

// Make functions globally accessible
window.toggleFavorite = toggleFavorite;
window.setView = setView;
window.clearFilters = clearFilters;

// Filter event listeners
document.addEventListener('DOMContentLoaded', () => {
    loadProperties();

    const filterLocation = document.getElementById('filterLocation');
    const filterType = document.getElementById('filterType');
    const filterStatus = document.getElementById('filterStatus');

    if (filterLocation) filterLocation.addEventListener('input', loadProperties);
    if (filterType) filterType.addEventListener('change', loadProperties);
    if (filterStatus) filterStatus.addEventListener('change', loadProperties);
});
