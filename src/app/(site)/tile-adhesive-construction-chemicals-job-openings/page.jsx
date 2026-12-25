import ApplyingJobForm from '@/views/NavBar/JointUs/ApplyingJobForm';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/tile-adhesive-construction-chemicals-job-openings', { title: 'Job Openings | Home Pride' });
}

export default function ApplyingJobPage() {
  return <ApplyingJobForm />;
}
