import { useEffect, useState } from 'react';
import projectDetails from '../data/projectDetails';
import { ScreenGrid } from './ProjectGallery';
import ImageModal from './ImageModal';

export default function ResumeGallery({ projectId }) {
  const screens = projectDetails[projectId]?.screens;
  const [selectedIndex, setSelectedIndex] = useState(null);
  const isOpen = selectedIndex !== null;

  useEffect(() => {
    if (!isOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = previous; };
  }, [isOpen]);

  if (!screens?.length) return <p>등록된 작업 화면이 없습니다.</p>;
  return (
    <>
      <ScreenGrid screens={screens} onSelect={setSelectedIndex} />
      <ImageModal images={screens} selectedIndex={selectedIndex} setSelectedIndex={setSelectedIndex} />
    </>
  );
}
