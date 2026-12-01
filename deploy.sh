#!/bin/bash
# Deployment script for Age Calculator to GitHub Pages

echo "🚀 Deploying Age Calculator to GitHub Pages..."

# Initialize git if not already
if [ ! -d .git ]; then
    git init
    git branch -M main
fi

# Add all files
git add .

# Commit
git commit -m "Deploy Age Calculator PWA with Vedic Astrology" || echo "No changes to commit"

# Add remote (replace YOUR_USERNAME with your GitHub username)
# git remote add origin https://github.com/YOUR_USERNAME/age-calculator.git

# Push to GitHub
# git push -u origin main

echo "✅ Ready to deploy!"
echo ""
echo "To complete deployment:"
echo "1. Create a new repo on GitHub named 'age-calculator'"
echo "2. Run: git remote add origin https://github.com/YOUR_USERNAME/age-calculator.git"
echo "3. Run: git push -u origin main"
echo "4. Go to Settings > Pages > Source: 'Deploy from a branch' > main"
echo "5. Your app will be live at: https://YOUR_USERNAME.github.io/age-calculator/"
echo ""
echo "Then on your Android phone:"
echo "1. Open Chrome and go to the URL"
echo "2. Tap the 3-dot menu > 'Install app' or 'Add to Home screen'"
echo "3. It will work offline like a native app!"