import Link from 'next/link';
import { notFound } from 'next/navigation';
import { readCollection } from '@/lib/dataStore';

export const revalidate = 86400;

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const projects = await readCollection('projects');
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Project Not Found | Home Pride' };
  return {
    title: project.seo?.title || `${project.name} | Home Pride Projects`,
    description: project.seo?.description || project.description || '',
    openGraph: {
      title: project.seo?.title || project.name,
      description: project.seo?.description || project.description || '',
      images: project.image ? [project.image] : undefined,
    },
  };
}

export default async function ProjectDetailPage({ params }) {
  const { slug } = await params;
  const projects = await readCollection('projects');
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <section style={{ padding: '48px 20px 72px', maxWidth: '960px', margin: '0 auto' }}>
      <div style={{ marginBottom: '20px', fontSize: '14px', color: '#666' }}>
        <Link href="/" style={{ color: '#e31e24', textDecoration: 'none' }}>Home</Link>
        {' / '}
        <Link href="/projects" style={{ color: '#e31e24', textDecoration: 'none' }}>Projects</Link>
        {' / '}
        <span>{project.name}</span>
      </div>

      <span style={{ color: '#e31e24', fontWeight: 700, fontSize: '13px', textTransform: 'uppercase' }}>
        {project.category || 'Project'} {project.location ? `• ${project.location}` : ''}
      </span>
      <h1 style={{ fontSize: 'clamp(26px, 4vw, 38px)', margin: '8px 0 20px', color: '#111' }}>
        {project.name}
      </h1>

      <img
        src={project.image}
        alt={project.alt || project.name}
        style={{ width: '100%', maxHeight: '460px', objectFit: 'cover', borderRadius: '10px', marginBottom: '24px' }}
       loading="lazy" decoding="async"/>

      <p style={{ fontSize: '17px', lineHeight: 1.75, color: '#333' }}>
        {project.description || `${project.name} completed using Home Pride tile adhesive and construction chemical systems.`}
      </p>
    </section>
  );
}
