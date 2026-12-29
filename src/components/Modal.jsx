import { useRef } from 'react';
import '../assets/scss/modal.scss';
import useDialog from '../hooks/useDialog';
import { useLocale } from '../locales/LocaleContext';
import Button from './Button';

export default function Modal({ isOpen, onClose, children, project }) {
  // 열자마자 방향키와 PageDown으로 읽을 수 있도록 스크롤되는 본문에 포커스를 둔다.
  const bodyRef = useRef(null);
  const messages = useLocale().messages.project;
  const dialogRef = useDialog({ isOpen, onClose, initialFocusRef: bodyRef });

  if (!isOpen) return null;

  function closeOnBackdrop(event) {
    if (event.target === event.currentTarget) onClose();
  }

  return (
    <div
      ref={dialogRef}
      className="modal_overlay"
      onMouseDown={closeOnBackdrop}
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
    >
      <div className="modal_wrapper" onMouseDown={closeOnBackdrop}>
        <div className="modal_content">
          <header className={`detail_header ${project?.id || 'default'}`}>
            <div className="project_tag">
              {project?.tag?.map(tag => <span key={tag} className="tag_item">{tag}</span>)}
            </div>
            <h1 id="project-modal-title" className="project_title">{project?.title}</h1>
            <div className="project_info">
              <p className="info_period">{project?.period}</p>
              <p className="info_divide">|</p>
              <p className="info_member">{project?.member}</p>
            </div>
          </header>
          <div className="modal_body" ref={bodyRef} tabIndex={-1}>{children}</div>
        </div>
        <div className="modal_snb">
          <Button className="btn_modalClose" onClick={onClose}>{messages.close}</Button>
          {project?.goUrl && (
            <div className="btnWrap">
              <Button
                className="btn_modalGo"
                aria-label={messages.openSite(project.title)}
                onClick={onClose}
                href={project.goUrl}
                target="_blank"
              >
                {messages.site}
              </Button>
              <p className="btn_text">{messages.link}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
