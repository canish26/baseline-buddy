# Baseline Buddy — VS Code Extension

Baseline Buddy surfaces Baseline data about modern web features directly inside VS Code.
It highlights non-baseline features, shows browser support via hover, offers polyfill suggestions,
and can scan your project for usages.

## Features
- Hover support for feature tokens (CSS :has(), WebUSB, WebBluetooth, etc.)
- Project Analyzer produces a Baseline Report (Markdown/HTML)
- ESLint plugin skeleton to fail CI when non-baseline features used

## Quick start (dev)
1. Clone repository
2. Install deps: `npm install` and then 'npm run build'
F5 to test the application in debug mode 

command+shift+P(in mac)- to select the baseline buddy project to generate report for the current workspace project.

3. Open in VS Code and press F5 to run the extension in Extension Development Host
4. Try typing `:has()` in a CSS file or `navigator.usb` in JS to see hover info

## Build & publish
- `npm run build`
- `vsce package` (requires `vsce` installed)

## Notes
- This project depends on the `web-features` npm package. The feature mapping is heuristic-based and extendable.
