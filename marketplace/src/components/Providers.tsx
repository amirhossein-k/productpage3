'use client';

import { SessionProvider } from 'next-auth/react';
import Navbar from './Navbar';

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <SessionProvider>
      <div className="relative min-h-screen">
        {/* Background Effects */}
        <div className="fixed inset-0 cyber-grid pointer-events-none z-0"></div>
        <div 
          className="fixed inset-0 z-0"
          style={{
            background: `
              radial-gradient(circle at 50% -20%, rgba(30, 90, 220, 0.22), transparent 55%),
              radial-gradient(circle at 15% 40%, rgba(0, 200, 255, 0.08), transparent 40%),
              radial-gradient(circle at 85% 70%, rgba(140, 30, 220, 0.1), transparent 45%),
              radial-gradient(circle at 50% 120%, rgba(30, 80, 200, 0.15), transparent 50%)
            `,
            backgroundAttachment: 'fixed',
          }}
        ></div>
        
        {/* Content */}
        <div className="relative z-10">
          <Navbar />
          <main>{children}</main>
        </div>
      </div>
    </SessionProvider>
  );
}
