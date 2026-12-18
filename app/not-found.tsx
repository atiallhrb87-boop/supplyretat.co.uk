import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="font-mono text-cyan-400 text-sm font-semibold tracking-wider uppercase mb-2">
        404 &bull; Page Not Found
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mb-4">
        Protocol or Page Not Found
      </h1>
      <p className="text-slate-400 text-sm max-w-md mb-8">
        The research document, batch report, or resource you are looking for has been moved or does not exist.
      </p>
      <Link
        href="/"
        className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-semibold text-xs tracking-wide transition-colors"
      >
        Return to Home
      </Link>
    </div>
  );
}
