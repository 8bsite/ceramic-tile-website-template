import type { CSSProperties } from 'react';

/** projects: a collage of six installed projects with captions, among small coloured tile chips */
export default function Projects() {
  return (
    <section id="projects" data-8b-section="projects" aria-labelledby="projects-title">
      <div className="pj-head">
        <h2 className="m-text-2" id="projects-title" data-8b-motion="step">Laid in kitchens, pools and cafés.</h2>
        <p className="m-text-3">Six rooms from the last two years. Each caption names the tiles, so you can order the same floor or swap one glaze.</p>
      </div>
      <ul className="pj-wall" data-8b-items=":scope > .pj-item">
        <li className="pj-item" style={{ '--c': "1", '--r': "1", '--s': "4", '--mc': "1", '--mr': "1", '--ms': "4" } as CSSProperties}>
          <figure>
            <img src="https://images.unsplash.com/photo-1639997858368-9b490282cda3?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8Y29sb3JmdWwlMjB0aWxlc3xlbnwxfDJ8fHwxNzkxMjk4OTMzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60" alt="A wall of small red square tiles with a chrome tap" width="1600" height="1600" loading="lazy" />
            <figcaption>
              <span className="m-text-4">Bar Quart, Valencia</span>
              <span>Signal frame and core, 10 cm</span>
            </figcaption>
          </figure>
        </li>
        <li className="pj-item" style={{ '--c': "6", '--r': "1", '--s': "3", '--mc': "2", '--mr': "6", '--ms': "3" } as CSSProperties}>
          <figure>
            <img src="https://images.unsplash.com/photo-1617844374763-0f0a3b0098d0?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8dGlsZWQlMjBwb29sfGVufDF8MHx8fDE3OTEyOTg5ODN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=700&q=60" alt="The corner of a deep blue pool edged with pale yellow square tiles" width="1600" height="1067" loading="lazy" />
            <figcaption>
              <span className="m-text-4">Casa Alta, Mallorca</span>
              <span>Marigold frame, Lido core, 20 cm</span>
            </figcaption>
          </figure>
        </li>
        <li className="pj-item" style={{ '--c': "10", '--r': "2", '--s': "3", '--mc': "1", '--mr': "10", '--ms': "3" } as CSSProperties}>
          <figure>
            <img src="https://images.unsplash.com/photo-1790156591511-c15ce9fe9ebc?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OXx8dGlsZWQlMjBjYWZlfGVufDF8MHx8fDE3OTEyOTg5ODR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60" alt="A curved café counter clad in small tiles under three black pendant lamps" width="1600" height="1200" loading="lazy" />
            <figcaption>
              <span className="m-text-4">Sucre, Barcelona</span>
              <span>Slate frame, Mist dot, 10 cm</span>
            </figcaption>
          </figure>
        </li>
        <li className="pj-item" style={{ '--c': "2", '--r': "6", '--s': "3", '--mc': "2", '--mr': "14", '--ms': "3" } as CSSProperties}>
          <figure>
            <img src="https://images.unsplash.com/photo-1639997858234-f1554e95663b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8Y29sb3JmdWwlMjB0aWxlc3xlbnwxfDJ8fHwxNzkxMjk4OTMzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=460&q=60" alt="A green tiled kitchen wall with ladles and a spatula hanging from a rail" width="1600" height="1600" loading="lazy" />
            <figcaption>
              <span className="m-text-4">Fonda Lumière, Lyon</span>
              <span>Fern frame and core, 10 cm</span>
            </figcaption>
          </figure>
        </li>
        <li className="pj-item" style={{ '--c': "6", '--r': "5", '--s': "4", '--mc': "1", '--mr': "18", '--ms': "4" } as CSSProperties}>
          <figure>
            <img src="https://images.unsplash.com/photo-1696884396249-522841700c2f?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dGlsZWQlMjBjYWZlfGVufDF8MHx8fDE3OTEyOTg5ODR8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=830&q=60" alt="Pale blue glazed tiles above a strip of bright pink" width="1600" height="1200" loading="lazy" />
            <figcaption>
              <span className="m-text-4">Casa Rosa, Porto</span>
              <span>Lido frame, Raspberry core, 15 cm</span>
            </figcaption>
          </figure>
        </li>
        <li className="pj-item" style={{ '--c': "11", '--r': "6", '--s': "2", '--mc': "2", '--mr': "23", '--ms': "3" } as CSSProperties}>
          <figure>
            <img src="https://images.unsplash.com/photo-1788587382509-849c39a5a15b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8OHx8dGlsZWQlMjBwb29sfGVufDF8MHx8fDE3OTEyOTg5ODN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=620&q=60" alt="Turquoise mosaic tiles lining a pool wall, with sunlight striping the floor" width="1600" height="1200" loading="lazy" />
            <figcaption>
              <span className="m-text-4">Lido Sud, Marseille</span>
              <span>Harbour frame, Lido core</span>
            </figcaption>
          </figure>
        </li>
        <li className="pj-chip" aria-hidden="true" style={{ '--c': "5", '--r': "2", '--mc': "1", '--mr': "7" } as CSSProperties}>
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-7)", '--b': "var(--color-3)", '--pour-delay': "0s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </li>
        <li className="pj-chip" aria-hidden="true" style={{ '--c': "9", '--r': "1", '--mc': "4", '--mr': "5" } as CSSProperties}>
          <span className="m-tile" data-cell="solid" style={{ '--a': "var(--color-11)", '--b': "var(--color-11)", '--pour-delay': "0.05s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </li>
        <li className="pj-chip" aria-hidden="true" style={{ '--c': "9", '--r': "4", '--mc': "4", '--mr': "11" } as CSSProperties}>
          <span className="m-tile" data-cell="inlay" style={{ '--a': "var(--color-5)", '--b': "var(--color-13)", '--pour-delay': "0.1s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </li>
        <li className="pj-chip" aria-hidden="true" style={{ '--c': "12", '--r': "5", '--mc': "4", '--mr': "9" } as CSSProperties}>
          <span className="m-tile" data-cell="dot" style={{ '--a': "var(--color-2)", '--b': "var(--color-2)", '--pour-delay': "0.15s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </li>
        <li className="pj-chip" aria-hidden="true" style={{ '--c': "1", '--r': "6", '--mc': "1", '--mr': "15" } as CSSProperties}>
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-9)", '--b': "var(--color-6)", '--pour-delay': "0.2s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </li>
        <li className="pj-chip" aria-hidden="true" style={{ '--c': "5", '--r': "8", '--mc': "3", '--mr': "13" } as CSSProperties}>
          <span className="m-tile" data-cell="inlay" style={{ '--a': "var(--color-12)", '--b': "var(--color-4)", '--pour-delay': "0.25s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </li>
        <li className="pj-chip" aria-hidden="true" style={{ '--c': "10", '--r': "7", '--mc': "2", '--mr': "22" } as CSSProperties}>
          <span className="m-tile" data-cell="frame" style={{ '--a': "var(--color-3)", '--b': "var(--color-12)", '--pour-delay': "0.3s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </li>
        <li className="pj-chip" aria-hidden="true" style={{ '--c': "12", '--r': "8", '--mc': "1", '--mr': "24" } as CSSProperties}>
          <span className="m-tile" data-cell="solid" style={{ '--a': "var(--color-6)", '--b': "var(--color-6)", '--pour-delay': "0s" } as CSSProperties} data-8b-motion="pour" data-8b-enter="92%">
            <span className="m-tile__ring">
              <span className="m-tile__core" />
            </span>
          </span>
        </li>
      </ul>
    </section>
  );
}
