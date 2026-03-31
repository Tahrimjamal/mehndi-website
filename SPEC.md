# Mehndi Artist Website - Technical Specification

## 1. Concept & Vision

A luxurious, elegant mehndi artist portfolio website that combines traditional artistry with modern web technology. The site feels like stepping into an Indian bridal salon - warm, inviting, and steeped in cultural richness. The AI chatbot serves as a virtual assistant, guiding customers through services while embodying the warmth of personal interaction.

## 2. Design Language

### Aesthetic Direction
Inspired by traditional mehndi patterns - flowing, organic curves with geometric precision. Rich burgundy and gold accents against cream/ivory backgrounds evoke the warmth of henna paste on skin.

### Color Palette
- **Primary:** `#8B2252` (Deep Burgundy/Maroon - like dried mehndi)
- **Secondary:** `#D4AF37` (Rich Gold - like metallic henna accents)
- **Accent:** `#FF6B35` (Warm Orange - like fresh henna)
- **Background:** `#FFF8F0` (Warm Cream/Ivory)
- **Text Primary:** `#2C1810` (Deep Brown)
- **Text Secondary:** `#6B4423` (Warm Brown)
- **Surface:** `#FFFFFF` (White cards)

### Typography
- **Headings:** 'Playfair Display', serif - elegant, traditional feel
- **Body:** 'Poppins', sans-serif - modern, readable
- **Decorative:** 'Great Vibes', cursive - for special accents

### Spatial System
- Base unit: 8px
- Section padding: 80px vertical
- Card padding: 24px
- Gap between elements: 16px-32px

### Motion Philosophy
- Subtle fade-in animations on scroll (400ms ease-out)
- Hover lifts on cards (transform: translateY(-8px))
- Smooth chat widget slide-in
- Star ratings pulse gently on hover

## 3. Layout & Structure

### Page Sections (Single Page Application)
1. **Navigation Bar** - Fixed, transparent → solid on scroll
2. **Hero Section** - Full viewport with artist name, tagline, CTA
3. **About Section** - Artist bio with elegant frame
4. **Services Section** - Card grid showing mehndi services
5. **Gallery Section** - Masonry grid of mehndi designs
6. **Reviews Section** - Customer testimonials with star ratings
7. **Contact Section** - Contact form and info
8. **Footer** - Social links, quick links, copyright

### Responsive Strategy
- Desktop: Full layouts, 3-4 column grids
- Tablet (768px): 2 column grids, adjusted spacing
- Mobile (480px): Single column, hamburger menu, touch-optimized

## 4. Features & Interactions

### AI Chatbot
- Floating chat widget in bottom-right corner
- Pre-built responses for common questions about:
  - Services and pricing
  - Booking appointments
  - Mehndi care tips
  - Design styles
  - Availability
- Typing indicator animation
- Message timestamps
- Quick reply buttons

### Gallery
- Lightbox modal for full-size image viewing
- Category filters (Arabic, Indian, Pakistani, Bridal)
- Smooth image loading with placeholder

### Reviews
- Star rating display (1-5 stars)
- Customer name and review text
- Date of review
- Animated star fill on hover

### Contact Form
- Fields: Name, Email, Phone, Service Type, Message
- Validation with helpful error messages
- Success confirmation animation

## 5. Component Inventory

### Navigation
- Logo/Brand name (left)
- Nav links: Home, About, Services, Gallery, Reviews, Contact
- Mobile: Hamburger menu with slide-out drawer
- States: default, scrolled (solid bg), mobile-open

### Hero Section
- Large background image with overlay
- Artist name in decorative font
- Tagline
- CTA button with hover glow effect

### Service Cards
- Icon/image
- Service name
- Description
- Price range
- Book Now button
- Hover: lift shadow, border glow

### Gallery Items
- Image with aspect ratio maintained
- Overlay on hover with category tag
- Click opens lightbox

### Review Cards
- 5-star rating display
- Customer name
- Review text (truncated with "Read more")
- Date

### Chat Widget
- Floating button (closed state)
- Expanded chat window (open state)
- Message bubbles (user right, bot left)
- Quick reply chips
- Input field with send button

### Contact Form
- Floating labels
- Input fields with focus animations
- Submit button with loading state
- Success/error messages

## 6. Technical Approach

### Frontend
- HTML5 semantic structure
- CSS3 with custom properties for theming
- Vanilla JavaScript ES6+
- No external framework dependencies

### Backend (Python Flask)
- Flask server for chatbot API
- Simple rule-based AI chatbot using keyword matching
- CORS enabled for local development

### Image Assets
- All mehndi design images from provided folder
- Optimized for web display

### API Endpoints
- `POST /api/chat` - Send message, receive AI response
