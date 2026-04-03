#!/bin/bash
echo "Building Production Ready Standalone Deploy Package for cPanel..."

# Ensure we're in the right directory
cd /home/neuro/projects/inspire-landing

# 1. Run the Next.js standalone build
npm run build

# 2. Clean up previous payload folders
rm -rf deploy-build
mkdir deploy-build

# 3. Copy the standalone core (this INCLUDES node_modules and server.js)
cp -a .next/standalone/. deploy-build/

# 4. Copy public assets (images, videos, etc.)
cp -a public/. deploy-build/public/

# 5. Create the required .next folder structural path
mkdir -p deploy-build/.next

# 6. Copy the static assets (CSS, JS chunks)
cp -a .next/static deploy-build/.next/static

# 7. Copy the data folder (json databases for jobs, admins)
cp -a data deploy-build/data

# 8. Create the deployment guide for cPanel reference
cat << 'GUIDE' > deploy-build/DEPLOYMENT_GUIDE.txt
=========================================================
  INSPIRE INTERNATIONAL DEPLOYMENT GUIDE - cPanel
=========================================================

IMPORTANT: DO NOT RUN "npm install" on the server!
This package is a standalone build that already contains
all required node_modules. Running npm install will
BREAK the application.

---------------------------------------------------------
  HOW TO DEPLOY ON cPanel
---------------------------------------------------------

STEP 1: Enable Hidden Files in cPanel File Manager
  - Open cPanel File Manager
  - Click "Settings" (top-right corner)
  - Check "Show Hidden Files (dotfiles)"
  - Click Save

STEP 2: Upload This ZIP
  - Navigate to your Node.js app folder
    (e.g. your domain root or a subfolder like /app)
  - Delete ALL existing files in that folder
  - Upload "inspire-cpanel.zip"
  - Right-click the ZIP → Extract

STEP 3: Verify structure after extraction
  You should see these files & folders:
    .next/           ← REQUIRED (must be visible!)
    node_modules/    ← Already bundled, do NOT delete
    public/
    data/
    server.js        ← Startup file!
    package.json
    .env.production  ← Your environment variables

STEP 4: Configure Node.js app in cPanel
  - Go to "Setup Node.js App" in cPanel
  - Set Application Root to the folder above
  - Set Startup File to: server.js
  - Set NODE_ENV to: production
  - Click "Create" or "Restart"

STEP 5: That's it!
  Your site should now be live. No npm install needed!
GUIDE

# 9. Enter the payload folder and ZIP it all up
cd deploy-build
zip -q -r ../inspire-cpanel.zip .
cd ..

# 10. Clean up payload folder
rm -rf deploy-build

echo
echo "==========================================================="
echo "✅ SUCCESS! Deploy Package Ready: inspire-cpanel.zip"
echo "Size: $(du -sh inspire-cpanel.zip | awk '{print $1}')"
echo "==========================================================="
echo "Next steps:"
echo "1. Upload inspire-cpanel.zip to your cPanel folder."
echo "2. Make sure 'Show Hidden Files' is enabled."
echo "3. Extract the ZIP."
echo "4. IMPORTANT: Do NOT run npm install."
echo "5. Restart the Node.js app pointing to server.js."
