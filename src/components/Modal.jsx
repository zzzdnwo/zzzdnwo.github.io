import { useRef } from 'react';
import '../assets/scss/modal.scss';
import useDialog from '../hooks/useDialog';
import Button from './Button';

export default function Modal({ isOpen, onClose, children, project }) {
  const contentRef = useRef(null);
  const dialogRef = useDialog({ isOpen, onClose, initialFocusRef: contentRef });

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
        <div className="modal_content" ref={contentRef} tabIndex={-1}>
          <header className={`detail_header ${project?.file || 'default'}`}>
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
          <div className="modal_body">{children}</div>
        </div>
        <div className="modal_snb">
          <Button className="btn_modalClose" onClick={onClose}>모달 닫기</Button>
          {project?.goUrl && (
            <div className="btnWrap">
              <Button
                className="btn_modalGo"
                aria-label={`${project.title} 사이트 열기 (새 탭)`}
                onClick={onClose}
                href={project.goUrl}
                target="_blank"
              >
                사이트 열기
              </Button>
              <p className="btn_text">링크 이동</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
