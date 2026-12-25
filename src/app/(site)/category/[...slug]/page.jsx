import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';
import BlogsView from '@/components/Blogs/BlogsView';

export const revalidate = 86400;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const catPath = (slug || []).map(decodeURIComponent).join('/').replace(/^\/+|\/+$/g, '');
  const blogCategories = await readCollection('blogCategories').catch(() => []);
  const cat = blogCategories.find(
    (c) => c.slug === catPath || c.slug.split('/').pop() === catPath
  );
  const title = cat?.name || catPath.split('/').pop()?.replace(/-/g, ' ') || 'Blog Category';

  return buildPageMetadata(`/category/${catPath}`, {
    title: `${title} | Blogs | Home Pride`,
    description: cat?.description || `Read articles under ${title} from Home Pride.`,
  });
}

export default async function BlogCategoryPage({ params }) {
  const { slug } = await params;
  const catPath = (slug || []).map(decodeURIComponent).join('/').replace(/^\/+|\/+$/g, '');

  const [blogs, blogCategories] = await Promise.all([
    readCollection('blogs'),
    readCollection('blogCategories').catch(() => []),
  ]);

  const cat = blogCategories.find(
    (c) => c.slug === catPath || c.slug.split('/').pop() === catPath
  );

  const matchingBlogs = blogs.filter((b) => {
    const cats = Array.isArray(b.categories) ? b.categories : [];
    const matchesArray = cats.some(
      (c) =>
        c.slug === catPath ||
        c.slug?.startsWith(`${catPath}/`) ||
        c.slug?.split('/').pop() === catPath
    );
    const matchesPrimary =
      b.categorySlug === catPath ||
      b.categorySlug?.startsWith(`${catPath}/`) ||
      b.categorySlug?.split('/').pop() === catPath;
    return matchesArray || matchesPrimary;
  });

  const catTitle =
    cat?.name || catPath.split('/').pop()?.replace(/-/g, ' ') || 'Blog Category';

  return (
    <BlogsView
      blogs={matchingBlogs}
      allBlogs={blogs}
      categoryTitle={catTitle}
      categoryDescription={cat?.description || ''}
    />
  );
}
