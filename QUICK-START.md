# Quick Start Guide

## Getting Started in 5 Minutes

### 1. Open the Profile Card
Simply open `index.html` in your web browser. No build process or server required!

```
File → Open File → index.html
```

### 2. View the Test Suite
Open `test-suite.html` to verify all requirements are met.

```
Click "Run All Tests" to verify:
- All 8 required elements exist
- Semantic HTML structure is correct
- Time updates properly
- Accessibility meets WCAG AA
- Keyboard navigation works
- Responsive at all breakpoints
```

### 3. Understanding the Files

| File | Purpose |
|------|---------|
| `index.html` | Main profile card component |
| `styles.css` | Responsive styling & accessibility |
| `script.js` | Dynamic time updates & keyboard nav |
| `test-suite.html` | Automated test verification |
| `README.md` | Detailed documentation |
| `ACCESSIBILITY.md` | WCAG AA implementation details |
| `QUICK-START.md` | This file |

## Customizing the Profile Card

### Change the Profile Information

Open `index.html` and modify these sections:

**1. Change the Name:**
```html
<!-- Find this line (around line 40) -->
<h2 class="profile-card__name" data-testid="test-user-name">
    Alex Johnson  <!-- Change this name -->
</h2>
```

**2. Change the Biography:**
```html
<!-- Find this line (around line 55) -->
<p class="profile-card__bio" data-testid="test-user-bio">
    Full-stack developer passionate about creating elegant, accessible web experiences...
    <!-- Replace with your bio -->
</p>
```

**3. Change the Avatar Image:**
```html
<!-- Find this line (around line 30) -->
<img 
    src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=400&fit=crop"  <!-- Change this URL -->
    alt="Profile photo of the user"
    ...
/>
```

**4. Update Social Links:**
```html
<!-- Find the social links section (around line 60) -->
<li class="profile-card__social-item">
    <a 
        href="https://twitter.com"  <!-- Change this URL -->
        data-testid="test-user-social-twitter"
    >
        Twitter
    </a>
</li>

<!-- To add or remove links, duplicate/delete <li> blocks -->
<!-- Update data-testid, href, and link text -->
```

**5. Update Hobbies:**
```html
<!-- Find around line 105 -->
<ul class="profile-card__hobbies" data-testid="test-user-hobbies">
    <li class="profile-card__hobby-item">Photography</li>
    <li class="profile-card__hobby-item">Hiking</li>
    <!-- Add or remove <li> items -->
</ul>
```

**6. Update Dislikes:**
```html
<!-- Find around line 120 -->
<ul class="profile-card__dislikes" data-testid="test-user-dislikes">
    <li class="profile-card__dislike-item">Slow internet</li>
    <li class="profile-card__dislike-item">Cluttered code</li>
    <!-- Add or remove <li> items -->
</ul>
```

## Customizing Styling

### Change Color Scheme

Open `styles.css` and modify the CSS custom properties:

```css
:root {
    --color-primary: #6366f1;      /* Primary color (blue) */
    --color-primary-dark: #4f46e5; /* Darker blue for hover */
    --color-text: #1f2937;         /* Main text color (dark gray) */
    --color-text-secondary: #6b7280; /* Secondary text (lighter gray) */
    --color-bg: #f9fafb;           /* Background color */
    --color-border: #e5e7eb;       /* Border color */
    --color-white: #ffffff;        /* White */
}
```

### Change Spacing

```css
:root {
    --spacing-xs: 0.5rem;   /* Extra small */
    --spacing-sm: 1rem;     /* Small */
    --spacing-md: 1.5rem;   /* Medium */
    --spacing-lg: 2rem;     /* Large */
    --spacing-xl: 3rem;     /* Extra large */
}
```

### Change Border Radius (Roundness)

```css
:root {
    --border-radius: 0.5rem;  /* 8px round corners - change this value */
}
```

### Change Shadow Effect

```css
:root {
    --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);        /* Subtle */
    --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);      /* Medium */
    --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);    /* Large */
}
```

## Testing Your Changes

### 1. Manual Testing
- Open `index.html` in a browser
- Verify the profile information displays correctly
- Test on mobile (use browser DevTools → Device Emulation)

### 2. Automated Testing
- Open `test-suite.html`
- Click "Run All Tests"
- Verify all tests pass (green checkmarks)

### 3. Keyboard Navigation
- Press Tab to move through elements
- All links should be focusable (blue outline appears)
- Press Enter to activate links

### 4. Screen Reader Testing
- Use Windows: Narrator (Win + Enter)
- Use Mac: VoiceOver (Cmd + F5)
- Use Linux: GNOME Screen Reader
- Verify all content is readable

## Common Tasks

### Add a New Social Link

1. Find the social links section in `index.html`
2. Copy an existing `<li>` block:
```html
<li class="profile-card__social-item">
    <a 
        href="https://example.com"
        target="_blank" 
        rel="noopener noreferrer"
        class="profile-card__social-link"
        data-testid="test-user-social-example"
        aria-label="Visit our Example profile (opens in new window)"
    >
        Example
    </a>
</li>
```
3. Update:
   - `href` to your URL
   - `data-testid` to unique name (e.g., `test-user-social-facebook`)
   - Link text ("Example" → "Facebook")
   - `aria-label`

### Change Avatar Image

1. Get an image URL (e.g., from Unsplash, your server, etc.)
2. In `index.html`, find the `<img>` tag with `data-testid="test-user-avatar"`
3. Replace the `src` value:
```html
<img 
    src="YOUR_IMAGE_URL_HERE"
    alt="Profile photo of the user"
    ...
/>
```

### Adjust Mobile/Tablet Breakpoints

In `styles.css`, find media queries and adjust breakpoints:
```css
/* Tablet and larger screens - default is 600px */
@media (min-width: 600px) {
    /* Change 600px to your preferred breakpoint */
}

/* Desktop screens - default is 1024px */
@media (min-width: 1024px) {
    /* Change 1024px to your preferred breakpoint */
}
```

### Change Time Update Interval

In `script.js`, find the time update interval and change milliseconds:
```javascript
// Change 1000 to your preferred interval (in milliseconds)
// 500 = update every 0.5 seconds
// 1000 = update every 1 second (default)
// 5000 = update every 5 seconds
this.updateInterval = setInterval(() => this.updateTime(), 1000);
```

## Verification Checklist

Before deploying, verify:

- ✅ Name displays correctly
- ✅ Bio shows your text
- ✅ Avatar image loads
- ✅ Social links work (open correct pages)
- ✅ Hobbies list is complete
- ✅ Dislikes list is complete
- ✅ Time shows current milliseconds and updates
- ✅ Tab key works to navigate
- ✅ Enter key activates links
- ✅ Looks good on mobile (try in DevTools)
- ✅ Looks good on tablet
- ✅ Looks good on desktop
- ✅ All tests pass in `test-suite.html`

## Accessibility Tips

- Always include meaningful alt text for images
- Use descriptive anchor text (not "click here")
- Ensure sufficient color contrast
- Make all interactive elements keyboard accessible
- Use semantic HTML (`<button>`, `<a>`, `<nav>`, etc.)
- Test with screen readers (Narrator, VoiceOver, NVDA)

## Browser Support

✅ Works in all modern browsers:
- Chrome/Edge 88+
- Firefox 87+
- Safari 14+
- Mobile browsers

## Deployment

### Option 1: GitHub Pages
1. Upload files to GitHub
2. Enable GitHub Pages in repo settings
3. Your card will be live at `username.github.io/repo-name`

### Option 2: Web Server
1. Copy all files to your web server
2. Access via `yoursite.com/profile-card`

### Option 3: Local Server
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Node.js
npx http-server
```

Then open: `http://localhost:8000`

## Troubleshooting

### Time doesn't update
- Check browser console (F12) for JavaScript errors
- Verify `script.js` is loaded
- Try refreshing the page

### Styling looks wrong
- Clear browser cache (Ctrl+Shift+Delete or Cmd+Shift+Delete)
- Verify `styles.css` is loaded in browser DevTools
- Check for CSS syntax errors

### Elements not found in tests
- Verify all `data-testid` values match exactly (case-sensitive)
- Check that elements exist in `index.html`
- Refresh page before running tests

### Links don't open
- Check that `href` values are valid URLs
- Ensure `target="_blank"` and `rel="noopener noreferrer"` are present
- Test in browser console: `document.querySelector('a').href`

### Accessibility test fails
- Run browser DevTools Accessibility checks
- Test with screen reader
- Verify alt text on images
- Check color contrast with WAVE tool

## Resources

- **WCAG 2.1 Guidelines:** https://www.w3.org/WAI/WCAG21/quickref/
- **MDN Web Docs:** https://developer.mozilla.org
- **Accessibility Testing Tools:**
  - WAVE: https://wave.webaim.org
  - Axe DevTools: https://www.deque.com/axe/devtools/
  - Lighthouse: Built-in to Chrome DevTools
- **Color Contrast Checker:** https://webaim.org/resources/contrastchecker/

## Getting Help

### Check Documentation
- `README.md` — Full documentation
- `ACCESSIBILITY.md` — Detailed accessibility info
- This file — Quick reference

### Run Tests
- Open `test-suite.html` to verify all requirements
- Browser console has utility functions: `verifyProfileCardElements()`, `verifySemanticStructure()`

### Browser DevTools
- F12 or right-click → Inspect
- Check Console for JavaScript errors
- Check Network tab if images don't load
- Use Accessibility panel to verify semantics

---

**Happy customizing!** If you have questions, refer to the full documentation in `README.md` and `ACCESSIBILITY.md`.
