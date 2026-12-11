'use client';

import { Fragment, useState, type CSSProperties, type FormEvent } from 'react';

const GLAZES = [
  { name: 'Raspberry', color: 3 }, { name: 'Claret', color: 4 }, { name: 'Signal', color: 5 },
  { name: 'Tangerine', color: 6 }, { name: 'Marigold', color: 7 }, { name: 'Ochre', color: 8 },
  { name: 'Fern', color: 9 }, { name: 'Harbour', color: 10 }, { name: 'Cobalt', color: 11 },
  { name: 'Lido', color: 12 }, { name: 'Mist', color: 13 }, { name: 'Slate', color: 14 },
  { name: 'Night', color: 2 }
];

const INLAYS = [
  { value: 'dot', label: 'Dot', core: '28.9', extra: 0 },
  { value: 'square', label: 'Square', core: '14', extra: 6 },
  { value: 'full', label: 'Full', core: '0', extra: 10 },
  { value: 'none', label: 'None', core: '28.9', extra: 0 }
];

const SIZES = [
  { value: '10 × 10 cm', price: 84 },
  { value: '15 × 15 cm', price: 96 },
  { value: '20 × 20 cm', price: 108 }
];

const colorOf = (name: string) => `var(--color-${GLAZES.find(g => g.name === name)?.color ?? 2})`;

function Swatches({ group, picked, onPick }: { group: 'frame' | 'core'; picked: string; onPick: (name: string) => void }) {
  return (
    <div className="mk-swatches">
      {GLAZES.map((glaze, index) => (
        <Fragment key={glaze.name}>
          {index > 0 ? ' ' : null}
          <label className="m-swatch" style={{ '--a': `var(--color-${glaze.color})` } as CSSProperties}>
            <input type="radio" name={group} value={glaze.name} checked={picked === glaze.name} onChange={() => onPick(glaze.name)} />
            <span className="m-swatch__chip" aria-hidden="true" />
            <span className="m-swatch__name sr">{glaze.name}</span>
          </label>
        </Fragment>
      ))}
    </div>
  );
}

/** The tile designer: preview floor, summary line, option form and live price. State replaces the HTML version's section script. */
export default function MakerTool() {
  const [frame, setFrame] = useState('Fern');
  const [core, setCore] = useState('Marigold');
  const [inlayValue, setInlayValue] = useState('square');
  const [size, setSize] = useState('15 × 15 cm');
  const inlay = INLAYS.find(i => i.value === inlayValue) ?? INLAYS[1];
  const sizeItem = SIZES.find(s => s.value === size) ?? SIZES[1];
  if (!inlay || !sizeItem) return null;
  const price = sizeItem.price + inlay.extra;
  const previewStyle = { '--a': colorOf(frame), '--b': colorOf(core), '--core': inlay.core + '%' } as CSSProperties;

  return (
    <>
      <div className="mk-preview" data-inlay={inlay.value} style={previewStyle}>
        <div className="mk-floor" aria-hidden="true">
          {Array.from({ length: 25 }, (_, i) => (
            <Fragment key={i}>
              {i > 0 ? ' ' : null}
              <span className="mk-cell" />
            </Fragment>
          ))}
        </div>
        <div className="mk-summary" aria-live="polite">
          <p className="m-text-4">Your tile</p>
          {"\n      "}
          <p className="m-text"><span data-out="frame">{frame}</span> frame, <span data-out="core">{core}</span> core, <span data-out="inlay">{inlay.label.toLowerCase()}</span> inlay, <span data-out="size">{size}</span>.</p>
        </div>
      </div>
      <form data-8b-placeholder="form" className="mk-form" action="#samples" onSubmit={(event: FormEvent) => event.preventDefault()}>
        <fieldset>
          <legend className="m-text-4">Frame glaze</legend>
          {" "}
          <Swatches group="frame" picked={frame} onPick={setFrame} />
        </fieldset>
        <fieldset>
          <legend className="m-text-4">Core glaze</legend>
          {" "}
          <Swatches group="core" picked={core} onPick={setCore} />
        </fieldset>
        <fieldset>
          <legend className="m-text-4">Inlay</legend>
          {" "}
          <div className="mk-options">
            {INLAYS.map((item, index) => (
              <Fragment key={item.value}>
                {index > 0 ? ' ' : null}
                <label className="m-swatch">
                  <input type="radio" name="inlay" value={item.value} data-core={item.core} data-extra={String(item.extra)} checked={inlayValue === item.value} onChange={() => setInlayValue(item.value)} />
                  <span className="m-swatch__chip" aria-hidden="true" />
                  <span className="m-swatch__name">{item.label}</span>
                </label>
              </Fragment>
            ))}
          </div>
        </fieldset>
        <fieldset>
          <legend className="m-text-4">Size</legend>
          {" "}
          <div className="mk-options">
            {SIZES.map((item, index) => (
              <Fragment key={item.value}>
                {index > 0 ? ' ' : null}
                <label className="m-swatch">
                  <input type="radio" name="size" value={item.value} data-price={String(item.price)} checked={size === item.value} onChange={() => setSize(item.value)} />
                  <span className="m-swatch__chip" aria-hidden="true" />
                  <span className="m-swatch__name">{item.value}</span>
                </label>
              </Fragment>
            ))}
          </div>
        </fieldset>
        <div className="mk-total">
          <p>
            <span className="m-text-4">Per square metre</span>
            <br />
            <span className="mk-price">
              <data data-out="price" value={String(price)}>€{price}</data>
            </span>
          </p>
          {" "}
          <a className="m-btn" href="#samples">
            <span className="m-btn__label">Put it in a sample box</span>
          </a>
        </div>
      </form>
    </>
  );
}
