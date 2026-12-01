# organ theme

A flat, minimal look taken from the pipe organ (made for a Czech talk comparing organ mechanisms with electronics). Demo: [Organ-demo](../../demo/Organ-demo/deck.html).
Lines and flat fills only: no glow, no rounded corners. Everything is drawn in the deck's accent colour
(oxblood `#A8322D`, the colour of a stop knob, in the talk) and `data-organ-bg`.

```html
<script src="themes/organ/theme.js" defer></script>   <!-- before engine.js -->
```

| name | kind | what it does |
|---|---|---|
| `pipe-rise` | transition | a rank of 22 flat pipes (long at the sides, short in the middle) rises over the screen, longest first; then it leaves upwards so the mouths (with an accent upper lip) and the conical feet pass by and uncover the next slide. Going back it comes down instead |
| `slider-shift` | transition | eight sliders of a slider chest slide across from alternate sides; their square holes line up in columns when the screen is covered, then the sliders slide on and uncover the next slide |
| `drawstop` | effect | pulled out like a stop knob: a hard-edged reveal from the left with a small overshoot. Meant for headings, in place of the core letter glow (`data-fx="drawstop"`) |
| `pallet` | effect | swings open from its top edge like a pipe valve (pallet) under the windchest; numbers inside count up (`data-fx="pallet"`) |
| `facade` | ambient | a thin-line organ front (three towers over a low flat) whose pipes fill faintly one after another as if they speak (`data-ambient="facade"`), for dark title and closing slides |
| `stop-dots` | dots | `data-dots="stop-dots"`: square stop knobs on a rail; the current one is pulled out in the accent colour |

Options on `<body>`: `data-organ-bg` = the colour the pipes and sliders are painted in (default `#1d1b19`). Lines
follow `data-accent` (on `<body>` or on a slide).
