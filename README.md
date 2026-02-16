# Notion LaTeX Fixer

A minimal Firefox extension to improve math note-taking in Notion. It detects raw LaTeX text (wrapped in `$` or `$$`) and converts it into a proper Notion equation block.

## Features

*   Converts `$E=mc^2$` into an inline math block.
*   Converts `$$ \sum $$` into a centered math block.
*   **Keyboard shortcut**: `Alt` + `M`.
*   **Popup UI**: Toolbar action button.

## Installation (Developer Mode)

This extension is not on the Mozilla store. Install it like this:

1.  Clone this repository or download the files. If zipped, unzip it. 
2.  Open Firefox and type `about:debugging` in the address bar.
3.  Click **"This Firefox"** in the left menu.
4.  Click **"Load Temporary Add-on..."**.
5.  Select the `manifest.json` file in the project folder.

## Usage

1.  On a Notion page, write your equation (e.g., `$x^2 + y^2 = r^2$`).
2.  Press `Alt` + `M` or click the extension icon.
3.  The script selects the text and simulates Notion's native shortcut (`Ctrl+Shift+E`) to convert it.

## Warning

This script simulates keyboard events (KeyboardEvents). If Notion changes its native shortcuts, the extension may need an update.
