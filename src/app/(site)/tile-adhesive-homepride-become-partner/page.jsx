import BecomePartnerForm from '@/views/NavBar/JointUs/BecomePartnerForm';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/tile-adhesive-homepride-become-partner', { title: 'Become a Partner | Home Pride' });
}

export default function BecomePartnerPage() {
  return <BecomePartnerForm />;
}
