# Openwarp

Openwarp is an open-source Scratch / TurboWarp-compatible runtime designed to run in GitHub Codespaces.

## What this repository includes

- A lightweight Vite-based web app
- Scratch VM runtime using open-source Scratch packages
- GitHub Codespaces devcontainer support
- A sample build workflow for CI

## Running in Codespaces

1. Open this repository in GitHub Codespaces.
2. Wait for the devcontainer to build and install dependencies.
3. Start the local app by running:

   ```bash
   npm run dev
   ```

4. Open the forwarded port `4173` in the browser preview.
5. Load a `.sb3` Scratch project or click **Sample Project**.

## Local development

```bash
npm install
npm run dev
```

## Build

```bash
npm run build
```

## License

This project is licensed under the MIT License.
