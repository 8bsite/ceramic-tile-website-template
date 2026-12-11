import type { CSSProperties } from 'react';

/** trade: trade offer text and three size cards with specs, each with a nested square drawing (animation: scene:trade) */
export default function Trade() {
  return (
    <section id="trade" data-8b-section="trade" aria-labelledby="trade-title">
      <div className="tr-head">
        <h2 className="m-text-2" id="trade-title">For architects, builders and anyone ordering by the pallet.</h2>
        <div>
          <p className="m-text">Trade accounts get 15% off list prices, a named person in the studio, glaze matching for orders over 40 m² and drawings for every size. Lead times are fixed when you order and kept.</p>
          {" "}
          <a className="m-btn-2" href="#contact">
            <span className="m-btn-2__label">Ask for a trade account</span>
          </a>
        </div>
      </div>
      <div className="tr-sizes" data-8b-items=":scope > .tr-size">
        <div className="tr-size">
          <div className="tr-box" aria-hidden="true">
            <span className="tr-sq tr-sq--10" style={{ '--k': ".5" } as CSSProperties} />
          </div>
          <h3 className="m-text-2">10 × 10 cm</h3>
          <dl className="tr-specs m-text">
            <dt>Thickness</dt>
            <dd>8 mm</dd>
            <dt>Pieces per m²</dt>
            <dd>100</dd>
            <dt>Weight per m²</dt>
            <dd>17 kg</dd>
            <dt>List price per m²</dt>
            <dd>from €84</dd>
            <dt>Lead time</dt>
            <dd>3 weeks</dd>
          </dl>
        </div>
        <div className="tr-size">
          <div className="tr-box" aria-hidden="true">
            <span className="tr-sq tr-sq--15" style={{ '--k': ".75" } as CSSProperties} />
          </div>
          <h3 className="m-text-2">15 × 15 cm</h3>
          <dl className="tr-specs m-text">
            <dt>Thickness</dt>
            <dd>9 mm</dd>
            <dt>Pieces per m²</dt>
            <dd>44</dd>
            <dt>Weight per m²</dt>
            <dd>19 kg</dd>
            <dt>List price per m²</dt>
            <dd>from €96</dd>
            <dt>Lead time</dt>
            <dd>4 weeks</dd>
          </dl>
        </div>
        <div className="tr-size">
          <div className="tr-box" aria-hidden="true">
            <span className="tr-sq tr-sq--20" style={{ '--k': "1" } as CSSProperties} />
          </div>
          <h3 className="m-text-2">20 × 20 cm</h3>
          <dl className="tr-specs m-text">
            <dt>Thickness</dt>
            <dd>10 mm</dd>
            <dt>Pieces per m²</dt>
            <dd>25</dd>
            <dt>Weight per m²</dt>
            <dd>21 kg</dd>
            <dt>List price per m²</dt>
            <dd>from €108</dd>
            <dt>Lead time</dt>
            <dd>5 weeks</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
