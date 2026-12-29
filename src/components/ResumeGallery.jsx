import { useLocale } from '../locales/LocaleContext';
import ProjectGallery from './ProjectGallery';

export default function ResumeGallery({ detail }) {
  const { gallery } = useLocale().messages;
  if (!detail?.screens?.length) return <p>{gallery.empty}</p>;
  return <ProjectGallery screens={detail.screens} />;
}
