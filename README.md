# Age Calculator - Vedic Astrology PWA

A comprehensive age calculator with **Indian Vedic Astrology** (Nakshatra, Rashi, Muhurta) that works as a Progressive Web App (PWA) - installable on Android like a native app!

## Features

### Core Calculations
- **Exact Age**: Years, months, days, hours, minutes, seconds
- **Total Breakdown**: Total days, weeks, months, hours, minutes, seconds lived
- **Time Precision**: Exact birth time for second-level accuracy

### Indian Vedic Astrology (Jyotish)
- **Rashi (Vedic Zodiac)**: 12 signs with Sanskrit names, elements, qualities
- **Nakshatra**: 27 lunar mansions calculated from **Moon's exact position** using Meeus astronomical algorithms
- **Muhurta**: Planetary hours based on birth time
- **Ayanamsha**: Lahiri Ayanamsha for sidereal conversion

### Additional Features
- Live counters updating every second
- Milestone tracking (days, weeks, months, years)
- Timezone, Unix timestamps, ISO formats
- Works offline after first visit (PWA)

## 🚀 Deploy to Android Phone (Free - GitHub Pages)

### Quick Deploy (Windows):
```cmd
cd C:\Users\saiki\Downloads\Development\age-calculator
deploy.bat
```

### Manual Steps:
1. **Create GitHub repo** named `age-calculator`
2. **Run these commands:**
```cmd
cd C:\Users\saiki\Downloads\Development\age-calculator
git init
git add .
git commit -m "Deploy Age Calculator PWA"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/age-calculator.git
git push -u origin main
```
3. **Enable GitHub Pages**: Settings → Pages → Source: "Deploy from branch" → main → Save
4. **Your app URL**: `https://YOUR_USERNAME.github.io/age-calculator/`

### Install on Android:
1. Open Chrome → Go to your GitHub Pages URL
2. Tap **3-dot menu** → **"Install app"** or **"Add to Home screen"**
3. Opens like a native app, works **offline**!

## Local Development

### Run locally:
```cmd
cd C:\Users\saiki\Downloads\Development\age-calculator
start-server.bat
# or double-click start-server.bat
```
Then open `http://localhost:8080`

### Direct file:
Double-click `index.html` (works but limited without server)

## Project Structure
```
age-calculator/
├── index.html      # Main PWA HTML
├── script.js       # Vedic astronomy (Meeus algorithms)
├── styles.css      # Responsive styling
├── manifest.json   # PWA manifest
├── sw.js           # Service Worker (offline support)
├── start-server.bat/ps1  # Local server launchers
├── deploy.bat/sh   # Deployment scripts
└── README.md
```

## Technical Details

### Nakshatra Calculation (Accurate)
- **Julian Day** from exact birth datetime
- **Moon's mean longitude** (Meeus Ch. 47)
- **Equation of center** for true position
- **Lahiri Ayanamsha** for sidereal conversion
- Each Nakshatra = 13° 20' (13.3333°)

### Requirements for Accuracy
- **Exact birth time** - Critical for Moon position
- **Birth date** - For Julian Day calculation

## Browser Support
- Chrome 80+ (Android install supported)
- Firefox 75+
- Edge 80+
- Safari 13+ (iOS install supported)

## License
MIT License - Free to use and modify