import ContactForm from '@/components/ui/ContactForm';

/** contact: showroom details and a project enquiry form inside a frame of four colour bands (animation: scene:contact) */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <span className="ct-band ct-band--t" aria-hidden="true" />
      {" "}
      <span className="ct-band ct-band--r" aria-hidden="true" />
      {" "}
      <span className="ct-band ct-band--b" aria-hidden="true" />
      {" "}
      <span className="ct-band ct-band--l" aria-hidden="true" />
      {" "}
      <div className="ct-core">
        <div className="ct-info">
          <h2 className="m-text-2" id="contact-title">Come and see them fired.</h2>
          <p className="m-text">The showroom sits next to the kiln. Bring a photo of your room and leave with a laying plan.</p>
          <div className="ct-list m-text">
            <div>
              <span className="m-text-4">Showroom</span>
              <span>Carrer d'Exemple 1, 46000 València</span>
            </div>
            <div>
              <span className="m-text-4">Open</span>
              <span>Tuesday to Saturday, 10:00 to 18:00</span>
            </div>
            <div>
              <span className="m-text-4">Phone</span>
              <a data-8b-placeholder="phone" href="tel:+34960000000">+34 960 000 000</a>
            </div>
            <div>
              <span className="m-text-4">E-mail</span>
              <a data-8b-placeholder="email" href="mailto:hola@inset.example">hola@inset.example</a>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
