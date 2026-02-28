import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="bg-[#202430] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-1">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-[#4640DE] rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5">
                  <path d="M20 7H4a2 2 0 00-2 2v6a2 2 0 002 2h16a2 2 0 002-2V9a2 2 0 00-2-2z" />
                  <path d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2" />
                </svg>
              </div>
              <span className="text-xl font-bold">QuickHire</span>
            </Link>
            <p className="text-[#9199A3] text-sm leading-relaxed">
              Great platform for the job seeker that searching for new career heights and passionate about startups.
            </p>
          </div>

          {/* About */}
          <div>
            <h4 className="font-semibold text-sm mb-4">About</h4>
            <ul className="space-y-3">
              {['Companies', 'Pricing', 'Terms', 'Advice', 'Privacy Policy'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-[#9199A3] text-sm hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Resources</h4>
            <ul className="space-y-3">
              {['Help Docs', 'Guide', 'Updates', 'Contact Us'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-[#9199A3] text-sm hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="font-semibold text-sm mb-4">Get job notifications</h4>
            <p className="text-[#9199A3] text-sm mb-4">
              The latest job news, articles, sent to your inbox weekly.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Email Address"
                className="flex-1 bg-white text-[#25324B] text-sm px-3 py-2 rounded min-w-0 outline-none"
              />
              <button className="bg-[#4640DE] hover:bg-[#3830c2] text-white text-sm font-semibold px-4 py-2 rounded whitespace-nowrap transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-[#3D3F4E] pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#9199A3] text-sm">
            © {new Date().getFullYear()} QuickHire. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {['Facebook', 'Instagram', 'Twitter', 'LinkedIn'].map((s) => (
              <Link key={s} href="#" className="text-[#9199A3] hover:text-white transition-colors" aria-label={s}>
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="10" opacity="0.2" />
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18c-4.418 0-8-3.582-8-8s3.582-8 8-8 8 3.582 8 8-3.582 8-8 8z" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
