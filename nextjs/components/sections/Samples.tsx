import type { CSSProperties } from 'react';

/** samples: sample box offer with three facts, two actions and a photo, beside a sliding-puzzle board of eight tiles (animation: scene:samples) */
export default function Samples() {
  return (
    <section id="samples" data-8b-section="samples" aria-labelledby="samples-title">
      <div className="sm-text">
        <h2 className="m-text-2" id="samples-title">Six tiles in a box, at your door in three days.</h2>
        <p className="m-text-3">Take six from the maker or the studio's own mix. €15, refunded on your first order of five square metres or more.</p>
        <ul className="sm-facts" data-8b-items=":scope > li">
          <li className="m-text">Full size, fired in the same kiln as your order</li>
          <li className="m-text">Free delivery in Spain, €9 to the rest of Europe</li>
          <li className="m-text">Lay them on your floor before you choose</li>
        </ul>
        <div className="sm-actions">
          <a className="m-btn" href="#maker">
            <span className="m-btn__label">Build your box</span>
          </a>
          {" "}
          <a className="m-link" href="#contact">Order the studio mix</a>
        </div>
        <figure className="sm-photo">
          <img src="https://images.unsplash.com/photo-1693854775672-f20f46e678ef?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8dGlsZSUyMHNob3B8ZW58MXwwfHx8MTc5MTI5OTAwN3ww&ixlib=rb-4.1.0&auto=format&fit=crop&w=570&q=60" alt="Baskets of loose glazed tiles sorted by colour: blue, wine, pink, yellow and white" width="1600" height="1068" loading="lazy" />
        </figure>
      </div>
      <div className="sm-board" aria-hidden="true">
        <span className="sm-slot">
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-3)", '--b': "var(--color-7)" } as CSSProperties}>
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </span>
        {" "}
        <span className="sm-slot">
          <span className="m-tile" data-cell="inlay" style={{ '--a': "var(--color-5)", '--b': "var(--color-2)" } as CSSProperties}>
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </span>
        {" "}
        <span className="sm-slot">
          <span className="m-tile" data-cell="solid" style={{ '--a': "var(--color-6)", '--b': "var(--color-6)" } as CSSProperties}>
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </span>
        {" "}
        <span className="sm-slot">
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-7)", '--b': "var(--color-11)" } as CSSProperties}>
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </span>
        {" "}
        <span className="sm-slot">
          <span className="m-tile" data-cell="inlay" style={{ '--a': "var(--color-9)", '--b': "var(--color-12)" } as CSSProperties}>
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </span>
        {" "}
        <span className="sm-slot">
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-10)", '--b': "var(--color-13)" } as CSSProperties}>
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </span>
        {" "}
        <span className="sm-slot">
          <span className="m-tile" data-cell="inlay" style={{ '--a': "var(--color-11)", '--b': "var(--color-3)" } as CSSProperties}>
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </span>
        {" "}
        <span className="sm-slot">
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-12)", '--b': "var(--color-5)" } as CSSProperties}>
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </span>
        {" "}
        <p className="m-text-4 sm-caption">The studio mix</p>
      </div>
    </section>
  );
}
