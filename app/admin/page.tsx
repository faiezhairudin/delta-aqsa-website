import type { Metadata } from 'next';
import { headers } from 'next/headers';
import { AdminDashboard } from '../../src/components/admin/AdminDashboard';
import { checkAdmin } from '../../src/server/auth';
import { loadTimetable } from '../../src/server/timetable';
import { loadKariah } from '../../src/server/kariah';
import { loadGaleri } from '../../src/server/galeri';
import { loadKelasDibuka } from '../../src/server/kelasDibuka';
import { loadSiaran } from '../../src/server/siaran';
import { loadSurauKariah } from '../../src/server/surauKariah';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'Dashboard Admin — DELTA AQ SAR',
  robots: { index: false, follow: false },
};

const Shell: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="min-h-screen bg-cream flex items-center justify-center p-6">
    <div className="max-w-md w-full rounded-3xl bg-white border border-stone-200 p-8 text-center shadow-sm">
      <img src="/delta-aq-sar-logo-kecil.webp" alt="" className="w-16 h-16 mx-auto object-contain" />
      <h1 className="mt-4 text-2xl font-black text-brand">Dashboard Admin</h1>
      {children}
    </div>
  </div>
);

export default async function AdminPage() {
  const user = checkAdmin(await headers());

  if (!user.email) {
    return (
      <Shell>
        <p className="mt-3 text-stone-600">Log masuk dengan akaun ChatGPT untuk urus siaran surau, ahli kariah, pengumuman, kelas dibuka, galeri dan jadual kelas.</p>
        <a
          href="/signin-with-chatgpt?return_to=%2Fadmin"
          target="_top"
          className="mt-6 inline-block rounded-full bg-brand hover:bg-brand-dark text-white font-bold px-6 py-3"
        >
          Log masuk
        </a>
      </Shell>
    );
  }

  if (!user.allowed) {
    return (
      <Shell>
        <p className="mt-3 text-stone-600">
          Akaun <b>{user.email}</b> belum dibenarkan masuk. Minta pentadbir tambah e-mel ini dalam tetapan laman
          (rahsia <code>ADMIN_EMAILS</code>).
        </p>
        <a href="/signout-with-chatgpt?return_to=%2Fadmin" target="_top" className="mt-6 inline-block text-brand font-bold underline">
          Log keluar
        </a>
      </Shell>
    );
  }

  const [timetable, kariah, galeri, kelasDibuka, siaran, surauKariah] = await Promise.all([
    loadTimetable(),
    loadKariah(),
    loadGaleri(),
    loadKelasDibuka(),
    loadSiaran(),
    loadSurauKariah(),
  ]);
  return <AdminDashboard timetable={timetable} kariah={kariah} galeri={galeri} kelasDibuka={kelasDibuka} siaran={siaran} surauKariah={surauKariah} userName={user.name ?? user.email} />;
}
