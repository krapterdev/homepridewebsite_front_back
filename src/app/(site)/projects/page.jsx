import Link from 'next/link';
import { readCollection } from '@/lib/dataStore';
import { buildPageMetadata } from '@/lib/seoHelper';

export const revalidate = 86400;

export async function generateMetadata() {
  return buildPageMetadata('/projects', {
    title: 'Projects | Home Pride',
    description: 'Explore government, institutional, healthcare, and commercial projects completed with Home Pride.',
  });
}

export default async function ProjectsPage() {
  const projects = await readCollection('projects');

  return (
    <section style={{ padding: '60px 20px', maxWidth: '1240px', margin: '0 auto' }}>
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <p style={{ color: '#e31e24', fontWeight: 700, letterSpacing: '0.12em', fontSize: '13px', textTransform: 'uppercase' }}>
          OUR PROJECTS
        </p>
        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', margin: '8px 0 12px', color: '#111' }}>
          Trusted Across Landmark Projects
        </h1>
        <div style={{ width: '64px', height: '3px', background: '#e31e24', margin: '0 auto' }} />
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: '24px',
        }}
      >
        {projects.map((project) => (
          <Link
            key={project.id || project.slug}
            href={`/projects/${project.slug}`}
            style={{
              textDecoration: 'none',
              color: '#111',
              background: '#fff',
              borderRadius: '10px',
              overflow: 'hidden',
              boxShadow: '0 6px 24px rgba(0,0,0,0.08)',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <img
              src={project.image}
              alt={project.alt || project.name}
              style={{ width: '100%', height: '210px', objectFit: 'cover', display: 'block' }}
             loading="lazy" decoding="async"/>
            <div style={{ padding: '18px' }}>
              <span style={{ fontSize: '12px', color: '#e31e24', fontWeight: 700, textTransform: 'uppercase' }}>
                {project.category || 'Project'} {project.location ? `• ${project.location}` : ''}
              </span>
              <h2 style={{ fontSize: '18px', margin: '6px 0 8px' }}>{project.name}</h2>
              {project.description && (
                <p style={{ fontSize: '14px', color: '#555', lineHeight: 1.5, margin: 0 }}>{project.description}</p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
