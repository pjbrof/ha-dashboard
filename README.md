# Home Assistant Vue dashboard

A small Vue 3 + TypeScript + Vite dashboard intended to run as a Home Assistant custom page.

## Development

```bash
npm install
npm run dev
```

When opened outside Home Assistant, the app uses a small reactive demo state. Inside Home Assistant, provide a `window.hass` object or post one to the page:

```js
window.postMessage({ type: 'hass', hass })
```

The integration boundary lives in [`src/composables/useHass.ts`](./src/composables/useHass.ts). It exposes the current `hass` object, connection state, entity list, and a `callService` helper.

## Production build

```bash
npm run build
```

The Vite output is written to `dist/` with a relative base path so the bundle can be served from a Home Assistant custom component path.
