# Ruffryan13 Projects

A playful, responsive personal launchpad for learning, games, and everyday tools.

![Square, circle-safe Ruffryan13 pixel-art computer and block world](ruffryan13-world.png)

## Run locally

Open `index.html` in a browser, or serve this folder with Python:

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## What's in this preview

- Search and filter the app cards by category.
- Customize the local display with dark/light themes, violet/mint/amber/rose accents, comfortable/compact card density, and full/reduced motion.
- Add a calmer visual atmosphere, a Minecraft-inspired ambient soundscape, and soft app open/close chimes from Settings. The soundtrack uses slow, spacious, Minecraft-inspired synth tones (not jazz), starts only after you opt in, and its volume and sound preferences stay in this browser; no audio files are downloaded.
- Save a quick note in this browser only.
- Add files to the File Manager’s local cloud vault, then search, sort, download, or remove them.
- Preview a sample lesson or note outline for a topic.
- Open the Jarvis tab for a local assistant that can shape plans, explain topics, draft notes, and guide you to the right project shelf.
- Play Cookie Clicker: bake cookies by hand, hire producers for passive income, and keep your bakery saved in this browser with offline earnings capped at 2 hours.
- Play Solitaire: move cards to the foundations, undo moves, watch the timer, and find your table saved in this browser when you come back.
- View the custom square, circle-safe `ruffryan13-world.png` illustration.
- See which ideas need an account, provider, or desktop integration before they can work.

The AI lesson, notes, and Jarvis tools use small deterministic helpers in the browser. They work automatically without API keys, network calls, or account data. Browser Games includes an offline chess board with Easy, Medium, Hard, Impossible, and Grandmaster bot modes, plus a classic Solitaire table. No passwords or external account data are collected by this static preview.

## Settings

Open Settings from the sidebar or the launchpad. Display preferences are saved only in this browser. They do not change account data or send anything to a server. The app also respects the operating system's `prefers-reduced-motion` preference.

## OpenBot Remote

OpenBot Remote provides a safe launcher to a remotely hosted OpenBot workspace. The default endpoint is `https://openbot.run/`, and the endpoint can be changed in the card for a different HTTPS deployment. Only the URL is saved in this browser; authentication, tokens, bot work, and permissions remain on the remote service. This does not embed or proxy OpenBot server code inside the static site.

## File Manager

File Manager stores selected files as browser-local entries so they remain visible after reload. It supports multiple-file selection, drag and drop, search, sorting, download, and delete. This is intentionally not cross-device cloud sync: a real provider connection and backend are still required for that.
## Email Manager

Email Manager now lets you choose Gmail or Outlook and open the selected inbox in a new tab. It never asks for or stores a mailbox password. A future in-app inbox requires an OAuth/backend connector; until then, mailbox access remains with the provider.

## Solitaire

Solitaire is a fully offline Klondike game in the Browser Games app: draw from the stock, build tableau columns in alternating colors, and send cards home by suit. The table, move count, and timer are kept only in this browser and restore on the next visit; Undo steps back through the last 100 moves, and the New game button asks for a second click before dealing. There is no backend, no account, and no shared score.

## Sound and visual polish

The launchpad includes an opt-in, locally synthesized focus soundscape and subtle interaction tones. Use the `◌` button in the top bar or open Settings to choose Focus soundscape, Quiet, and Interaction sounds. No audio files, account data, or external services are used, and the sound layer never starts without a user gesture.

The visual layer adds atmospheric rings, richer panel depth, tactile hover states, a restrained hero float, and reduced-motion fallbacks. Existing theme, accent, density, and motion preferences continue to persist locally in the browser.
