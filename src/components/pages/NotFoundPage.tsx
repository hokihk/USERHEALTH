import { Link } from 'react-router-dom';
import { useT } from '@/src/i18n.ts';

export default function NotFoundPage() {
  const t = useT();
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 text-white p-6 text-center">
        <div className="max-w-md">
            <h1 className="text-6xl font-bold mb-4">404</h1>
            <p className="text-slate-400 mb-8">{t.pageNotFound}</p>
            <Link to="/" className="px-6 py-3 bg-blue-600 rounded-full font-semibold hover:bg-blue-700 transition">
                {t.goHome}
            </Link>
        </div>
    </div>
  );
}
