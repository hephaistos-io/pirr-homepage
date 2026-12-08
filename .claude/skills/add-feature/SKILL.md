---
name: add-feature
description: Add, change, reorder or illustrate a feature on pirr.dev's Features sheet. Use when the user wants a new feature card, a screenshot added or replaced, feature text changed, or the features reordered.
---

# Add a feature

Each feature is one folder: `app/features/<nn>-<slug>/`. Nothing else is registered by hand: the Features sheet, its index, the letters (A, B, C…), the group ranges ("Details A–E") and the Overview's links pick the folder up on the next build.

```
app/features/10-my-feature/
  feature.ts        required
  screenshot.png    optional: one file, .png .jpg .jpeg .webp or .avif
```

## 1. Folder name

- `<nn>` orders the features inside their group. Groups come first (`app/features/groups.ts`), so the letters follow group order, then folder order.
- The rest is the slug. The Overview (`app/content/overview.ts`) refers to features by slug, never by letter; a renamed slug that the Overview still uses fails the build with the list of slugs.

## 2. `feature.ts`

```ts
import type { FeatureMeta } from '../types'

export default {
  title: 'Short heading',
  group: 'agent', // or 'engineering'; see groups.ts
  lede: 'One line: the point of it.',
  text: 'One paragraph. Write πr² as is: it is set as the wordmark.',
  specs: [
    ['Label', 'Value'],
  ],
  screenshotAlt: 'What the screenshot shows', // required once there is a screenshot
} satisfies FeatureMeta
```

## 3. Screenshot

Without one, the card shows a dashed placeholder frame captioned with `screenshotAlt` (or the title). Drop one image named `screenshot.<ext>` in the folder to replace it. Its size is read at build time; it is shown full card width between the lede and the text. A screenshot without `screenshotAlt` fails the build, as do two screenshot files in one folder.

## 4. Check

```bash
RELEASE_MANIFEST_FILE=dev/release-manifest.sample.json npm run typecheck && RELEASE_MANIFEST_FILE=dev/release-manifest.sample.json npm run build
```

Claims made in feature text must hold for pi-r-squared's current `main`; check the code before writing one.
