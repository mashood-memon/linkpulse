import { prisma } from '@/lib/db';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export default async function StatsPage({ params }: { params: Promise<{ code: string }> }) {
  const { code } = await params;

  const link = await prisma.link.findUnique({
    where: { code },
    include: {
      _count: {
        select: { clicks: true }
      }
    }
  });

  if (!link) {
    notFound();
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-24 bg-gray-50 text-black">
      <div className="max-w-xl w-full bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center">
        <h1 className="text-3xl font-bold mb-2 text-gray-800">Link Statistics</h1>
        <p className="text-gray-500 mb-8">Performance metrics for your shortened URL</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="bg-blue-50 p-6 rounded-xl border border-blue-100">
            <h3 className="text-blue-600 font-semibold mb-2">Total Clicks</h3>
            <p className="text-5xl font-bold text-blue-700">{link._count.clicks}</p>
          </div>
          
          <div className="bg-purple-50 p-6 rounded-xl border border-purple-100 flex flex-col justify-center">
            <h3 className="text-purple-600 font-semibold mb-2">Created At</h3>
            <p className="text-lg font-medium text-purple-700">
              {new Date(link.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>

        <div className="space-y-4 text-left border-t border-gray-200 pt-6">
          <div>
            <span className="font-semibold text-gray-600 block mb-1">Original URL:</span>
            <a href={link.url} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline break-all">
              {link.url}
            </a>
          </div>
          <div>
            <span className="font-semibold text-gray-600 block mb-1">Shortcode:</span>
            <span className="inline-block bg-gray-100 text-gray-800 px-3 py-1 rounded font-mono">
              {link.code}
            </span>
          </div>
        </div>

        <div className="mt-10">
          <Link href="/" className="text-blue-600 hover:underline font-medium">
            ← Back to Home
          </Link>
        </div>
      </div>
    </div>
  );
}
