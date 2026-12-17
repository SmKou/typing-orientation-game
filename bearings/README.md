# Bearings

A typing game of five minutes or less for settling in to an unfamiliar keyboard. Plain HTML with no build step, no dependencies and no network requests beyond loading itself.

## Put it on GitHub Pages

1. Push the repository that contains this folder to GitHub.
2. In the repository, open **Settings > Pages**, choose **Deploy from a branch**, then your branch and **/ (root)**.
3. The game is at `https://<user>.github.io/<repo>/bearings/`.

After one visit it works offline in that browser. You can also copy `index.html` anywhere and open it directly, with no server.

## Playing

- **Levels:** sentences (default), words and phrases, letters and numbers, then symbols too. Rounds last 1, 2, 3 or 5 minutes.
- **Results** show which keys you missed, whether your hands are sitting too far in one direction, and which keys were slow to find. You can drill those keys for a minute.
- **Keyboard name** keeps a separate history for each keyboard, in this browser's local storage.
- **Password practice** shows the secret only while you enter it. The goal is five correct entries in a row.
- **Esc** ends a round. Leaving the text pauses the clock.

## How secrets are handled

Secrets stay in the tab's memory and are erased when you finish or close the tab. They are never written to storage, and the page's content security policy blocks scripted network requests. Browser extensions and on-screen keyboards are outside the page's control.

## Editing

The sentences, words and phrases are lists near the top of the script in `index.html`. Use plain ASCII punctuation so that every character can be typed. The key map and hand position advice assume US QWERTY; everything else works with any layout.
