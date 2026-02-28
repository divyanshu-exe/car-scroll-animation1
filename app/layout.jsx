import './globals.css';

export const metadata = {
  title: 'ITZFIZZ — Premium Mobility',
  description: 'Scroll-driven hero section animation — Next.js + Tailwind + GSAP',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
