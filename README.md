# Smart Water Level Monitoring System

A beginner-friendly student project dashboard for monitoring water level in a storage tank.

## Features
- Water level dashboard with a visual tank indicator
- Estimated volume in litres
- Low-level and nearly-full status messages
- Browser-based demo simulation
- Optional Flask API starter

## Project structure
- `index.html` — dashboard structure
- `style.css` — responsive styling
- `script.js` — demo readings and status updates
- `backend/server.py` — optional Flask API starter

## Run the frontend
Open `index.html` in a web browser. Click **Simulate level change** to test different readings.

## Run the optional backend
From the `backend` folder:

```bash
pip install -r requirements.txt
python server.py
```

The API endpoint is `http://127.0.0.1:5000/api/water-level`.

## Important
This is a software demo. It does not connect to a real water sensor or control a pump. Real hardware integration requires a suitable microcontroller, sensor, safe electrical design, and additional code.

## GitHub Pages
Upload `index.html`, `style.css`, and `script.js` to the repository root. In **Settings → Pages**, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then save. GitHub Pages hosts the frontend; it does not run the Flask backend.
