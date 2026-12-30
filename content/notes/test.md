---
title: "Notes on an Editorial Reading Layout"
description: "A starter note demonstrating the book-inspired typography, sticky table of contents, code cards, and warm paper palette for this site."
pubDate: 2026-12-30
category: "NOTE"
tags: ["astro", "typography", "design"]
---

This starter note lives in `content/notes/`. Replace or delete it once your own writing is ready—everything shown below is wired through Astro's content collection and styled with the warm-paper reader tokens.

## Design System Overview

The layout separates reading chrome from long-form prose: a quiet left rail (`#f5f4ef`) anchors navigation, a centered 790px column on warm paper (`#fffefa`) holds Source Serif 4 body text (paired with IBM Plex Sans UI headings and JetBrains Mono code), and a sticky right rail tracks headings as you scroll.

> Good technical writing benefits from the same restraint as a printed monograph: generous margins, clear hierarchy, and zero visual noise competing with equations or code.

### Palette & Typography

| Role | Token | Value |
| --- | --- | --- |
| Paper surface | `--paper` | `#fffefa` |
| Navigation rail | `--rail` | `#f5f4ef` |
| Primary ink | `--ink` | `#24343d` |
| Link & active accent | `--blue` | `#174f70` |
| Editorial highlight | `--accent` | `#b3643c` |

## Code Cards & Console Blocks

Standard fenced code blocks render as crisp `.code-card` containers with line numbers and a one-click copy button:

```python
def cosine_schedule(step: int, total_steps: int, lr: float) -> float:
    import math
    progress = min(max(step / max(total_steps, 1), 0.0), 1.0)
    return 0.5 * lr * (1.0 + math.cos(math.pi * progress))
```

Shell and console blocks automatically switch to the muted green `.console` surface:

```bash
astro dev --background
astro build
```

<div class="callout">
  <p class="callout-title">Writing New Notes</p>
  <p>Drop any <code>.md</code> file into <code>content/notes/</code> with <code>title</code>, <code>description</code>, and <code>pubDate</code> frontmatter. It will appear automatically in the sidebar, archive list, and prev/next pagination.</p>
</div>

## Next Steps

Add your own notes under `content/notes/`, customize the bio copy in `src/data/profile.ts`, and tune Tailwind CSS v4 or the editorial tokens in `src/styles/tokens.css`.
