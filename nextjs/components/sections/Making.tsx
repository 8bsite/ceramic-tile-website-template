/** making: five making steps on a sideways track beside one tile that goes from clay to fired colour (held screen) (animation: scene:making) */
export default function Making() {
  return (
    <section id="making" data-8b-section="making" aria-labelledby="making-title">
      <div className="mg-stage">
        <div className="mg-side">
          <h2 className="m-text-2" id="making-title">From wet clay to a loud floor.</h2>
          <div className="mg-tile" aria-hidden="true">
            <span className="mg-l mg-fired" />
            {" "}
            <span className="mg-l mg-clay mg-clay--dry" />
            {" "}
            <span className="mg-l mg-clay mg-clay--wet" />
            {" "}
            <span className="mg-l mg-raw mg-raw--frame" />
            {" "}
            <span className="mg-l mg-raw mg-raw--core" />
          </div>
        </div>
        <div className="mg-window">
          <ol className="mg-track" data-8b-items=":scope > .mg-step">
            <li className="mg-step">
              <span className="m-text-4 mg-n">Step 1</span>
              {" "}
              <h3 className="m-text-2">Press</h3>
              <p className="m-text">White stoneware clay is pressed into a steel frame, one tile at a time, and trimmed square while it is still soft.</p>
            </li>
            <li className="mg-step">
              <span className="m-text-4 mg-n">Step 2</span>
              {" "}
              <h3 className="m-text-2">Dry</h3>
              <p className="m-text">Ten days on open racks. The clay loses its water slowly and evenly, so the tile stays flat and the edges stay sharp.</p>
            </li>
            <li className="mg-step">
              <span className="m-text-4 mg-n">Step 3</span>
              {" "}
              <h3 className="m-text-2">Pour the frame</h3>
              <figure>
                <img src="https://images.unsplash.com/photo-1572725394982-fbee32027b77?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MTJ8fGdsYXppbmclMjBjZXJhbWljc3xlbnwxfDB8fHwxNzkxMjk5MDQzfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=560&q=60" alt="A hand drawing a line of glaze on a grey clay piece with a fine brush" width="1600" height="1068" loading="lazy" />
              </figure>
              <p className="m-text">The frame glaze goes on through a mask. Raw, it looks chalky and pale; nobody can tell Signal from Raspberry yet.</p>
            </li>
            <li className="mg-step">
              <span className="m-text-4 mg-n">Step 4</span>
              {" "}
              <h3 className="m-text-2">Set the core</h3>
              <p className="m-text">The core glaze is laid in a second pass, with the ring left bare. Dot, square or full: the mask decides how much shows.</p>
            </li>
            <li className="mg-step">
              <span className="m-text-4 mg-n">Step 5</span>
              {" "}
              <h3 className="m-text-2">Fire</h3>
              <figure>
                <img src="https://images.unsplash.com/photo-1762633203398-d4432b5269b1?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8dGlsZWQlMjBraXRjaGVufGVufDF8MHx8fDE3OTEyOTg5MzN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=530&q=60" alt="Rows of handmade square tiles in orange, sea green, grey and sand glazes" width="1600" height="1121" loading="lazy" />
              </figure>
              <p className="m-text">Twelve hours up to 1,200&nbsp;°C and a day to cool. The kiln turns chalk into colour, and the bare ring comes out white.</p>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
