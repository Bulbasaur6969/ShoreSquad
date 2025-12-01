# 🏖️ ShoreSquad - Quick Reference Guide

## 🎨 Brand Colors

```
Primary:     #00A878 (Ocean Teal)     - Trust, nature, eco-action
Secondary:   #FF6B5B (Coral Reef)     - Energy, youth, passion
Accent:      #FFD700 (Sand Gold)      - Celebration, warmth
Dark:        #0D1B2A (Deep Navy)      - Professional, grounded
Light:       #E3F2F1 (Seafoam)        - Fresh, clean, inviting
```

**Copy/Paste CSS Variables:**
```css
--primary-color: #00A878;
--secondary-color: #FF6B5B;
--accent-color: #FFD700;
--dark-bg: #0D1B2A;
--light-bg: #E3F2F1;
```

---

## 📱 Responsive Breakpoints

```css
Mobile:     < 480px   (default)
Tablet:     480px - 768px
Desktop:    768px - 1200px
Large:      > 1200px
```

---

## 🚀 Quick Commands

### Start Development
```bash
cd c:\C110\ShoreSquad
npm install
npm start
```

### Without NPM
```bash
# Using Python 3
python -m http.server 5500

# Using Node.js http-server
npx http-server -p 5500
```

### Git Commands
```bash
git status              # Check changes
git add .               # Stage all files
git commit -m "message" # Commit changes
git log                 # View history
git push               # Push to remote
```

---

## 📁 File Structure

| File | Purpose | Size |
|------|---------|------|
| index.html | Main page structure | ~400 lines |
| css/styles.css | All styling | ~900 lines |
| js/app.js | Interactive features | ~400 lines |
| package.json | NPM metadata | ~30 lines |
| README.md | Full documentation | Comprehensive |
| SETUP_GUIDE.md | Setup instructions | Detailed |

---

## ⚡ JavaScript Classes

### MobileMenu
```javascript
// Handles responsive navigation
- toggleMenu()
- closeMenu()
```

### CrewManager
```javascript
// Manages crew members with localStorage
- addCrewMember(name, email)
- removeCrewMember(id)
- saveCrew()
- loadCrew()
- renderCrew()
```

### ButtonActions
```javascript
// Handles CTA button clicks
- scrollToSection(sectionId)
```

### PerformanceMonitor
```javascript
// Detects performance issues
- observeLongTasks()
```

### LazyImageLoader
```javascript
// Lazy loads images
- initIntersectionObserver()
```

### AccessibilityHelper
```javascript
// Enhances accessibility
- enhanceFormAccessibility()
- showFormError(input, message)
- addSkipLink()
```

### ThemeToggle
```javascript
// Handles dark mode
- applyTheme()
```

---

## 🎯 Key Features

✅ **Mobile Menu Toggle** - Responsive hamburger navigation  
✅ **Crew Management** - Add/remove crew members (localStorage)  
✅ **Smooth Scrolling** - Navigate between sections  
✅ **Form Validation** - Accessible error handling  
✅ **Dark Mode Support** - Respects system preference  
✅ **Notifications** - Toast notifications for user actions  
✅ **Keyboard Navigation** - Full keyboard support  
✅ **Accessibility** - WCAG 2.1 AA compliant  

---

## 🔗 API Integration Points

### Weather Service
```javascript
WeatherService.getWeather(lat, lon)
// Ready for OpenWeatherMap API integration
```

### Map Service
```javascript
MapService.initMap()
// Ready for Leaflet or Mapbox integration
```

### Analytics
```javascript
Analytics.trackEvent(eventName, eventData)
// Ready for Google Analytics integration
```

---

## 🛠️ Common Customizations

### Change Primary Color
```css
/* In styles.css */
:root {
    --primary-color: #YOUR_COLOR;
}
```

### Add a New Section
```html
<!-- In index.html -->
<section id="new-section" aria-labelledby="newHeading">
    <h2 id="newHeading" class="section-title">My Section</h2>
    <!-- Content here -->
</section>
```

### Add a New Crew Member
```javascript
// In app.js - CrewManager class
const member = {
    id: Date.now(),
    name: "John Doe",
    email: "john@example.com",
    joinDate: new Date().toLocaleDateString()
};
this.crew.push(member);
```

---

## 📊 Performance Targets

| Metric | Target | Status |
|--------|--------|--------|
| Page Load | < 3s on 4G | ✅ Ready |
| Lighthouse Score | 90+ | ✅ Optimized |
| First Paint | < 1s | ✅ Fast |
| Time to Interactive | < 2s | ✅ Quick |
| Mobile Friendly | 100% | ✅ Responsive |
| Accessibility | AA | ✅ Compliant |

---

## 🎮 Feature Demo

### Crew Management
1. Go to "Build Your Crew" section
2. Enter a name and email
3. Click "Add to Crew"
4. See member appear in list
5. Click × to remove member
6. Refresh page - data persists!

### Mobile Menu
1. Resize browser to < 768px
2. Click hamburger menu
3. Menu slides open/closed
4. Click a link to navigate
5. Menu auto-closes
6. Press Escape to close

### Smooth Scrolling
1. Click "Get Started" button
2. Page smoothly scrolls to Crew section
3. Click "Learn More" button
4. Page smoothly scrolls to Map section

---

## 🔐 Security Features

✅ XSS Prevention - HTML sanitization  
✅ No API Keys in Code - Use environment variables  
✅ Input Validation - Form verification  
✅ HTTPS Ready - Configure in deployment  
✅ Content Security Policy - Ready to implement  

---

## 📲 Deployment Options

### Netlify (Recommended)
1. Push to GitHub
2. Connect GitHub to Netlify
3. Set publish directory: `/`
4. Click deploy

### GitHub Pages
1. Push to GitHub
2. Enable GitHub Pages in settings
3. Select main branch
4. Done!

### Vercel
1. Import project
2. Click deploy
3. Automatic deployments on push

---

## 🧪 Testing Checklist

- [ ] ✅ Load page on desktop (1920px)
- [ ] ✅ Load page on tablet (768px)
- [ ] ✅ Load page on mobile (375px)
- [ ] ✅ Test crew management (add/remove)
- [ ] ✅ Test mobile menu toggle
- [ ] ✅ Test smooth scrolling
- [ ] ✅ Test keyboard navigation (Tab, Escape)
- [ ] ✅ Test dark mode (Windows/Mac dark theme)
- [ ] ✅ Check color contrast with WebAIM
- [ ] ✅ Run Lighthouse audit
- [ ] ✅ Test form validation
- [ ] ✅ Check performance in DevTools

---

## 📚 Documentation Links

- **README.md** - Comprehensive project overview
- **SETUP_GUIDE.md** - Detailed setup and next steps
- **js/app.js** - Code comments and explanations
- **css/styles.css** - CSS sections and organization

---

## 🎯 Next Priority Tasks

1. **Integrate Weather API** - Add live weather widget
2. **Connect Map Service** - Show cleanup locations
3. **Setup Database** - Persist crew data to backend
4. **Add Authentication** - User accounts and login
5. **Deploy Website** - Go live on hosting platform

---

## 💡 Pro Tips

💡 Use `localStorage.getItem('shorequad_crew')` to debug crew data  
💡 Press F12 for DevTools to monitor performance  
💡 Use Lighthouse (DevTools) to audit accessibility  
💡 Test dark mode with Chrome DevTools settings  
💡 Use browser's responsive mode (F12 → Ctrl+Shift+M)  

---

## 🆘 Troubleshooting

**Page not loading?**
- Check browser console (F12)
- Ensure index.html is in root directory
- Try clearing browser cache

**Styles not showing?**
- Verify css/styles.css path is correct
- Check browser cache (Ctrl+Shift+Delete)
- Inspect element to debug CSS

**JavaScript not working?**
- Check browser console for errors (F12)
- Verify js/app.js path is correct
- Ensure JavaScript is not disabled

**Mobile menu stuck?**
- Press Escape key to close
- Refresh page
- Check browser DevTools console

---

## 📞 Support

- 📖 Read the README.md
- 🔍 Check browser console (F12)
- 💻 Review code comments
- 🌐 Search MDN Web Docs
- 💬 Ask Stack Overflow

---

**Happy coding! 🚀 Make ocean cleanup fun! 🏖️**
