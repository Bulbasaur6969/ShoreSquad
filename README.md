# 🏖️ ShoreSquad

**Rally your crew, track weather, and hit the next beach cleanup with our dope map app!**

---

## 📋 Project Overview

ShoreSquad is a web application that mobilizes young people to clean beaches by combining:

-   **Interactive mapping** for discovering and organizing cleanups
-   **Real-time weather tracking** for safe planning
-   **Social crew management** to rally friends and eco-warriors
-   **Impact tracking** to celebrate environmental wins together

### Why It Matters

ShoreSquad creates value by making eco-action **fun, connected, and accessible** to young audiences. We remove barriers to participation by providing the tools needed to organize, plan, and execute beach cleanups as a community.

---

## 🎨 Brand Design System

### Color Palette

Our color scheme reflects the beach environment and appeals to our target audience of young, socially-conscious individuals:

| Color          | Hex       | Role      | Psychology                        |
| -------------- | --------- | --------- | --------------------------------- |
| **Ocean Teal** | `#00A878` | Primary   | Trust, nature, growth, eco-action |
| **Coral Reef** | `#FF6B5B` | Secondary | Energy, youth, passion, urgency   |
| **Sand Gold**  | `#FFD700` | Accent    | Optimism, warmth, celebration     |
| **Deep Navy**  | `#0D1B2A` | Dark BG   | Professional, grounded, stability |
| **Seafoam**    | `#E3F2F1` | Light BG  | Fresh, clean, inviting            |

**Rationale:**

-   Teal evokes ocean/eco-consciousness while conveying trust and action
-   Coral adds youthful energy and emotional engagement
-   Gold highlights achievements and creates festive moments
-   Navy grounds the experience in professionalism
-   Seafoam maintains a clean, modern feel

---

## 🚀 JavaScript Features & Performance Recommendations

### Implemented Features

1. **Mobile Menu Toggle** - Responsive navigation with accessibility
2. **Crew Management System** - Add/remove crew members with persistent localStorage
3. **Form Validation** - Enhanced accessibility error handling
4. **Smooth Scrolling** - Button-driven navigation between sections
5. **Lazy Loading** - Image loading optimization (ready for implementation)
6. **Performance Monitoring** - Long task detection and warnings
7. **API Service Stubs** - Weather and Map service patterns for integration
8. **Keyboard Navigation** - Escape key to close menu, full keyboard support
9. **Theme Detection** - Respects user's dark/light mode preference
10. **Analytics Tracking** - Event tracking infrastructure (ready for GA/Mixpanel)
11. **PWA Ready** - Service worker registration pattern for offline support

### Performance Best Practices Applied

-   **Debouncing & Throttling** - Utility functions for high-frequency events
-   **IntersectionObserver API** - For lazy loading and efficient monitoring
-   **LocalStorage** - Client-side persistence without server overhead
-   **CSS-in-JS Patterns** - Modular, scoped styling
-   **Event Delegation** - Single listener for multiple elements
-   **Async/Await Ready** - Modern promise handling for API calls
-   **Bundle Optimization** - Modular class-based architecture

### Recommended Integrations

```javascript
// Weather API (OpenWeatherMap)
const apiKey = "YOUR_API_KEY";
const response = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}`
);

// Maps (Leaflet or Mapbox)
import L from "leaflet";
const map = L.map("mapElement").setView([51.505, -0.09], 13);

// Analytics (Google Analytics)
gtag("event", "event_name", { event_parameter: value });
```

---

## 🎯 UX Design Principles

### 1. **Accessibility First**

-   ✅ WCAG 2.1 AA compliant semantic HTML
-   ✅ ARIA labels and roles for screen readers
-   ✅ Keyboard navigation throughout
-   ✅ Focus indicators visible at all times
-   ✅ Color contrast ratios meet standards
-   ✅ Reduced motion support for animations

### 2. **Mobile-First Design**

-   ✅ Responsive grid layouts that adapt from 480px → 1200px
-   ✅ Touch-friendly button sizes (min 44x44px)
-   ✅ Fast load times (CSS-only animations)
-   ✅ Optimized for 4G connections
-   ✅ Hamburger menu for small screens

### 3. **Progressive Enhancement**

-   ✅ Works without JavaScript (core content loads)
-   ✅ Enhancements layer on top for interactivity
-   ✅ Service worker ready for offline support
-   ✅ Fallbacks for unsupported APIs

### 4. **User Feedback & Affordance**

-   ✅ Hover states on interactive elements
-   ✅ Loading states and success notifications
-   ✅ Clear call-to-action buttons
-   ✅ Form validation with helpful error messages
-   ✅ Smooth transitions and animations

### 5. **Information Architecture**

-   Clear hierarchy: Hero → Features → Tools → Community
-   Scannable sections with icons and cards
-   Easy navigation with sticky header
-   Logical form flows with validation

### 6. **Consistency & Branding**

-   Consistent spacing system (8px grid)
-   Unified button styles and interactions
-   Coherent color usage across sections
-   Professional typography scale

### 7. **Performance = UX**

-   Minimal CSS (~900 lines, no build required)
-   Zero external dependencies for core features
-   Fast time-to-interactive
-   Smooth 60fps animations
-   Instant local persistence

---

## 📁 Project Structure

```
ShoreSquad/
├── index.html              # Main HTML5 boilerplate
├── css/
│   └── styles.css         # Complete styling system
├── js/
│   ├── app.js             # Main application logic
│   └── service-worker.js  # (Optional) PWA support
├── images/                # Asset directory
├── .gitignore             # Git ignore patterns
├── .vscode/
│   └── settings.json      # Live Server configuration
└── README.md              # This file
```

---

## 🛠️ Development Setup

### Prerequisites

-   Modern web browser (Chrome, Firefox, Safari, Edge)
-   Code editor (VS Code recommended)
-   Live Server extension (optional but recommended)

### Quick Start

1. **Clone or download the project**

    ```bash
    git clone https://github.com/yourusername/ShoreSquad.git
    cd ShoreSquad
    ```

2. **Open with Live Server**

    - Right-click `index.html` → "Open with Live Server"
    - OR use the terminal: `python -m http.server 5500`

3. **Start developing**
    - Edit files and see changes instantly
    - Open DevTools (F12) to monitor performance

### Git Setup (First Time)

```bash
cd ShoreSquad
git init
git add .
git commit -m "Initial ShoreSquad project setup"
git remote add origin https://github.com/yourusername/ShoreSquad.git
git push -u origin main
```

---

## 🎮 Features Guide

### Crew Management

-   Add crew members with name and email
-   Data persists in browser's localStorage
-   Remove members from your squad
-   See who's joining your cleanup mission

### Interactive Navigation

-   Smooth scroll between sections
-   Mobile-responsive hamburger menu
-   Skip links for accessibility
-   Sticky header for easy navigation

### Responsive Design

-   Optimized for mobile (480px+)
-   Tablet layouts (768px+)
-   Desktop experience (1200px+)
-   Print-friendly styles

---

## 🚀 Deployment

### Deploy to Netlify (Recommended for beginners)

1. Push code to GitHub
2. Connect GitHub repo to Netlify
3. Set build command to: `echo "No build needed"`
4. Set publish directory to: `/`
5. Deploy automatically on push

### Deploy to GitHub Pages

```bash
# Push main branch to GitHub
git push origin main

# Enable GitHub Pages in repository settings
# Select main branch as source
```

### Deploy to Vercel

1. Import project from GitHub
2. No configuration needed
3. Click deploy

---

## 📱 API Integration Checklist

-   [ ] **Weather API**: OpenWeatherMap (free tier available)
-   [ ] **Maps API**: Leaflet (free) or Mapbox (freemium)
-   [ ] **Analytics**: Google Analytics 4 or Mixpanel
-   [ ] **Database**: Firebase Realtime DB or Supabase (for crew data)
-   [ ] **Authentication**: Firebase Auth or Auth0

---

## 🧪 Testing & Quality Assurance

### Browser Testing

-   [ ] Chrome/Edge (Chromium)
-   [ ] Firefox
-   [ ] Safari
-   [ ] Mobile browsers (iOS Safari, Chrome Mobile)

### Accessibility Testing

-   [ ] Screen reader compatibility (NVDA, JAWS, VoiceOver)
-   [ ] Keyboard navigation (Tab, Shift+Tab, Enter, Escape)
-   [ ] Color contrast verification
-   [ ] Mobile accessibility

### Performance Testing

-   [ ] Lighthouse audit (aim for 90+)
-   [ ] Page load time < 3s on 4G
-   [ ] Smooth animations (60fps)
-   [ ] Mobile Core Web Vitals

---

## 🔐 Security Considerations

-   ✅ No hardcoded API keys (use environment variables)
-   ✅ Input sanitization in crew form
-   ✅ XSS prevention with `textContent` over `innerHTML`
-   ✅ HTTPS required for production
-   ✅ CSP headers recommended

---

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/awesome-feature`
3. Commit changes: `git commit -m "Add awesome feature"`
4. Push to branch: `git push origin feature/awesome-feature`
5. Submit a Pull Request

---

## 📚 Resources

-   [MDN Web Docs](https://developer.mozilla.org/)
-   [Web Accessibility Guidelines](https://www.w3.org/WAI/WCAG21/quickref/)
-   [Leaflet Documentation](https://leafletjs.com/)
-   [OpenWeatherMap API](https://openweathermap.org/api)
-   [Firebase Documentation](https://firebase.google.com/docs)

---

## 📄 License

MIT License - Feel free to use this project for personal and commercial purposes.

---

## 🙌 Team & Credits

**ShoreSquad** - Making ocean cleanup fun, connected, and accessible.

Built with ❤️ and a passion for clean beaches.

---

## 📞 Contact & Social

-   📧 Email: hello@shorequad.app
-   🐦 Twitter: [@ShoreSquadApp](https://twitter.com)
-   📸 Instagram: [@ShoreSquadApp](https://instagram.com)
-   💬 Discord: [Join our community](#)

---

**Let's make a difference together! 🌊🏖️**
