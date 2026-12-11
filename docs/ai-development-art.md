# AI Development page — journey bento art

Ten images for **FROM IDEA TO LIVE** bento cards (`JourneyStory`): **5 default (rest) + 5 hover** per step. Drop in `apps/web/public/catalog/ai-development/` and wire in `aiJourneyArt` and `aiJourneyArtHover` in `flagships/ai-development.ts`.

## Specs

| Item | Value |
|------|--------|
| Count | **10** (5 × default + 5 × hover) |
| Aspect | **4∶3** for grid cards; **21∶9** for step 5 wide card (both states) |
| Size | 1200×900 (4∶3) or 1680×720 (21∶9); WebP/AVIF, ~200 KB each |
| Look | Dark UI `#0a0d14`, indigo `#5b6cff`, cyan `#22d3ee`, **no logos**, abstract/minimal text |
| Mood | Calm B2B operations — not sci‑fi |

## File names

**Default (rest):**

1. `step-01-discovery.webp`
2. `step-02-rapid-prototype.webp`
3. `step-03-build.webp`
4. `step-04-test-deploy.webp`
5. `step-05-launch-wide.webp`

**Hover:**

1. `step-01-discovery-hover.webp`
2. `step-02-rapid-prototype-hover.webp`
3. `step-03-build-hover.webp`
4. `step-04-test-deploy-hover.webp`
5. `step-05-launch-wide-hover.webp`

## Prompts — default (rest)

Copy from `aiJourneyImagePrompts` in `ai-development.ts`, or use these:

1. **Discovery** — Discovery one-pager on dark desk, indigo metric highlight, cyan accent, abstract illegible text, editorial product photo, 4:3, no logos.
2. **Rapid prototyping** — Dark laptop with clickable prototype UI, sample rows, indigo primary button, soft cyan glow, no logos, 4:3.
3. **Build** — Split code editor and live app screen, dark navy UI, indigo focus, engineering desk, no logos, 4:3.
4. **Test and deploy** — Dark deploy dashboard, staging to production arrow, green pass checks, rollback icon abstract, no logos, 4:3.
5. **Launch (wide)** — Wide dark dashboard quality and cost trends, subtle marketing panel abstract, 21:9, indigo cyan, no logos.

## Prompts — hover

Copy from `aiJourneyImagePromptsHover` in `ai-development.ts`, or use these:

1. **Discovery hover** — Same brief scene zoomed on open questions / not-ready state, warm amber accent on dark paper, 4:3, no logos.
2. **Prototype hover** — Share link + comment thread on prototype flow, dark UI, cyan highlights, 4:3, no logos.
3. **Build hover** — Repo in client org, exportable model card, docs sidebar, ownership handoff feel, 4:3, no logos.
4. **Deploy hover** — Signed go/no-go checklist, quiet monitoring green, ops runbook, dark UI, 4:3, no logos.
5. **Launch hover (wide)** — Split maintenance calendar + campaign/analytics sparkline, dark premium 21:9, no logos.

## Optional hero art

The hero uses **CSS orbit + logo** (no image required). If you want a subtle background texture behind the globe:

- **Prompt:** Abstract dark navy gradient with faint dot grid and thin elliptical orbit lines, blue #5b6cff at 20% opacity, 800×800, seamless edges, no objects.

## Wiring images

Add to `ai-development.ts`:

```ts
export const aiJourneyArt = ['/catalog/ai-development/step-01-discovery.webp', /* ... */];
export const aiJourneyArtHover = ['/catalog/ai-development/step-01-discovery-hover.webp', /* ... */];
```

Cards crossfade default → hover on pointer hover (and keyboard focus). On touch, only the default copy and art show.