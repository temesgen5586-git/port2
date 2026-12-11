import { ImageResponse } from 'next/og';
import { profile } from '@/data/profile';

export const alt = `${profile.name}: ${profile.title}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 80, background: 'linear-gradient(135deg, #050914 0%, #0A1224 55%, #2a1070 100%)', color: '#F4F7FF', fontFamily: 'sans-serif' }}>
        <div style={{ fontSize: 30, color: '#12D8F5', display: 'flex' }}>Portfolio</div>
        <div style={{ fontSize: 92, fontWeight: 800, marginTop: 16, display: 'flex' }}>{profile.name}</div>
        <div style={{ fontSize: 40, color: '#4da3ff', marginTop: 16, display: 'flex' }}>{profile.title}</div>
        <div style={{ fontSize: 28, color: '#A8B5CB', marginTop: 40, display: 'flex' }}>{profile.tagline}</div>
      </div>
    ),
    size,
  );
}
