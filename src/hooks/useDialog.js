import { useEffect, useRef } from 'react';
import registerDialog from '../utils/dialogHistory';

const focusableSelector = 'button:not([disabled]), video[controls], a[href], [tabindex]:not([tabindex="-1"])';

function trapTab(event, dialog, initialFocus) {
  const elements = Array.from(dialog.querySelectorAll(focusableSelector))
    .filter(el => !el.closest('[hidden]') && el.checkVisibility?.() !== false);
  if (!elements.length) return;

  const active = document.activeElement;
  const first = elements[0];
  const last = elements[elements.length - 1];
  const atEdge = event.shiftKey ? active === first : active === last;
  if (atEdge || active === initialFocus || !dialog.contains(active)) {
    event.preventDefault();
    (event.shiftKey ? last : first).focus();
  }
}

export default function useDialog({ isOpen, onClose, initialFocusRef, onKeyDown, capture = false }) {
  const dialogRef = useRef(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  // 모바일의 뒤로가기로도 페이지를 벗어나지 않고 대화상자를 닫는다.
  useEffect(() => {
    if (!isOpen) return;
    return registerDialog(() => onCloseRef.current());
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    const previousFocus = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    // 상세 위에 열린 확대 화면은 바깥 모달의 스크롤 잠금을 유지합니다.
    const ownsScrollLock = !dialog.parentElement.closest('[role="dialog"]');
    if (ownsScrollLock) document.body.style.overflow = 'hidden';
    const target = initialFocusRef?.current ?? dialog.querySelector(focusableSelector);
    target?.focus();

    return () => {
      if (ownsScrollLock) document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [isOpen, initialFocusRef]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;

    function handleKey(event) {
      if (dialog.querySelector('[role="dialog"]')) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        event.stopPropagation();
        onClose();
      } else if (event.key === 'Tab') {
        trapTab(event, dialog, initialFocusRef?.current);
      } else {
        onKeyDown?.(event);
      }
    }

    document.addEventListener('keydown', handleKey, capture);
    return () => document.removeEventListener('keydown', handleKey, capture);
  }, [isOpen, onClose, initialFocusRef, onKeyDown, capture]);

  return dialogRef;
}
