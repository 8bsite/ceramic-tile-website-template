import type { CSSProperties } from 'react';

/** footer: a row of thirteen tiles, four link columns, a large wordmark, and a legal line with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="ft-line" aria-hidden="true">
        <span className="m-tile" data-8b-motion="pour" data-cell="frame" style={{ '--a': "var(--color-3)", '--b': "var(--color-8)", '--pour-delay': "0s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="solid" style={{ '--a': "var(--color-4)", '--b': "var(--color-9)", '--pour-delay': "0.05s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="inlay" style={{ '--a': "var(--color-5)", '--b': "var(--color-10)", '--pour-delay': "0.1s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="dot" style={{ '--a': "var(--color-6)", '--b': "var(--color-11)", '--pour-delay': "0.15s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="frame" style={{ '--a': "var(--color-7)", '--b': "var(--color-12)", '--pour-delay': "0.2s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="solid" style={{ '--a': "var(--color-8)", '--b': "var(--color-13)", '--pour-delay': "0.25s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="inlay" style={{ '--a': "var(--color-9)", '--b': "var(--color-14)", '--pour-delay': "0.3s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="dot" style={{ '--a': "var(--color-10)", '--b': "var(--color-2)", '--pour-delay': "0s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="frame" style={{ '--a': "var(--color-11)", '--b': "var(--color-3)", '--pour-delay': "0.05s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="solid" style={{ '--a': "var(--color-12)", '--b': "var(--color-4)", '--pour-delay': "0.1s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="inlay" style={{ '--a': "var(--color-13)", '--b': "var(--color-5)", '--pour-delay': "0.15s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="dot" style={{ '--a': "var(--color-14)", '--b': "var(--color-6)", '--pour-delay': "0.2s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
        {" "}
        <span className="m-tile" data-8b-motion="pour" data-cell="frame" style={{ '--a': "var(--color-2)", '--b': "var(--color-7)", '--pour-delay': "0.25s" } as CSSProperties} data-8b-enter="92%">
          <span className="m-tile__ring">
            <span className="m-tile__core" />
          </span>
        </span>
      </div>
      <div className="ft-cols">
        <div className="ft-col">
          <a className="m-link" href="#opening">Inset Tile Studio</a>
          {" "}
          <p className="m-text">Square glazed tiles, pressed and fired in Valencia since 2014.</p>
        </div>
        <div className="ft-col">
          <span className="m-text-4">Tiles</span>
          {" "}
          <a className="m-link" href="#glazes">Glazes</a>
          {" "}
          <a className="m-link" href="#patterns">Patterns</a>
          {" "}
          <a className="m-link" href="#maker">Make yours</a>
        </div>
        <div className="ft-col">
          <span className="m-text-4">Studio</span>
          {" "}
          <a className="m-link" href="#making">How we make them</a>
          {" "}
          <a className="m-link" href="#projects">Projects</a>
          {" "}
          <a className="m-link" href="#trade">Trade</a>
        </div>
        <div className="ft-col">
          <span className="m-text-4">Follow</span>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.instagram.com/">Instagram</a>
          {" "}
          <a data-8b-placeholder="social" className="m-link" href="https://www.pinterest.com/">Pinterest</a>
          {" "}
          <a data-8b-placeholder="email" className="m-link" href="mailto:hola@inset.example">Newsletter</a>
        </div>
      </div>
      <p className="ft-word" style={{ '--len': "5" } as CSSProperties} aria-hidden="true">Inset</p>
      <div className="ft-legal">
        <span>© 2026 Inset Tile Studio S.L., València · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></span>
        <span>Prices include VAT</span>
      </div>
    </footer>
  );
}
