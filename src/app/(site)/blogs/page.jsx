import { permanentRedirect } from 'next/navigation';

export const revalidate = 86400;

export default function BlogsRedirectPage() {
  permanentRedirect('/tile-adhesive-latest-product-trending-information');
}
