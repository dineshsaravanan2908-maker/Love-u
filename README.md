# 💕 Romantic Proposal Website

A beautiful, interactive 15-page proposal website built with pure HTML, CSS, and JavaScript. No frameworks required!

## 📋 Features

✨ **15 Unique Pages:**
1. Landing Page (Hero Section)
2. First Meeting (Typing Animation)
3. First Conversation (Chat UI)
4. Memories (Gallery Grid)
5. What I Love About You (Animated List)
6. Funny Moments (Emoji Cards)
7. Our Journey (Timeline)
8. Things You Taught Me (Flip Cards)
9. My Feelings (Emotional Content)
10. Without You (Dark Theme)
11. You Changed My Life (Before/After)
12. Future Dreams (Dream Cards)
13. A Surprise (Interactive Surprise)
14. Countdown Timer (2-minute countdown)
15. The Proposal (YES/NO buttons with effects)

### 🎨 Design Features
- **Responsive Design**: Works perfectly on mobile, tablet, and desktop
- **Smooth Animations**: Page transitions, fade-ins, and interactive effects
- **Romantic Colors**: Pink, red, white, and pastel gradients
- **Floating Hearts**: Continuous background animation
- **Background Music**: Toggleable romantic instrumental music
- **Confetti Effect**: Celebrates the YES answer
- **Interactive Elements**: Flip cards, running away button, countdown timer

### ⚡ Special Effects
- **Typing Animation**: Text types out character by character
- **Chat Bubbles**: Animated message appearance
- **Flip Cards**: 3D card flip animation on hover
- **Moving Button**: "NO" button runs away playfully
- **Confetti Explosion**: Celebrates when user says YES
- **Countdown Timer**: Real-time countdown to proposal moment
- **Timeline Design**: Beautiful milestone timeline
- **Before/After Layout**: Visual comparison of life changes

## 🚀 How to Use

### 1. **Basic Setup**
   - Extract all files to a folder
   - Make sure you have:
     - `index.html`
     - `styles.css`
     - `script.js`

### 2. **Launch the Website**
   - Open `index.html` in your web browser (Chrome, Firefox, Safari, Edge)
   - The website will load and you can start navigating

### 3. **Navigation**
   - Click "Next" and "Back" buttons to navigate between pages
   - Use arrow keys (← →) for keyboard navigation
   - Swipe left/right on mobile devices to change pages
   - Music toggle button in top-left corner

## 🎵 Background Music

The website includes background music from soundhelix.com (free instrumental). You can:

- **Replace the music URL**: Edit the `<audio>` tag in `index.html`
  ```html
  <audio id="backgroundMusic" loop>
      <source src="YOUR_MUSIC_URL_HERE" type="audio/mpeg">
  </audio>
  ```

- **Use local files**: Replace the URL with a local path to your music file
  ```html
  <source src="./music/your-romantic-song.mp3" type="audio/mpeg">
  ```

## ✏️ Customization Guide

### **Change Colors**
Edit the CSS variables at the top of `styles.css`:

```css
:root {
    --primary-color: #ff69b4;      /* Main pink color */
    --secondary-color: #ff1493;    /* Dark pink */
    --light-pink: #ffe5e5;         /* Light background */
    /* ... more colors ... */
}
```

### **Personalize Content**

#### Page 1 - First Meeting
Edit the text in the `typeText()` function in `script.js`:
```javascript
const fullText = `Your custom story about how you met...`;
```

#### Page 2 - First Conversation
Edit chat messages in the HTML:
```html
<div class="message you">Your message here</div>
<div class="message me">Your response here</div>
```

#### Page 3 - Memories
Update memory captions:
```html
<p class="memory-caption">Your memory description</p>
```

#### Page 4 - What I Love About You
Edit the list items:
```html
<div class="love-item">
    <i class="fas fa-heart"></i>
    <p>Your custom reason here</p>
</div>
```

#### Page 5 - Funny Moments
Update funny moments:
```html
<div class="funny-card">
    <span class="funny-emoji">😂</span>
    <p>Your funny memory here</p>
</div>
```

#### Page 6 - Timeline
Edit timeline milestones:
```html
<div class="timeline-item">
    <div class="timeline-content">
        <h3>Your milestone title</h3>
        <p>Your description</p>
    </div>
</div>
```

#### Page 7 - Things You Taught Me
Edit lesson cards:
```html
<div class="card-back">
    <p>What they taught you</p>
</div>
```

#### Page 8 - My Feelings
Edit emotional paragraphs:
```html
<p class="fade-in-text">Your feelings here...</p>
```

#### Page 10 - Before/After
Update the lists:
```html
<div class="before-column">
    <ul class="change-list before">
        <li>Before item</li>
    </ul>
</div>
```

#### Page 11 - Future Dreams
Edit dream cards:
```html
<div class="dream-card">
    <div class="dream-icon">🏠</div>
    <h3>Dream title</h3>
    <p>Dream description</p>
</div>
```

#### Page 14 - Proposal Text
Edit the proposal message:
```html
<h1 class="proposal-title">Your custom proposal text</h1>
```

### **Add Images**
Replace the SVG placeholders with actual photos:

```html
<!-- Instead of this SVG -->
<svg viewBox="0 0 400 400">...</svg>

<!-- Use this -->
<img src="path/to/your/photo.jpg" alt="Description">
```

### **Change Fonts**
Edit the `@import` in `styles.css` or use Google Fonts:

```html
<link href="https://fonts.googleapis.com/css2?family=YOUR_FONT:wght@400;700&display=swap" rel="stylesheet">
```

Then update the CSS:
```css
body {
    font-family: 'YOUR_FONT', sans-serif;
}
```

## 🎯 Tips for Best Results

1. **Customize the content** - Make it personal with your own story
2. **Add real photos** - Replace placeholder SVGs with actual memories
3. **Adjust the countdown** - Edit the target date in `startCountdown()`
4. **Test on mobile** - Make sure it looks good on the device you'll use
5. **Practice navigation** - Know the order before presenting
6. **Use full screen** - Press F11 for browser full-screen mode
7. **Add background ambiance** - Maybe some flowers or candles nearby?

## 🔧 Technical Details

- **No Dependencies**: Pure vanilla HTML, CSS, and JavaScript
- **Font Awesome Icons**: Loaded from CDN
- **Google Fonts**: Playfair Display and Montserrat
- **Audio**: Web Audio API for sound effects
- **Canvas**: Used for confetti animation
- **Responsive**: Mobile-first design approach

## 🌐 Browser Support

- Chrome/Edge: ✅ Full support
- Firefox: ✅ Full support
- Safari: ✅ Full support
- Mobile browsers: ✅ Full support

## 📝 File Structure

```
proposal-website/
├── index.html       # Main HTML file (all 15 pages)
├── styles.css       # All styling and animations
├── script.js        # JavaScript functionality
└── README.md        # This file
```

## 💡 Advanced Customization

### Change Animation Speeds
Edit animation durations in `styles.css`:
```css
@keyframes fadeIn {
    /* Change 0.6s to your desired duration */
    animation: fadeIn 0.6s ease;
}
```

### Modify Colors Dynamically
Add this to `script.js` to change colors on a specific page:
```javascript
function navigateToPage(pageNum) {
    // ... existing code ...
    if (pageNum === 9) {
        document.body.style.background = 'your-color';
    }
}
```

### Custom Sound Effects
Replace the beep in `playSound()` function or add your own sounds using Web Audio API.

## 🎁 Personalization Checklist

- [ ] Replace all placeholder text with your story
- [ ] Update memory captions with real moments
- [ ] Add real photos
- [ ] Customize colors to match your theme
- [ ] Change background music
- [ ] Update all custom messages
- [ ] Test on mobile device
- [ ] Practice the full flow
- [ ] Set the mood with proper ambiance

## 📧 Support

If you need help customizing, refer to the inline comments in the code files.

## 🎉 Good Luck!

This website is ready to help you create an unforgettable proposal moment. Personalize it, practice it, and most importantly - enjoy the moment!

Remember: The most important part is the love behind it. ❤️

---

**Made with 💕 for the most special moment of your life.**
#   L o v e - u  
 #   L o v e - u  
 