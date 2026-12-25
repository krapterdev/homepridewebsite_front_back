import { notFound, permanentRedirect } from 'next/navigation';
import { readCollection } from '@/lib/dataStore';

export const revalidate = 86400;

export default async function LegacyBlogSlugRedirect({ params }) {
  const { slug } = await params;
  const blogs = await readCollection('blogs');
  const blog = blogs.find((b) => b.slug === slug);
  if (!blog) {
    notFound();
  }
  const leafCat =
    String(blog.categorySlug || 'tile-adhesive').split('/').filter(Boolean).pop() || 'tile-adhesive';
  permanentRedirect(`/${leafCat}/${blog.slug}`);
}
