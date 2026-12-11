// The scene scripts of the HTML version (one per animated section), unchanged.
// Each measures its section and sets CSS custom properties; the animation itself is CSS (styles/scenes/).
export function startScenes() {
  const motionKit = window.motionKit;

  // scene-script:opening
  motionKit.scene("opening", () => {
    const section = document.getElementById('opening');
    const field = section.querySelector('.op-field');
    const plate = section.querySelector('.op-plate');
    const order = [3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 2];
    const ink = cell => { const match = cell.className.match(/\ba(\d+)\b/); return match ? order.indexOf(Number(match[1])) : 99; };
    const px = value => value.toFixed(2) + 'px';
    motionKit.measure(() => {
      const cells = [...field.querySelectorAll(':scope > .c')].filter(cell => cell.offsetParent !== null);
      if (!cells.length) return;
      const width = field.clientWidth, height = field.clientHeight || 1;
      const pitch = cells[0].offsetWidth || 1;
      const band = pitch * (parseFloat(getComputedStyle(field).getPropertyValue('--band')) || 1);
      const across = Math.max(1, Math.floor(width / band));
      const down = Math.max(0, Math.floor((height - 2 * band) / band));
      const slots = [];
      for (let k = 0; k < across; k++) slots.push([(k + .5) * width / across, band / 2]);
      for (let k = 0; k < down; k++) slots.push([width - band / 2, band + (k + .5) * (height - 2 * band) / down]);
      for (let k = across - 1; k >= 0; k--) slots.push([(k + .5) * width / across, height - band / 2]);
      for (let k = down - 1; k >= 0; k--) slots.push([band / 2, band + (k + .5) * (height - 2 * band) / down]);
      const stay = new Set(cells.filter(cell => cell.offsetTop + pitch > height + 1));
      const sorted = cells.filter(cell => !stay.has(cell)).sort((a, b) => ink(a) - ink(b) || a.offsetTop - b.offsetTop || a.offsetLeft - b.offsetLeft);
      const count = Math.min(slots.length, sorted.length);
      const picked = new Set();
      for (let k = 0; k < count; k++) picked.add(sorted[Math.floor(k * sorted.length / count)]);
      const plan = new Map();
      let slot = 0;
      sorted.forEach(cell => {
        if (!picked.has(cell)) return;
        const [sx, sy] = slots[slot];
        plan.set(cell, { x: sx - (cell.offsetLeft + pitch / 2), y: sy - (cell.offsetTop + pitch / 2), order: slot / count });
        slot++;
      });
      const origin = section.getBoundingClientRect(), box = plate?.getBoundingClientRect();
      const cover = box && { left: box.left - origin.left, right: box.right - origin.left, top: box.top - origin.top, bottom: box.bottom - origin.top };
      const uncovered = cell => {
        if (!cover) return 0;
        const left = cell.offsetLeft, top = cell.offsetTop, size = cell.offsetWidth;
        if (left + size <= cover.left || left >= cover.right || top + size <= cover.top || top >= cover.bottom) return 0;
        return (cover.bottom - top) / height + .05;
      };
      const timing = cells.map(cell => {
        const step = plan.get(cell);
        return { cell, step, at: Math.max(uncovered(cell), step ? .12 + .42 * step.order : .02 + .3 * Math.min(1, cell.offsetTop / height)), duration: step ? .42 : .3 };
      });
      const unit = field.offsetHeight / Math.max(1, ...timing.map(({ at, duration }) => at + duration));
      const top = origin.top + scrollY, whole = Math.round(top) - top;
      timing.forEach(({ cell, step, at, duration }) => motionKit.set(cell, {
        '--op-from': px(whole + at * unit), '--op-to': px(whole + (at + duration) * unit),
        '--op-x': px(step ? step.x : 0), '--op-y': px(step ? step.y : 0),
        '--op-s': step ? band / pitch : stay.has(cell) ? 1 : 0, '--op-r': step ? '90deg' : '0deg', '--op-z': step ? 1 : 0
      }));
      field.querySelectorAll(':scope > .rotor').forEach(rotor => motionKit.set(rotor, { '--op-from': px(whole + .2 * unit), '--op-to': px(whole + .45 * unit) }));
    });
  });

  // scene-script:patterns
  motionKit.scene("patterns", () => {
    { const items = [["#patterns .pt-list > li:nth-of-type(4)", "is-on", false, [0.69544]], ["#patterns .is-on", "is-on", true, [0.10358]], ["#patterns .pt-list > li:nth-of-type(2)", "is-on", false, [0.10358,0.39951]], ["#patterns .pt-list > li:nth-of-type(3)", "is-on", false, [0.39951,0.69544]]].map(([s, c, initial, at]) => [document.querySelector(s), c, initial, at]); motionKit.track(document.querySelector("#patterns"), "0% 0%", "100% 100%", p => items.forEach(([el, c, initial, at]) => el.classList.toggle(c, at.reduce((on, x) => p >= x ? !on : on, initial)))); }
  });

  // scene-script:making
  motionKit.scene("making", () => {
    const section = document.getElementById('making');
    const track = section.querySelector('.mg-track');
    const windowBox = section.querySelector('.mg-window') || section.querySelector('.mg-stage');
    motionKit.measure(() => motionKit.set(track, { '--mg-travel': -Math.max(0, track.scrollWidth - windowBox.clientWidth) + 'px' }));
  });

  // scene-script:trade
  motionKit.scene("trade", () => {
    const squares = [...document.querySelectorAll('#trade .tr-sq')];
    const centre = element => [element.offsetLeft + element.offsetWidth / 2, element.offsetTop + element.offsetHeight / 2];
    motionKit.measure(() => {
      const [ax, ay] = centre(squares[Math.floor(squares.length / 2)]);
      squares.forEach(square => { const [sx, sy] = centre(square); motionKit.set(square, { '--tr-x': ax - sx + 'px', '--tr-y': ay - sy + 'px' }); });
    });
  });
}
