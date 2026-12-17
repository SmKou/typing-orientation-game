# Key Change

A typing game of five minutes or less for getting used to a different keyboard. It is one HTML page with no build step and no dependencies.

## Put it on GitHub Pages

1. Push the repository containing this folder to GitHub.
2. Open **Settings > Pages**, choose **Deploy from a branch**, then your branch and **/ (root)**.
3. Play at `https://<user>.github.io/<repo>/key-change/`.

After the first visit it works offline in that browser. Opening `index.html` straight from disk also works.

## How it plays

- A few clean hits (two on sentences, four on the harder levels) tune a key and light it up. A miss sets it back one. The text favors keys that aren't tuned yet.
- A round ends when every key is tuned or the time (1, 3 or 5 minutes) runs out. **Esc** ends it early. Leaving the text pauses it.
- Levels: sentences (always the starting level), words and phrases, random letters and numbers, and random symbols too.
- Results show which way each hand is drifting, the keys you miss and the keys you are slow to reach, with a one-minute drill for them.
- Name your keyboards to compare them. Scores and settings stay in this browser's local storage.

## Password practice

You see the secret only while entering it. After that you type it hidden, and the goal is five correct in a row. If you forget it, you enter it again; nothing reveals it.

Secrets are held in the tab's memory, are never written to storage, and are erased when you finish or close the tab. The page's security policy blocks scripts from sending data. It can't control browser extensions or an on-screen keyboard that learns what you type.

## Changing it

The sentences, words, phrases and keyboard layouts are at the top of the script in `index.html`. The drawn keyboard supports US and UK QWERTY, Dvorak and Colemak. On other layouts you can still play, but the drawing and hand advice won't match.
