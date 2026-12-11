import { ImageResponse } from 'next/og';
import { getProjectBySlug, projects } from '@/data/projects';
import { profile } from '@/data/profile';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Project preview';

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  const title = project?.title ?? 'Project';
  const tagline = project?.tagline ?? '';
  const accent = project?.accentColor ?? '#087BFF';

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: 'linear-gradient(135deg, #050914 0%, #0A1224 100%)',
          color: '#F4F7FF',
          fontFamily: 'sans-serif',
          borderLeft: `16px solid ${accent}`,
        }}
      >
        <div style={{ fontSize: 28, color: '#4da3ff', display: 'flex' }}>Project</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 72, fontWeight: 800, lineHeight: 1.1, display: 'flex' }}>{title}</div>
          <div style={{ fontSize: 34, color: '#12D8F5', marginTop: 20, display: 'flex' }}>{tagline}</div>
        </div>
        <div style={{ fontSize: 30, color: '#A8B5CB', display: 'flex' }}>{profile.name}</div>
      </div>
    ),
    size,
  );
}
