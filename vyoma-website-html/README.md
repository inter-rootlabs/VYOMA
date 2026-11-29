# VYOMA Website - HTML/CSS/JS Version

A complete luxury real estate website built with plain HTML, CSS, and JavaScript. No build tools required - just open `index.html` in your browser!

## 🚀 Quick Start

### Option 1: Direct Open
Simply double-click `index.html` to open in your browser.

### Option 2: VS Code Live Server
1. Open the project folder in VS Code
2. Install "Live Server" extension
3. Right-click `index.html` → "Open with Live Server"

### Option 3: Python HTTP Server
```bash
# Python 3
python -m http.server 8000

# Then open http://localhost:8000
```

## 📁 File Structure

```
vyoma-website-html/
├── index.html              # Homepage
├── properties.html         # Properties listing
├── property-detail.html    # Property detail page
├── projects.html           # Projects showcase
├── about.html              # About page
├── studio.html             # VYOMA Studio/Blog
├── contact.html            # Contact page
├── css/
│   └── main.css           # All styles (900+ lines)
├── js/
│   ├── main.js            # Core functionality
│   ├── properties.js      # Properties page logic
│   └── property-detail.js # Property detail logic
```

## ✨ Features

### Design
- **Dark Premium Theme**: Obsidian black with Auric Gold accents
- **Elegant Typography**: Cormorant Garamond + Inter fonts
- **Custom Cursor**: Gold ring cursor on desktop
- **Smooth Animations**: Fade-in effects on scroll
- **Responsive Design**: Mobile-first, 320px to 4K

### Pages
1. **Home** - Hero, search bar, stats, featured properties, developments, why VYOMA, CTA
2. **Properties** - Filterable grid with search, type/status filters
3. **Property Detail** - Gallery, specs, features, enquiry form, agent info
4. **Projects** - Signature developments with configurations
5. **About** - Story, timeline, values
6. **Studio** - Video gallery and articles
7. **Contact** - Form, contact info, WhatsApp, map

### Interactive Features
- Sticky navbar with scroll effect
- Mobile hamburger menu
- Property search and filtering
- Favorite button toggle
- Smooth scrolling
- Newsletter signup
- Contact forms with validation
- Floating WhatsApp and Call buttons
- Lazy loading images

## 🎨 Customization

### Colors
Edit CSS variables in `css/main.css`:
```css
:root {
    --auric-gold: #D4AF37;
    --obsidian: #0A0A0A;
    --ivory: #F7F7F5;
    --stone: #6B6B6B;
}
```

### Content
- **Properties**: Edit the `properties` array in `js/properties.js`
- **Projects**: Update HTML in `projects.html`
- **Contact Info**: Update phone/email in all HTML files
- **Images**: Replace Unsplash URLs with your own images

### Add New Properties
In `js/properties.js`, add to the `properties` array:
```javascript
{
    id: '4',
    title: 'New Property Name',
    location: 'Location, City',
    price: 50000000,
    type: 'apartment',
    status: 'available',
    // ... other fields
}
```

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 🔧 No Dependencies!

This is pure HTML, CSS, and JavaScript:
- No npm install needed
- No build process
- No frameworks
- Just open and use!

## 📝 Notes

- Images are from Unsplash (placeholder)
- Forms don't have backend integration yet
- Google Maps iframe is a placeholder
- All contact numbers are example numbers

## 🚀 Next Steps

1. Replace placeholder images with real photos
2. Update contact information
3. Connect forms to backend (EmailJS, Formspree, etc.)
4. Add Google Analytics
5. Deploy to Netlify, Vercel, or any static host

## 📞 Support

For questions or customization help, refer to the code comments or modify as needed.

---

**Built with ❤️ for VYOMA - Spaces Beyond Limits**
