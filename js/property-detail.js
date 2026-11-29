// Property detail page JavaScript

// Property data
const properties = {
    '1': {
        title: 'The Presidential Penthouse',
        location: 'Bandra West, Mumbai',
        price: 85000000,
        type: 'penthouse',
        status: 'available',
        beds: 5,
        baths: 6,
        area: 6500,
        description: 'An iconic penthouse offering unparalleled views of the Arabian Sea. This residence combines luxury with functionality, featuring floor-to-ceiling windows, premium finishes, and smart home technology throughout.',
        images: [
            'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
            'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
            'https://images.unsplash.com/photo-1600566753086-00f18f6b0050?w=800'
        ],
        features: ['Sea View', 'Private Terrace', 'Smart Home', 'Concierge', 'Wine Cellar', 'Home Theater'],
        agent: {
            name: 'Arjun Kapoor',
            role: 'Senior Property Consultant',
            phone: '+91 63623 51909',
            email: 'arjun@vyoma.com',
            photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
            whatsapp: '916362351909'
        }
    },
    '2': {
        title: 'Garden Villa Estate',
        location: 'Juhu, Mumbai',
        price: 125000000,
        type: 'villa',
        status: 'available',
        beds: 6,
        baths: 7,
        area: 12000,
        description: 'A sprawling estate with lush gardens and contemporary architecture. This villa offers the perfect blend of indoor luxury and outdoor serenity.',
        images: [
            'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
            'https://images.unsplash.com/photo-1600566753086-00f18f6b0050?w=800'
        ],
        features: ['Private Garden', 'Home Theater', 'Wine Cellar', 'Staff Quarters', 'Swimming Pool', 'Tennis Court'],
        agent: {
            name: 'Priya Sharma',
            role: 'Real Estate Advisor',
            phone: '+91 63623 51909',
            email: 'priya@vyoma.com',
            photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
            whatsapp: '916362351909'
        }
    },
    '3': {
        title: 'Skyline Residences',
        location: 'Powai, Mumbai',
        price: 45000000,
        type: 'apartment',
        status: 'available',
        beds: 3,
        baths: 3,
        area: 2400,
        description: 'Modern living with panoramic city views in a premium tower. Designed for those who appreciate contemporary architecture and urban lifestyle.',
        images: [
            'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'
        ],
        features: ['City View', 'Modular Kitchen', 'Floor-to-Ceiling Windows', 'Gym Access', 'Parking'],
        agent: {
            name: 'Rahul Verma',
            role: 'Property Consultant',
            phone: '+91 63623 51909',
            email: 'rahul@vyoma.com',
            photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
            whatsapp: '916362351909'
        }
    }
};

// Format price
function formatPrice(price) {
    if (price >= 10000000) {
        return `₹${(price / 10000000).toFixed(1)} Cr`;
    }
    return `₹${(price / 100000).toFixed(0)} L`;
}

// Load property details
function loadPropertyDetail() {
    const urlParams = new URLSearchParams(window.location.search);
    const propertyId = urlParams.get('id') || '1';
    const property = properties[propertyId];

    if (!property) {
        alert('Property not found');
        window.location.href = 'properties.html';
        return;
    }

    // Update page content
    document.getElementById('breadcrumbTitle').textContent = property.title;
    document.getElementById('propertyTitle').textContent = property.title;
    document.getElementById('propertyLocation').textContent = property.location;
    document.getElementById('propertyPrice').textContent = formatPrice(property.price);
    document.getElementById('propertyBeds').textContent = `${property.beds} Beds`;
    document.getElementById('propertyBaths').textContent = `${property.baths} Baths`;
    document.getElementById('propertyArea').textContent = `${property.area.toLocaleString()} sq ft`;
    document.getElementById('propertyDescription').innerHTML = `<p>${property.description}</p>`;

    // Load gallery
    const gallery = document.getElementById('propertyGallery');
    if (property.images.length > 0) {
        gallery.innerHTML = property.images.map((img, index) => `
            <img src="${img}" alt="${property.title} - Image ${index + 1}" loading="${index === 0 ? 'eager' : 'lazy'}">
        `).join('');
    }

    // Load features
    const featuresContainer = document.getElementById('propertyFeatures');
    if (property.features) {
        featuresContainer.innerHTML = property.features.map(feature => `
            <div class="feature-item">
                <div class="feature-dot"></div>
                <span>${feature}</span>
            </div>
        `).join('');
    }

    // Update enquiry form with agent info
    const agent = property.agent;
    const enquiryForm = document.querySelector('.enquiry-form');
    if (enquiryForm && agent) {
        const agentInfo = `
            <div style="display: flex; align-items: center; gap: 16px; margin-top: 24px; padding-top: 24px; border-top: 1px solid rgba(107, 107, 107, 0.2);">
                <img src="${agent.photo}" alt="${agent.name}" style="width: 60px; height: 60px; border-radius: 50%; object-fit: cover; border: 2px solid var(--auric-gold);">
                <div>
                    <h4 style="color: var(--ivory); margin-bottom: 4px; font-size: 1.125rem;">${agent.name}</h4>
                    <p style="color: var(--auric-gold); font-size: 14px; margin-bottom: 8px;">${agent.role}</p>
                    <div style="display: flex; gap: 8px;">
                        <a href="tel:${agent.phone}" style="padding: 6px 12px; background: var(--auric-gold); color: var(--obsidian); text-decoration: none; font-size: 12px; border-radius: 4px;">Call</a>
                        <a href="https://wa.me/${agent.whatsapp}" target="_blank" rel="noopener noreferrer" style="padding: 6px 12px; background: #25d366; color: white; text-decoration: none; font-size: 12px; border-radius: 4px;">WhatsApp</a>
                    </div>
                </div>
            </div>
        `;
        enquiryForm.insertAdjacentHTML('beforeend', agentInfo);
    }

    // Update page title
    document.title = `${property.title} | VYOMA - Spaces Beyond Limits`;
}

// Handle enquiry form submission
function handleEnquirySubmit(event) {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);

    // Here you would typically send this to your backend
    alert('Thank you for your enquiry! Our agent will contact you shortly.');

    form.reset();
}

// Make function globally accessible
window.handleEnquirySubmit = handleEnquirySubmit;

// Initialize
document.addEventListener('DOMContentLoaded', loadPropertyDetail);
