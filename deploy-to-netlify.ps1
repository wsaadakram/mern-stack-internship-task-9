Write-Host "Building React app for Netlify deployment..." -ForegroundColor Green
Write-Host ""

# Build the React app
npm run build

# Clear the netlify-deploy folder if it exists
if (Test-Path "netlify-deploy") {
    Remove-Item -Recurse -Force "netlify-deploy"
}

# Create new netlify-deploy folder
New-Item -ItemType Directory -Name "netlify-deploy"

# Copy build files to netlify-deploy
Copy-Item -Path "build\*" -Destination "netlify-deploy\" -Recurse

# Copy netlify.toml
Copy-Item -Path "netlify.toml" -Destination "netlify-deploy\"

Write-Host ""
Write-Host "✅ Netlify deployment folder ready!" -ForegroundColor Green
Write-Host "📁 Location: netlify-deploy\" -ForegroundColor Cyan
Write-Host "🚀 You can now drag and drop this folder to Netlify" -ForegroundColor Yellow
Write-Host ""
Write-Host "Press any key to continue..."
$null = $Host.UI.RawUI.ReadKey("NoEcho,IncludeKeyDown")
