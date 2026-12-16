# Solid Devtools: `STRICT_READ_UNTRACKED` on a nested store array

Requires Node.js 22.12 or later.

1. Run `npm ci` and `npm run dev`.
2. Open the URL printed by Vite and open the browser console.
3. Click **Next** once. The selected value changes from `1` to `2`, and the console logs:

   ```text
   [STRICT_READ_UNTRACKED] Reactive value "length" read directly in an effect callback will not update. Move it into a tracking scope (JSX, a memo, or an effect's compute function).
   ```

The app's memo returns a nested store array, but the app never reads its `length`. Replace `start: true` with `start: { devtools: false }` in `vite.config.ts` and restart Vite to compare: the value still updates, but the warning no longer appears.

Reproduced with `solid-js` 2.0.5 and `@solidjs/start-devtools` 1.0.1.
