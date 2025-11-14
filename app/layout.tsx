import { Toaster } from 'sonner';
import './globals.css';

export const metadata = {
  title: 'LogSentinel Test App',
  description: 'Testing LogSentinel Next.js SDK',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        {/* Toast notifications for user feedback */}
        <Toaster position="bottom-right" richColors />
      </body>
    </html>
  );
}
