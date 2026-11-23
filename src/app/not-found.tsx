import Link from 'next/link';

export const metadata = {
  title: 'Page Not Found',
  description: 'The page you are looking for does not exist on the IRONEX website.',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="bg-[#07101A] py-28 lg:py-36 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute left-[8%] top-0 bottom-0 w-px bg-white/[0.04]" />
        <div className="absolute left-[33%] top-0 bottom-0 w-px bg-white/[0.04]" />
        <div className="absolute left-[58%] top-0 bottom-0 w-px bg-white/[0.04]" />
        <div className="absolute left-[83%] top-0 bottom-0 w-px bg-white/[0.04]" />
      </div>
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 relative z-10">
        <span className="eyebrow block mb-6">Error 404</span>
        <h1 className="heading-editorial text-[#F4F1EA] max-w-4xl">
          This Page Does Not<br />Exist. The Work Does.
        </h1>
        <p className="text-sm text-[#F4F1EA]/45 mt-6 max-w-xl font-body">
          The address you followed is not part of the IRONEX site. Use the navigation below, or
          return to the homepage.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Link
            href="/"
            className="bg-[#C66B45] text-[#F4F1EA] font-bold text-[11px] uppercase tracking-[0.15em] px-8 py-4 hover:bg-[#D47B55] transition-colors text-center"
          >
            Back To Homepage
          </Link>
          <Link
            href="/capabilities"
            className="border border-[#F4F1EA]/20 text-[#F4F1EA]/70 font-bold text-[11px] uppercase tracking-[0.15em] px-8 py-4 hover:border-[#C66B45] hover:text-[#C66B45] transition-all text-center"
          >
            View Capabilities
          </Link>
        </div>
      </div>
    </section>
  );
}
