# Scrpy — Device Mirror Demo

A lightweight, responsive browser mockup inspired by Android screen-mirroring tools. It includes a stylized device screen, device controls, fullscreen mode, and editable device/resolution settings.

> This is a front-end demo only. It does not connect to an Android device or stream/control a real screen. A real implementation would need a device connection and a streaming/control backend.

## Run locally

No build step or dependencies are required. From this directory, run:

```sh
python3 -m http.server 4173
```

Then open [http://localhost:4173](http://localhost:4173).

## Files

- `index.html` — page structure and mock device screen
- `styles.css` — responsive layout and visual styling
- `app.js` — demo controls and settings interactions
