import projectDetails from '../data/projectDetails';
import ProjectGallery from './ProjectGallery';

export default function ResumeGallery({ projectId }) {
  const screens = projectDetails[projectId]?.screens;
  if (!screens?.length) return <p>등록된 작업 화면이 없습니다.</p>;
  return <ProjectGallery screens={screens} />;
}
