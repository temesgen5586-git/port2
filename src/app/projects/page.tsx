import type { Metadata } from 'next';
import { ProjectGallery } from '@/components/projects/ProjectGallery';
import { PageHeader } from '@/components/ui/PageHeader';

export const metadata: Metadata = { title: 'Projects', description: 'Selected projects: ExamSystem, Abie Garage, RestoDelight and Transport Management.', alternates: { canonical: '/projects' } };

export default function ProjectsPage() {
  return (
    <>
      <PageHeader eyebrow="Selected work" title={<>Projects I&apos;ve <span className="gradient-text">built</span></>} description="Full-stack applications with React, Node.js and Express. Filter by category and open any project for details." />
      <div className="page-wrap py-6 sm:py-8"><ProjectGallery /></div>
    </>
  );
}
