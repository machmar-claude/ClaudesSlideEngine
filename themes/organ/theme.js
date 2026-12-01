/* Organ theme for Claude's Slide Engine: a flat, minimal look taken from the pipe organ.
   Transitions pipe-rise (a rank of flat organ pipes rises over the screen, longest first, and leaves upwards so
   their mouths and conical feet pass by) and slider-shift (the wooden sliders of a slider chest slide across in
   alternate directions, their holes line up, then they slide on) · effects drawstop (the element is pulled out like
   a stop knob: a hard-edged reveal from the left) and pallet (the element swings open from its top edge like a pipe
   valve) · ambient "facade" (a thin-line organ front whose pipes speak one after another) · data-dots="stop-dots"
   (square stop knobs; the current one is pulled out). No glow, no rounded corners: lines and flat fills only.
   data-organ-bg="#1d1b19" on <body> = the colour the pipes and sliders are painted in.
   Link it before engine.js:  <script src="themes/organ/theme.js" defer></script>  Docs: README.md next to this file. */
(window.slideEngineThemes = window.slideEngineThemes || []).push({ name: 'organ', setup(se) {
  const { W, H, fctx, clamp, sstep, layer, rafLoop } = se;
  const BG = se.body.dataset.organBg || '#1d1b19';
  const line = a => se.rgba(se.rgb, a);

  /* one flat pipe: body from y0 to y1 (y1 = bottom of the body), mouth near the bottom, conical foot below it */
  function pipe(g, x, w, y0, y1, fill, foot) {
    const gap = Math.max(2, w * .06);
    g.fillStyle = fill; g.fillRect(x + gap, y0, w - 2 * gap, y1 - y0);
    if (!foot) return;
    const mw = (w - 2 * gap) * .62, mh = w * .32, my = y1 - w * .55;
    g.fillStyle = 'rgba(0,0,0,.45)'; g.fillRect(x + (w - mw) / 2, my, mw, mh);         // the mouth
    g.fillStyle = line(.9); g.fillRect(x + (w - mw) / 2, my - 3, mw, 3);              // its upper lip in the accent
    g.fillStyle = fill; g.beginPath();                                                // the conical foot
    g.moveTo(x + gap, y1); g.lineTo(x + w - gap, y1); g.lineTo(x + w / 2 + w * .08, y1 + w * 1.6); g.lineTo(x + w / 2 - w * .08, y1 + w * 1.6);
    g.closePath(); g.fill();
  }

  /* ---------- pipe-rise: a rank of pipes (long at the sides, short in the middle, like a flat of a facade) ---------- */
  se.transition('pipe-rise', async (from, to, dir, reveal) => {
    const n = 22, w = W / n, half = (n - 1) / 2;
    const order = i => 1 - Math.abs(i - half) / half;                                // the long side pipes move first
    layer(from, 2);
    let swapped = false;
    await rafLoop(se.simple ? 600 : 1800, p => {
      fctx.setTransform(1, 0, 0, 1, 0, 0); fctx.clearRect(0, 0, W, H);
      if (dir < 0) fctx.setTransform(1, 0, 0, -1, 0, H);                            // going back: the rank comes down instead
      const first = p < .5, q = first ? p / .5 : (p - .5) / .5;
      if (!first && !swapped) { swapped = true; from.classList.remove('se-on'); layer(to, 2); reveal(); }
      for (let i = 0; i < n; i++) {
        const f = sstep(clamp(q * 1.5 - order(i) * .5)), x = i * w;
        if (first) { if (f > .001) pipe(fctx, x, w, H * (1 - f), H + 2, BG, false); }
        else if (f < .999) { const bottom = H * (1 - f) + (1 - f) * w * 2; pipe(fctx, x, w, -2, bottom, BG, true); }
      }
      fctx.setTransform(1, 0, 0, 1, 0, 0);
    });
    fctx.clearRect(0, 0, W, H);
  });

  /* ---------- slider-shift: the sliders of a slider chest slide in, their holes line up, they slide on ---------- */
  se.transition('slider-shift', async (from, to, dir, reveal) => {
    const N = 8, h = H / N, hole = h * .34, pitch = 180;
    layer(from, 2);
    let swapped = false;
    await rafLoop(se.simple ? 600 : 1700, p => {
      fctx.clearRect(0, 0, W, H);
      const first = p < .5, q = first ? p / .5 : (p - .5) / .5;
      if (!first && !swapped) { swapped = true; from.classList.remove('se-on'); layer(to, 2); reveal(); }
      for (let k = 0; k < N; k++) {
        const side = (k % 2 ? -1 : 1) * dir;                                          // alternate rows move in opposite directions
        const f = sstep(clamp(q * 1.4 - k * .05));
        const off = first ? (f - 1) * W * side : f * W * side;                        // offset of the slider from its resting place
        const x0 = Math.max(0, off), x1 = Math.min(W, W + off), y = k * h;
        if (x1 <= x0) continue;
        fctx.fillStyle = BG; fctx.fillRect(x0, y + 2, x1 - x0, h - 4);
        // the holes travel with the slider; at rest (between the phases) they line up in columns across all rows
        fctx.strokeStyle = line(.8); fctx.lineWidth = 3;
        for (let hx = pitch / 2; hx < W; hx += pitch) {
          const cx = hx + off;
          if (cx - hole / 2 > x0 && cx + hole / 2 < x1) fctx.strokeRect(cx - hole / 2, y + (h - hole) / 2, hole, hole);
        }
      }
    });
    fctx.clearRect(0, 0, W, H);
  });

  /* ---------- drawstop: pulled out like a stop knob, a hard-edged reveal from the left with a small overshoot ---------- */
  se.build('drawstop', { nested: true, make(item, { el, A }) {
    A(el, [{ clipPath: 'inset(0 100% 0 0)', transform: 'translateX(-48px)', opacity: 1 },
           { clipPath: 'inset(0 0 0 0)', transform: 'translateX(8px)', opacity: 1, offset: .72 },
           { clipPath: 'inset(0 0 0 0)', transform: 'none', opacity: 1 }], { duration: 750, easing: 'cubic-bezier(.3,0,.2,1)' });
  } });

  /* ---------- pallet: swings open from its top edge like a pipe valve under the windchest ---------- */
  se.build('pallet', { count: true, make(item, { el, A }) {
    A(el, [{ transform: 'perspective(1600px) rotateX(-84deg)', transformOrigin: '50% 0', opacity: 0 },
           { transform: 'perspective(1600px) rotateX(7deg)', transformOrigin: '50% 0', opacity: 1, offset: .7 },
           { transform: 'none', transformOrigin: '50% 0', opacity: 1 }], { duration: 850, easing: se.ease.out });
  } });

  /* ---------- ambient "facade": a thin-line organ front; pipes speak one after another (flat fill, no glow) ---------- */
  se.ambient('facade', {
    init() {
      const pipes = [], n = 41, w = W / n, base = H - 60;
      for (let i = 0; i < n; i++) {
        const u = i / (n - 1), tower = Math.max(Math.exp(-((u - .5) ** 2) / .004), .55 * Math.exp(-((u - .12) ** 2) / .003), .55 * Math.exp(-((u - .88) ** 2) / .003));
        const len = 140 + 300 * tower + 40 * (1 - Math.abs(u - .5));                   // three towers over a low flat
        pipes.push({ x: i * w, w, top: base - len, base, ph: Math.random() * 6.283, sp: .25 + Math.random() * .5 });
      }
      return { pipes };
    },
    draw(g, st, t, dt, still) {
      g.clearRect(0, 0, W, H);
      g.lineWidth = 2;
      for (const p of st.pipes) {
        const gap = p.w * .14, x = p.x + gap, w = p.w - 2 * gap, foot = p.w * 1.1;
        const on = still ? 0 : Math.max(0, Math.sin(t * p.sp + p.ph)) ** 6;              // a pipe "speaks" now and then
        g.fillStyle = line(.05 + .12 * on); g.fillRect(x, p.top, w, p.base - foot - p.top);
        g.strokeStyle = line(.35); g.strokeRect(x, p.top, w, p.base - foot - p.top);
        g.beginPath(); g.moveTo(x, p.base - foot); g.lineTo(x + w / 2 - 2, p.base); g.lineTo(x + w / 2 + 2, p.base); g.lineTo(x + w, p.base - foot); g.stroke();
        g.fillStyle = line(.5 + .4 * on); g.fillRect(x + w * .2, p.base - foot - w * .45, w * .6, 2);   // the mouth
      }
      g.fillStyle = line(.35); g.fillRect(0, H - 58, W, 2);
    }
  });

  /* ---------- data-dots="stop-dots": square stop knobs on a rail; the current one is pulled out ---------- */
  se.dots('stop-dots', { init(dots) { dots.classList.add('se-stop-dots'); } });
  se.css(`
#se-dots.se-stop-dots { gap: 8px; align-items: flex-end; padding-bottom: 6px; }
#se-dots.se-stop-dots::after { content: ''; position: absolute; left: -10px; right: -10px; bottom: 0; height: 2px; background: rgba(128,128,128,.55); }
#se-dots.se-stop-dots i { width: 14px; height: 20px; border-radius: 0; background: rgba(128,128,128,.3); transform: none; transition: transform .4s, background .4s; }
#se-dots.se-stop-dots i.seen { background: rgba(128,128,128,.65); }
#se-dots.se-stop-dots i.cur { background: var(--se-accent); transform: translateY(-10px); box-shadow: none; }
`);
} });
