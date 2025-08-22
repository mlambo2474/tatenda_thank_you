# Beautiful Message Presentation for Tsitsi

A stunning, interactive web presentation featuring a background image carousel with text overlay, animations, and background music.

## Features

### 🖼️ Background Image Carousel
- **10 Random Images**: Automatically selects 10 random images from your images folder
- **Smooth Transitions**: Beautiful fade transitions between images every 4 seconds
- **Full Coverage**: Images cover the entire background with proper scaling

### 📝 Text Presentation
- **Progressive Display**: Text appears in 10 parts, each shown for 8 seconds
- **Beautiful Animations**: Smooth transitions with fade, slide, and bounce effects
- **Final Summary**: After all parts, shows complete text with one selected background image

### 🎵 Background Music
- **Continuous Play**: Music plays throughout the presentation
- **Volume Control**: Adjustable volume slider
- **Play/Pause**: Click the music button to control playback

### 🎨 Visual Design
- **Elegant Overlay**: Semi-transparent overlay ensures text readability
- **Beautiful Typography**: Uses Dancing Script and Playfair Display fonts
- **Responsive Design**: Works perfectly on all device sizes
- **Smooth Animations**: Professional-grade animations and transitions

## How to Use

### 1. Setup
1. Place all your images in the `images/` folder
2. Open `index.html` in a modern web browser
3. The presentation will start automatically

### 2. Controls
- **Music Button**: Click to play/pause background music
- **Volume Slider**: Adjust music volume
- **Keyboard Shortcuts**:
  - `Spacebar`: Play/pause music
  - `Left Arrow`: Previous text part
  - `Right Arrow`: Next text part
- **Mobile Touch Controls**:
  - **Touch & Hold**: Pause text presentation (hold for 0.5 seconds)
  - **Release**: Resume presentation automatically

### 3. Presentation Flow
1. **Loading**: Beautiful entrance animation
2. **Image Carousel**: Background images change every 4 seconds
3. **Text Parts**: Each text section displays for 8 seconds
4. **Final Display**: Complete text with selected background image
5. **Music**: Continues playing throughout

## File Structure

```
tatenda2/
├── index.html          # Main presentation page
├── styles.css          # Beautiful styling and animations
├── script.js           # Interactive functionality
├── images/             # Your background images
├── tatenda.text.txt    # Source text content
└── README.md           # This file
```

## Customization

### Changing Text Content
Edit the text parts in `index.html` within the `<div class="text-part">` sections.

### Adjusting Timing
Modify these values in `script.js`:
- **Image Change**: `4000` ms (4 seconds) in `startImageCarousel()`
- **Text Display**: `8000` ms (8 seconds) in `startTextPresentation()`

### Adding More Images
Simply add more images to the `images/` folder and update the `imageFiles` array in `script.js`.

### Changing Music
Replace the audio source in `index.html`:
```html
<audio id="backgroundMusic" loop>
    <source src="your-music-file.mp3" type="audio/mpeg">
</audio>
```

## Browser Compatibility

- ✅ Chrome (recommended)
- ✅ Firefox
- ✅ Safari
- ✅ Edge
- ⚠️ Internet Explorer (not supported)

## Technical Features

- **Responsive Design**: Adapts to all screen sizes
- **Modern CSS**: Uses CSS Grid, Flexbox, and advanced animations
- **ES6 JavaScript**: Modern JavaScript with classes and modules
- **Performance Optimized**: Smooth animations with hardware acceleration
- **Accessibility**: Keyboard navigation and screen reader friendly

## Troubleshooting

### Music Not Playing
- Modern browsers block autoplay
- Click the play button to start music
- Ensure your audio file is accessible

### Images Not Loading
- Check that images are in the `images/` folder
- Verify image file names match the array in `script.js`
- Ensure images are valid JPG/PNG files

### Animations Not Smooth
- Use a modern browser (Chrome recommended)
- Close other resource-intensive applications
- Check if hardware acceleration is enabled

## Credits

- **Fonts**: Google Fonts (Dancing Script, Playfair Display)
- **Icons**: Emoji characters for visual appeal
- **Design**: Custom CSS animations and effects

---

Enjoy your beautiful presentation! 🎉✨
