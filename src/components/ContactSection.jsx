import { useEffect, useState } from 'react';
import { email, phone } from '../data/contact';
import Button from './Button';

const copyMessages = {
  success: '메일 주소를 복사했습니다.',
  error: '메일 주소를 복사하지 못했습니다. 직접 복사해 주세요.',
};

export default function ContactSection({ contactRef, copyStatus, onCopy }) {
  const [loadBackground, setLoadBackground] = useState(false);

  useEffect(() => {
    if (!window.IntersectionObserver) {
      setLoadBackground(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setLoadBackground(true);
      observer.disconnect();
    }, { rootMargin: '600px 0px' });
    observer.observe(contactRef.current);
    return () => observer.disconnect();
  }, [contactRef]);

  return (
    <section className={loadBackground ? 'contact with_background' : 'contact'} ref={contactRef}>
      <div className="contact_contents">
        <h3>Contact</h3>
        <div className="contact_info">
          <p>{phone}</p>
          <Button className="mail" onClick={event => {
            const selection = window.getSelection();
            if (event.detail && selection && !selection.isCollapsed && event.currentTarget.contains(selection.anchorNode)) return;
            onCopy();
          }} aria-label="연락처 이메일 복사" aria-describedby="copy-feedback">
            <span className="mail_address">{email}</span>
            <span className="copyBtn" aria-hidden="true" />
          </Button>
        </div>
        <h5 className="copyright">@Copyright 2026. shinwoojae All rights reserved.</h5>
      </div>
      <div id="copy-feedback" className="copy_feedback" role="status" aria-live="polite">
        {copyMessages[copyStatus]}
        {copyStatus === 'error' && <span>{email}</span>}
      </div>
    </section>
  );
}
