'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/navbar';
import { Footer } from '@/components/footer';
import { UploadCloud, Clock, CheckCircle, FileText, Trash2, ArrowRight } from 'lucide-react';

const API_URL = 'http://localhost:5000/api';

export default function DashboardPage() {
  const router = useRouter();
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProjects();
  }, []);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${API_URL}/projects`);
      const data = await res.json();
      if (data.success) {
        setProjects(data.data);
      }
    } catch (err) {
      console.error('Failed to fetch projects', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    if (!confirm('Are you sure you want to delete this project?')) return;

    try {
      const res = await fetch(`${API_URL}/projects/${id}`, { method: 'DELETE' });
      if (res.ok) {
        fetchProjects(); // refresh List
      }
    } catch (err) {
      console.error(err);
    }
  };

  // Convert mongoose Date to readable string
  const formatTimeAgo = (dateStr: string) => {
    const dates = new Date(dateStr);
    return dates.toLocaleDateString() + ' ' + dates.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  return (
    <main className="w-full bg-[#111827] min-h-screen flex flex-col">
      <Navbar />
      <div className="flex-1 py-12 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <h1 className="h1 text-[#F9FAFB] mb-2">Welcome Back!</h1>
            <p className="body-lg text-[#D1D5DB]">Create new tailor briefs or manage your existing projects.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
            <Link href="/upload">
              <div className="card rounded-[20px] p-8 h-full hover:shadow-lg hover:border-[#4F46E5] transition-all duration-300 cursor-pointer group bg-[#1F2937]">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 bg-[#4F46E5] rounded-lg flex items-center justify-center group-hover:bg-[#6366F1] transition-colors">
                    <UploadCloud className="w-7 h-7 text-white" strokeWidth={1.5} />
                  </div>
                  <ArrowRight className="w-5 h-5 text-[#A78BFA] group-hover:translate-x-1 transition-transform" />
                </div>
                <h3 className="h3 text-[#F9FAFB] mb-2">Create New Brief</h3>
                <p className="body-sm text-[#D1D5DB]">Upload a design image and generate a complete tailor-ready production brief in seconds.</p>
              </div>
            </Link>

            <div className="card rounded-[20px] p-8 bg-[#1F2937]">
              <div className="space-y-6">
                <div>
                  <p className="caption text-[#9CA3AF] mb-2">Total Projects</p>
                  <p className="text-4xl font-black text-[#F9FAFB]">{loading ? '-' : projects.length}</p>
                </div>
                <div>
                  <p className="caption text-[#9CA3AF] mb-2">System Status</p>
                  <div className="inline-flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
                    <span className="text-sm font-bold text-[#10B981]">All systems operational</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-6">
            <h2 className="h2 text-[#F9FAFB] mb-2">Recent Projects</h2>
            <p className="body-sm text-[#D1D5DB]">View and manage your recent tailor briefs</p>
          </div>

          {loading ? (
            <div className="text-center py-10 text-[#9CA3AF] animate-pulse">Loading projects...</div>
          ) : projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project) => (
                <div key={project._id} onClick={() => router.push(`/results?id=${project._id}`)} className="card rounded-[16px] p-5 flex flex-col gap-4 hover:shadow-lg transition-all duration-300 group cursor-pointer bg-[#1F2937] border-[#374151] hover:border-[#4F46E5]/40">
                  <div className="w-full h-48 rounded-[12px] opacity-80 group-hover:opacity-100 transition-opacity bg-cover bg-center" style={{ backgroundImage: `url(http://localhost:5000${project.originalImage})` }} />
                  <div className="flex-1 space-y-2">
                    <h4 className="h4 text-[#F9FAFB] group-hover:text-[#4F46E5] transition-colors">{project.name || 'Untitled Design'}</h4>
                    <p className="caption text-[#9CA3AF]">{formatTimeAgo(project.createdAt)}</p>
                    <div className="flex items-center gap-2 pt-2">
                      {project.status === 'completed' && (
                        <><CheckCircle className="w-4 h-4 text-[#10B981]" /><span className="text-xs font-semibold text-[#065F46] bg-[#D1FAE5] px-2 py-1 rounded-full">Completed</span></>
                      )}
                      {project.status === 'processing' && (
                        <><Clock className="w-4 h-4 text-[#F59E0B]" /><span className="text-xs font-semibold text-[#92400E] bg-[#FEF3C7] px-2 py-1 rounded-full">Processing</span></>
                      )}
                    </div>
                  </div>
                  <div className="flex gap-2 pt-4 border-t border-[#374151]">
                    <button onClick={(e) => { e.stopPropagation(); router.push(`/export?id=${project._id}`); }} className="flex-1 btn-secondary h-9 text-sm flex items-center justify-center gap-2">
                      <FileText className="w-4 h-4" /> Export PDF
                    </button>
                    <button onClick={(e) => handleDelete(e, project._id)} className="w-10 h-9 btn-secondary flex items-center justify-center hover:bg-red-900/20 hover:border-red-900 border-[#374151]">
                      <Trash2 className="w-4 h-4 text-[#EF4444]" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="card rounded-[20px] p-12 text-center bg-[#1F2937]">
              <Clock className="w-12 h-12 text-[#9CA3AF] mx-auto mb-4 opacity-50" />
              <p className="body-lg text-[#9CA3AF]">No projects yet. Create your first tailor brief!</p>
              <Link href="/upload" className="btn-primary mt-6 inline-flex items-center gap-2">Get Started <ArrowRight className="w-4 h-4" /></Link>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </main>
  );
}
