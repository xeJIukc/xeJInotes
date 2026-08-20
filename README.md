# xeJInotes

A minimal terminal-style notes app for Windows with Acrylic blur and native window behavior.

## Features

- Folders, sections, and notes
- Automatic saving and recovery
- Russian/English interface
- Optional transliteration with `translit on` and `translit off`
- Terminal commands with completion and history
- Native Windows resizing, snapping, minimize, maximize, and close controls
- Interface zoom with `Ctrl + +`, `Ctrl + -`, and `Ctrl + 0`

## Development

Requires Node.js and pnpm.

```powershell
pnpm install
pnpm start
```

Build the Windows installer and portable executable:

```powershell
pnpm dist
```

Notes are stored locally in Electron's application data directory and are not included in this repository.

## License

MIT
