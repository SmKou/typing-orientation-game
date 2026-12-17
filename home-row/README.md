# Home Row

A typing game of five minutes or less for getting used to a different keyboard. Your typing rows a boat home, and the sun is the clock. It is one HTML page with no build step and no dependencies.

## Put it on GitHub Pages

1. Push the repository containing this folder to GitHub.
2. Open **Settings > Pages**, choose **Deploy from a branch**, then your branch and **/ (root)**.
3. Play at `https://<user>.github.io/<repo>/home-row/`.

After the first visit it works offline in that browser. Opening `index.html` straight from disk also works.

## How it plays

- **Levels:** sentences (always the starting level), words and phrases, random letters and numbers, and random symbols too.
- **Distance:** short, medium or long. Daylight lasts 3, 4 or 5 minutes, so a row never runs past five.
- **Mistakes** have to be fixed with Backspace, because that key moves between keyboards too. Each miss tells you what happened, such as "one key too far left" or "didn't register".
- **Results** show a map of missed and slow keys, which way each hand is drifting, and your speed at the start and end of the row. You can then practice just the keys that gave you trouble.
- **Keyboard name** lets you compare keyboards. Scores stay in this browser's local storage.
- **Esc** ends a row. Leaving the text pauses it.

## Password practice

The secret is visible only while you enter it. After that nothing shows as you type, not even dots. Five correct tries bring you home, and a miss sets you back one. Before the last two tries you type a sentence, so you have to recall the password instead of repeating it. If you forget it, you enter it again; nothing reveals it.

Secrets are held in the tab's memory, are never written to storage, and are erased when you finish or leave. The page's security policy blocks scripts from sending data. It can't control browser extensions, or an on-screen keyboard that learns what you type.

## Changing it

The sentences, words and phrases are at the top of the script in `index.html`. Use plain ASCII punctuation so every character can be typed. Hand advice assumes US QWERTY until you type on a physical keyboard with another layout, which it then learns as you go.
