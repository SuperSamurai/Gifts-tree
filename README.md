# Gifting Tree

A simple interactive web page where visitors can leave gifts and messages on a Christmas tree. Gifts are saved using Firebase Realtime Database, so anyone who visits the page can see them and click any gift to read its message.

![Gifting Tree screenshot](<img width="1535" height="702" alt="screenshot" src="https://github.com/user-attachments/assets/74dc72b7-981b-42cd-960c-be6d3373ec27" />)

## What It Does

- Shows a live counter of how many gifts are on the tree.
- Lets visitors pick a spot directly on the tree to hang a gift.
- Lets visitors choose a gift image, enter their name (up to 30 characters), and write a message (up to 200 characters).
- Opens a pop-up displaying the gift image, message, and sender name when a gift is clicked.
- Syncs gifts live across visitors using Firebase Realtime Database under the `gifts` path.

## How to Use It

1. Click **leave me a gift!**.
2. Tap the spot on the tree where you want to place your gift (or click **cancel** to exit placing mode).
3. Pick a gift image, type your name and message, and click **hang gift on tree :D**.
4. Click any gift on the tree to read its message.

*Note: All messages are public—everyone who visits this page can read them.*

## Files

- `index.html` — Page layout, gift-writing form, and message pop-ups.
- `main.css` — Styling for the page, tree, gifts, and gift picker.
- `script.js` — Firebase connection, placing mode, form submission, and live gift display.
- `tree.png` — The tree picture.
- `gift1.png`, `gift2.png`, `gift3.png` — Gift pictures (update this list if you also included `gift4.png`–`gift6.png`).

## Running It Locally

1. Open the project folder in VS Code.
2. In `script.js`, replace the `PASTE_YOUR_VALUE_HERE` values inside `firebaseConfig` with your own Firebase project settings.
3. Open `index.html` using Live Server (or directly in your browser) to view the site.
