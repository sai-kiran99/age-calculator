@echo off
echo ============================================
echo   Age Calculator - GitHub Pages Deployment
echo ============================================
echo.

if not exist .git (
    echo Initializing Git repository...
    git init
    git branch -M main
) else (
    echo Git repository already exists
)

echo.
echo Adding all files...
git add .

echo.
echo Committing changes...
git commit -m "Deploy Age Calculator PWA with Vedic Astrology" || echo "No changes to commit"

echo.
echo ============================================
echo Next steps to deploy:
echo ============================================
echo.
echo 1. Create a new repository on GitHub named "age-calculator"
echo    (Go to github.com/new)
echo.
echo 2. Run this command:
echo    git remote add origin https://github.com/YOUR_USERNAME/age-calculator.git
echo    (Replace YOUR_USERNAME with your GitHub username)
echo.
echo 3. Push to GitHub:
echo    git push -u origin main
echo.
echo 4. Enable GitHub Pages:
echo    - Go to your repo on GitHub
echo    - Settings > Pages
echo    - Source: "Deploy from a branch"
echo    - Branch: "main" / (root)
echo    - Click Save
echo.
echo 5. Your app will be live at:
echo    https://YOUR_USERNAME.github.io/age-calculator/
echo.
echo ============================================
echo On your Android phone:
echo ============================================
echo.
echo 1. Open Chrome and go to the URL above
echo 2. Tap 3-dot menu > "Install app" or "Add to Home screen"
echo 3. Works offline like a native app!
echo.
pause