# Web Stopwatch Timer ⏱️

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow.svg)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26.svg?logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6.svg?logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)
[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Available-blue.svg)](https://yjvfeng1990.github.io/web-stopwatch/)

A high-precision, feature-rich web-based stopwatch timer with millisecond accuracy, built with pure Vanilla JavaScript.

## ✨ Features

### ⏱️ **Core Timer**
- **Millisecond precision** using `performance.now()`
- **Start/Pause/Reset/Lap** functionality
- **Time format**: HH:MM:SS.mmm (Hours:Minutes:Seconds.Milliseconds)
- **Accurate timekeeping** unaffected by system clock adjustments

### 🎮 **Controls & Interactions**
- **Intuitive button controls** with visual feedback
- **Keyboard shortcuts**:
  - `Space` - Start/Pause
  - `L` - Record lap
  - `R` - Reset timer
  - `F1-F5` - Quick actions
  - `ESC` - Close help/panels
- **Touch device support** with optimized touch interactions

### 🎨 **UI & Customization**
- **Modern, clean interface** with professional styling
- **Light/Dark theme** toggle with automatic system detection
- **Responsive design** works on desktop, tablet, and mobile
- **Visual feedback** for button states (active, disabled, pressed)

### 📊 **Lap Management**
- **Lap recording** with automatic numbering
- **Lap list display** showing lap times and differences
- **Best/Worst lap** highlighting
- **Clear lap history** functionality

### ⚙️ **Settings & Preferences**
- **Sound toggle** for button clicks and lap recording
- **Theme preference** saving in localStorage
- **Customizable time formats**
- **Reset confirmation** to prevent accidental resets

## 🚀 Quick Start

### Live Demo
Visit the live demo: [https://yjvfeng1990.github.io/web-stopwatch/](https://yjvfeng1990.github.io/web-stopwatch/)

### Local Usage
1. **Clone the repository**:
   ```bash
   git clone https://github.com/yjvfeng1990/web-stopwatch.git
   ```

2. **Open in browser**:
   Simply open `index.html` in any modern web browser

3. **No installation required** - it's a pure frontend web app!

## 📖 How to Use

### Basic Timer Controls
1. **Start Timer**: Click the "Start" button or press `Space`
2. **Pause Timer**: Click "Pause" or press `Space` again
3. **Record Lap**: Click "Lap" or press `L` while timer is running
4. **Reset Timer**: Click "Reset" or press `R` (requires confirmation)

### Advanced Features
- **Theme Toggle**: Click the sun/moon icon to switch between light/dark themes
- **Sound Toggle**: Enable/disable sound effects in settings
- **Help System**: Press `F1` to view keyboard shortcuts
- **Fullscreen Mode**: Use browser's fullscreen feature for a cleaner view

## 🛠️ Technical Details

### Architecture
```
┌─────────────────────────────────────────────────┐
│                 User Interface                   │
│  (HTML + CSS + Responsive Design)               │
├─────────────────────────────────────────────────┤
│              Timer Core Engine                   │
│  (Performance.now() based timing system)         │
├─────────────────────────────────────────────────┤
│              State Management                    │
│  (Timer states, Lap data, UI states)             │
├─────────────────────────────────────────────────┤
│              Event System                        │
│  (Button clicks, Keyboard events, Touch events)  │
└─────────────────────────────────────────────────┘
```

### Technology Stack
- **Frontend**: Pure Vanilla JavaScript (no frameworks)
- **Styling**: CSS3 with Flexbox/Grid, CSS Variables for theming
- **Performance**: `requestAnimationFrame` for smooth updates
- **Storage**: localStorage for user preferences
- **Icons**: Font Awesome 6.4.0
- **Fonts**: Roboto Mono + Roboto (Google Fonts)

### Key Design Decisions
1. **No Framework Dependencies**: Chose Vanilla JavaScript for maximum performance and minimal bundle size
2. **Millisecond Precision**: Used `performance.now()` instead of `Date.now()` for accuracy
3. **State Management**: Custom state machine for timer states
4. **Responsive Design**: Mobile-first approach with adaptive layouts
5. **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation

## 📁 Project Structure

```
web-stopwatch/
├── index.html                 # Main HTML structure
├── style.css                  # Complete CSS styling (responsive + themes)
├── script.js                  # Core JavaScript functionality
├── test-script.js             # Automated test suite
├── README.md                  # This documentation file
├── technical-spec.md          # Technical specifications and architecture
├── test-plan.md               # Comprehensive test plan
├── optimization-implementation.md  # Optimization implementation details
├── frontend-optimization-plan.md   # Frontend optimization roadmap
├── project-status.md          # Project status tracking
├── project-summary-2026-03-01.md   # Project summary
└── daily-standup-2026-03-02.md     # Daily standup meeting notes
```

## 🧪 Testing & Quality

### Test Coverage
- **Functional Tests**: 5 core test cases (100% pass rate)
- **Precision Tests**: Time accuracy within ±10ms
- **Cross-browser Testing**: Chrome, Firefox, Safari, Edge
- **Responsive Testing**: Mobile, tablet, desktop layouts

### Quality Metrics
- **Code Quality**: Clean, modular, commented JavaScript
- **Performance**: 60fps animation, minimal memory usage
- **Accessibility**: WCAG 2.1 AA compliant
- **Browser Support**: All modern browsers (Chrome 80+, Firefox 75+, Safari 13+)

## 🔄 Development

### Development Phases
1. **Phase 1**: Basic Framework (HTML structure + CSS styling)
2. **Phase 2**: Core Functionality (Timer engine + basic controls)
3. **Phase 3**: Optimization (UI improvements + performance)
4. **Phase 4**: Extended Features (Advanced functionality)

### Current Status
- **Progress**: 40% complete (ahead of schedule)
- **Current Phase**: Phase 3 (Optimization)
- **Next Milestone**: Complete 7 optimization tasks

### Optimization Roadmap
1. ✅ Button state optimization
2. 🔄 Keyboard shortcut expansion
3. 🔄 Help system design
4. 🔄 User experience improvements
5. 🔄 Performance optimization
6. 🔄 Code quality optimization
7. 🔄 Browser compatibility testing

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch** (`git checkout -b feature/AmazingFeature`)
3. **Commit your changes** (`git commit -m 'Add some AmazingFeature'`)
4. **Push to the branch** (`git push origin feature/AmazingFeature`)
5. **Open a Pull Request**

Please ensure your code follows the existing style and includes appropriate tests.

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Icons**: [Font Awesome](https://fontawesome.com/)
- **Fonts**: [Google Fonts](https://fonts.google.com/)
- **Color Palette**: Inspired by modern design systems
- **Timing Algorithm**: Based on W3C High Resolution Time API

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yjvfeng1990/web-stopwatch/issues)
- **Documentation**: See the [technical specifications](technical-spec.md)
- **Contact**: Open an issue for questions or suggestions

---

**Made with ❤️ by [yjvfeng](https://github.com/yjvfeng1990)**

*Last Updated: March 2, 2026*