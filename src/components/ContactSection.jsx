import { email, phone } from '../data/contact';
import useNearViewport from '../hooks/useNearViewport';
import { useLocale } from '../locales/LocaleContext';
import Button from './Button';

export default function ContactSection({ contactRef, copyStatus, onCopy }) {
  const { contact } = useLocale().messages;
  const loadBackground = useNearViewport(contactRef);

  return (
    <section className={loadBackground ? 'contact with_background' : 'contact'} ref={contactRef}>
      <div className="contact_contents">
        <h2>Contact</h2>
        <div className="contact_info">
          <p><a href={`tel:${phone.replace(/[^+\d]/g, '')}`}>{phone}</a></p>
          <Button className="mail" onClick={event => {
            const selection = window.getSelection();
            if (event.detail && selection && !selection.isCollapsed && event.currentTarget.contains(selection.anchorNode)) return;
            onCopy();
          }} aria-label={contact.copy(email)} aria-describedby="copy-feedback">
            <span className="mail_address">{email}</span>
            <span className="copyBtn" aria-hidden="true" />
          </Button>
        </div>
        <p className="copyright">@Copyright 2026. shinwoojae All rights reserved.</p>
      </div>
      <div id="copy-feedback" className="copy_feedback" role="status" aria-live="polite">
        {copyStatus && contact[copyStatus]}
        {copyStatus === 'error' && <span>{email}</span>}
      </div>
    </section>
  );
}
