'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { flushSync } from 'react-dom';

/** navigation: fixed bar: logo with a tile mark, seven links, Sample box button and a menu button; full-screen menu with a colour square per link under 1080px; hides on scroll down */
export default function Nav() {
  const [open, setOpen] = useState(false);
  const [hiddenBar, setHiddenBar] = useState(false);
  const openRef = useRef(false);
  const openButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const firstRun = useRef(true);

  useEffect(() => {
    openRef.current = open;
    if (firstRun.current) { firstRun.current = false; return; }
    if (open) { window.motionKit?.wheel?.stop(); closeButton.current?.focus(); }
    else window.motionKit?.wheel?.start();
  }, [open]);

  // Hide the bar on scroll down, show it on scroll up and near the top; frozen while the menu is open.
  useEffect(() => {
    let last = window.scrollY, ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      if (openRef.current) { last = y; return; }
      // flushSync: the bar follows the scroll in the same frame, as the plain script did
      if (y < 80 || y < last - 2) flushSync(() => setHiddenBar(false));
      else if (y > last + 2) flushSync(() => setHiddenBar(true));
      last = y;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { setOpen(false); openButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  const openMenu = () => { setHiddenBar(false); setOpen(true); };
  const closeMenu = () => { setOpen(false); openButton.current?.focus(); };

  return (
    <header id="navigation" className={hiddenBar ? 'nav is-hidden' : 'nav'} data-8b-section="navigation">
      <a className="nav__logo" href="#opening" aria-label="Inset, back to the top">
        <span className="nav__mark" aria-hidden="true" />
        <span>Inset</span>
      </a>
      {" "}
      <nav className="nav__links" aria-label="Main">
        <a className="m-link" href="#glazes">Glazes</a>
        {" "}
        <a className="m-link" href="#patterns">Patterns</a>
        {" "}
        <a className="m-link" href="#maker">Make yours</a>
        {" "}
        <a className="m-link" href="#making">Studio</a>
        {" "}
        <a className="m-link" href="#projects">Projects</a>
        {" "}
        <a className="m-link" href="#trade">Trade</a>
        {" "}
        <a className="m-link" href="#contact">Contact</a>
      </nav>
      {" "}
      <a className="m-btn nav__cta" href="#samples">
        <span className="m-btn__label">Sample box</span>
      </a>
      {" "}
      <button className="m-iconbtn nav__menu" type="button" aria-expanded={open} aria-controls="menu" ref={openButton} onClick={openMenu}>
        <span className="m-iconbtn__glyph" aria-hidden="true" />
        <span className="sr">Open the menu</span>
      </button>
      {" "}
      <div className="nav__overlay" id="menu" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) setOpen(false); }}>
        <div className="nav__overlay-top">
          <span className="nav__logo">
            <span className="nav__mark" aria-hidden="true" />
            <span>Inset</span>
          </span>
          {" "}
          <button className="m-iconbtn nav__close" type="button" ref={closeButton} onClick={closeMenu}>
            <span className="m-iconbtn__glyph" aria-hidden="true" />
            <span className="sr">Close the menu</span>
          </button>
        </div>
        <nav className="nav__overlay-links" aria-label="Menu">
          <a href="#glazes" style={{ '--a': "var(--color-3)" } as CSSProperties}>Glazes</a>
          {" "}
          <a href="#patterns" style={{ '--a': "var(--color-6)" } as CSSProperties}>Patterns</a>
          {" "}
          <a href="#maker" style={{ '--a': "var(--color-7)" } as CSSProperties}>Make yours</a>
          {" "}
          <a href="#making" style={{ '--a': "var(--color-9)" } as CSSProperties}>Studio</a>
          {" "}
          <a href="#projects" style={{ '--a': "var(--color-12)" } as CSSProperties}>Projects</a>
          {" "}
          <a href="#samples" style={{ '--a': "var(--color-5)" } as CSSProperties}>Sample box</a>
          {" "}
          <a href="#trade" style={{ '--a': "var(--color-11)" } as CSSProperties}>Trade</a>
          {" "}
          <a href="#contact" style={{ '--a': "var(--color-2)" } as CSSProperties}>Contact</a>
        </nav>
      </div>
    </header>
  );
}
