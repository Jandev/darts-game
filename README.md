# Oche

A touch-friendly darts scoreboard for one to four players. Play 301, 501 or 701 with double out or straight out, or play around the board from 1 to 20. The interface and rules are available in English and Dutch.

The app follows the device's light or dark appearance until a theme is selected in the header; the selection is saved on the current device.

Enter individual darts on the board or a complete visit total in an 01 game. Checkout suggestions update after each dart. Undo corrects mistakes, and an unfinished game is saved on the current device.

The dartboard fits the available screen space, on the left in landscape and above the touch controls in portrait. Scores, the current visit and checkout suggestions remain visible above it. Press and slide on the board to see a magnified selection, then release to record the dart. Releasing outside the scoring area cancels the selection; use the Miss button for a missed dart.

## Run locally

Serve this directory over HTTP, for example with `python3 -m http.server 8000`, and open <http://localhost:8000>. HTTPS (or localhost) is required for the service worker and installation. After the first online visit, the app can be used offline on the same device.

When deploying changes to cached files, increment the cache version in `sw.js` so existing installations receive the updated offline assets.

Run the scoring tests with `node --test game.test.mjs`.

The GitHub Actions workflow runs the scoring tests and deploys the static files to Azure Static Web Apps on pushes to `main`. It can also be run manually from the Actions tab.

The 01 rules follow the usual straight-in format; double out follows standard 501 bust and finishing rules. Around the board uses the house variant described in the app, ending at 20 without a bull.
