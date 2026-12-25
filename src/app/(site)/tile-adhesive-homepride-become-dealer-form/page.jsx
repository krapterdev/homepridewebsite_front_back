import BecomeDealerForm from '@/views/NavBar/JointUs/BecomeDealerForm';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/tile-adhesive-homepride-become-dealer-form', { title: 'Become a Dealer | Home Pride' });
}

export default function BecomeDealerPage() {
  return <BecomeDealerForm />;
}
