import type { CSSProperties } from 'react';

/** glazes: a wall of thirteen glaze tiles with names and pairing notes, plus a note about the clay */
export default function Glazes() {
  return (
    <section id="glazes" data-8b-section="glazes" aria-labelledby="glazes-title">
      <div className="gl-head">
        <h2 className="m-text-2" id="glazes-title" data-8b-motion="step">Thirteen glazes, fired to stay loud.</h2>
        <p className="m-text-3">Every glaze is mixed in the studio and tested on its own tile before it reaches yours. Pick one for the frame and one for the core: 169 pairs, none of them shy.</p>
      </div>
      <ul className="gl-wall" data-8b-items=":scope > .gl-item">
        <li className="gl-item">
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-3)", '--b': "var(--color-7)", '--pour-delay': "0s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Raspberry</span>
          <span className="gl-note">Pairs with Marigold</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="solid" style={{ '--a': "var(--color-4)", '--b': "var(--color-13)", '--pour-delay': "0.05s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Claret</span>
          <span className="gl-note">Pairs with Mist</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="inlay" style={{ '--a': "var(--color-5)", '--b': "var(--color-2)", '--pour-delay': "0.1s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Signal</span>
          <span className="gl-note">Pairs with Night</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="dot" style={{ '--a': "var(--color-6)", '--b': "var(--color-11)", '--pour-delay': "0.15s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Tangerine</span>
          <span className="gl-note">Pairs with Cobalt</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-7)", '--b': "var(--color-11)", '--pour-delay': "0.2s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Marigold</span>
          <span className="gl-note">Pairs with Cobalt</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="ring" style={{ '--a': "var(--color-8)", '--b': "var(--color-10)", '--pour-delay': "0.25s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Ochre</span>
          <span className="gl-note">Pairs with Harbour</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="inlay" style={{ '--a': "var(--color-9)", '--b': "var(--color-12)", '--pour-delay': "0.3s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Fern</span>
          <span className="gl-note">Pairs with Lido</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-10)", '--b': "var(--color-13)", '--pour-delay': "0s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Harbour</span>
          <span className="gl-note">Pairs with Mist</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="solid" style={{ '--a': "var(--color-11)", '--b': "var(--color-7)", '--pour-delay': "0.05s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Cobalt</span>
          <span className="gl-note">Pairs with Marigold</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-12)", '--b': "var(--color-5)", '--pour-delay': "0.1s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Lido</span>
          <span className="gl-note">Pairs with Signal</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="inlay" style={{ '--a': "var(--color-13)", '--b': "var(--color-10)", '--pour-delay': "0.15s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Mist</span>
          <span className="gl-note">Pairs with Harbour</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="dot" style={{ '--a': "var(--color-14)", '--b': "var(--color-3)", '--pour-delay': "0.2s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Slate</span>
          <span className="gl-note">Pairs with Raspberry</span>
        </li>
        <li className="gl-item">
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-2)", '--b': "var(--color-6)", '--pour-delay': "0.25s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
          <span className="m-text-4">Night</span>
          <span className="gl-note">Pairs with Tangerine</span>
        </li>
        <li className="gl-clay">
          <p className="m-text">The fourteenth colour is the clay itself: every ring stays bare and fires white.</p>
        </li>
      </ul>
    </section>
  );
}
