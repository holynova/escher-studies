# Impossible Spaces

[简体中文](README.md) · [Watch online](https://escher.xiaosang.cc/) · [GitHub](https://github.com/holynova/escher-studies)

Three short films explore the architecture of an optical illusion. Inspired by M. C. Escher, each scene was modeled and rendered in Blender. Watch the final seconds of each film to see how the geometry fits together.

![The three films in the gallery](assets/screenshot.png)

## What to watch for

| Film | Breakdown |
| --- | --- |
| [01 Endless Ascent](https://escher.xiaosang.cc/#escher-ascent) | The camera moves to one side and exposes a gap in the apparently continuous stairs. The steps and figures lift off the arcade. |
| [02 Three Gravities](https://escher.xiaosang.cc/#escher-gravities) | Follow one pedestrian as the room rotates by 120 degrees. The three structures then separate along their own axes of gravity. |
| [03 The Witness](https://escher.xiaosang.cc/#escher-witness) | The reflection gives way to a clay sphere and a wireframe. The dome rises to reveal a cross section of the circular hall. |

Use Print, Clay, Wireframe and Exploded to compare the same stage across the three models. Select a poster to watch one film or use Play all for a 45-second screening. Copy the address while the player is open to share a specific film. Press Escape to close it.

## Run locally

Run `python3 -m http.server 8000 --directory public` from the repository root, then open http://127.0.0.1:8000/ in a browser. No build step or Blender installation is required.

The silent H.264 films in public/videos run at 24 fps for 15 seconds each. Each has 360 portrait frames at 1080 × 1350 with Chinese captions. The posters and breakdown stills in public/posters let the page show a model view before fetching a movie. The player and bilingual interface live in public/app.js. The Cloudflare Worker serves the public directory and handles byte ranges for seeking.

This repository contains the web player and viewing copies. Blender files, image sequences and master renders stay offline.

<p align="center"><a href="https://escher.xiaosang.cc/"><img src="./assets/qr.png" alt="Impossible Spaces QR" width="160"></a></p>
