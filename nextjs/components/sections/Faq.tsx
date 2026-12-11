/** faq: six questions and answers as native details, beside a heading and a contact link */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq-head">
        <h2 className="m-text-2" id="faq-title" data-8b-motion="step">Asked every week.</h2>
        <p className="m-text">Anything else goes to the studio: we answer within one working day.</p>
        {" "}
        <a className="m-link" href="#contact">Write to us</a>
      </div>
      <div className="fq-list" data-8b-items=":scope > details">
        <details>
          <summary>
            <span className="fq-q">Can Inset tiles go outside?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <div className="fq-a m-text">
            <p>Yes. Stoneware fired at 1,200 °C takes frost and sun. For outdoor floors and pool edges we fire the R11 non-slip finish, which mutes the glaze a little; ask for it with your samples.</p>
          </div>
        </details>
        <details>
          <summary>
            <span className="fq-q">How much should I order?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <div className="fq-a m-text">
            <p>Your area plus 10% for cuts, 15% for a diagonal or a room with many corners. Every batch is fired once, so order the spares now: a later firing can differ by a shade.</p>
          </div>
        </details>
        <details>
          <summary>
            <span className="fq-q">How long does an order take?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <div className="fq-a m-text">
            <p>Three to five weeks depending on the size, from the day you approve the proof tile. Delivery in Spain takes two days, across Europe four to six by pallet.</p>
          </div>
        </details>
        <details>
          <summary>
            <span className="fq-q">Can you mix a glaze that is not on the list?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <div className="fq-a m-text">
            <p>For orders over 40 m² we match a colour you send us. It takes three test firings and adds two weeks; the glaze then joins your account for later orders.</p>
          </div>
        </details>
        <details>
          <summary>
            <span className="fq-q">How do I clean them?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <div className="fq-a m-text">
            <p>Warm water and a pH-neutral cleaner. The glaze is sealed by the firing; the bare ring is vitrified too, so it needs no sealant and does not stain.</p>
          </div>
        </details>
        <details>
          <summary>
            <span className="fq-q">Do you lay the tiles?</span>
            <span className="fq-icon" aria-hidden="true" />
          </summary>
          <div className="fq-a m-text">
            <p>No, but we send a laying plan with every order and work with tilers in Valencia, Barcelona and Madrid whom we can recommend.</p>
          </div>
        </details>
      </div>
    </section>
  );
}
