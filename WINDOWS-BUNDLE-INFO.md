# Windows x64 bundle

This package preserves the latest EduMate AI source and glass-button UI updates, with the complete Windows x64 `node_modules` tree restored from the immediately preceding bundle. The `package.json` and `package-lock.json` are identical between those two bundles.

## Run

On Windows 10/11 x64, open PowerShell in this project folder and run:

```powershell
npm run dev
```

The included native dependencies are Windows x64-specific. On Linux or macOS, delete `node_modules` and run `npm ci` on that platform.

`npm run build` and `npm run lint` should be run on Windows to confirm the final environment-specific build and lint checks.
