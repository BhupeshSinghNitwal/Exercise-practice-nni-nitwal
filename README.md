# YogaFit Pro
Developed by Bhupesh Nitwal. #YogaFitPro

## Run (Node 18+)
    npm install        # also downloads the pose model once (internet needed)
    npm run dev        # http://localhost:3000

## Deploy
`npm run build` creates a static site in `out/`. Host it on any HTTPS host
(Vercel, Netlify, etc). HTTPS is required for the camera.
Offline use: open the deployed site once online and let it finish loading.
Change `C` in public/sw.js on each new release.

## Optional backend
    cd server && npm install && npm start
Set MONGODB_URI for MongoDB, otherwise data goes to workouts.json.
Set ORIGIN to your site URL, and build the frontend with NEXT_PUBLIC_API_URL.
The API has no authentication; the device ID only separates records.
The browser's local storage stays the main copy.
