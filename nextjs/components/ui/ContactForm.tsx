'use client';

import { useState, type FormEvent } from 'react';

/**
 * The contact form. It sends nothing: a valid submit shows the thank-you line and clears the form.
 * To receive messages, post `new FormData(form)` to your endpoint inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    setSent(true);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="ct-form" action="#contact" method="post" onSubmit={submit}>
      <label className="m-field">
        <span className="m-field__label">Name</span>
        <input className="m-field__input" name="name" type="text" autoComplete="name" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">E-mail</span>
        <input className="m-field__input" name="email" type="email" autoComplete="email" required />
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Project</span>
        <select className="m-field__input" name="project">
          <option>Kitchen</option>
          <option>Bathroom</option>
          <option>Pool or terrace</option>
          <option>Café or shop</option>
          <option>Something else</option>
        </select>
      </label>
      {" "}
      <label className="m-field">
        <span className="m-field__label">Area in m²</span>
        <input className="m-field__input" name="area" type="number" min="1" inputMode="numeric" />
      </label>
      {" "}
      <label className="m-field ct-wide">
        <span className="m-field__label">Message</span>
        <textarea className="m-field__input" name="message" rows={4} />
      </label>
      {" "}
      <button className="m-btn-2 ct-send" type="submit">
        <span className="m-btn-2__label">Send to the studio</span>
      </button>
      {" "}
      <p className="ct-status" role="status" hidden={!sent}>Thank you. The studio will answer within one working day.</p>
    </form>
  );
}
