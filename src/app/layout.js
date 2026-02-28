import { Epilogue } from 'next/font/google';
import './globals.css';

const epilogue = Epilogue({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-epilogue',
});

export const metadata = {
  title: 'QuickHire – Discover more than 5000+ Jobs',
  description:
    'QuickHire is the job portal that searching for new career heights and passionate about startups.',
  keywords: 'jobs, career, hiring, job board, job search',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={epilogue.variable}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
