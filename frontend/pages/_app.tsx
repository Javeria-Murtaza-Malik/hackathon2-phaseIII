import '../src/styles/globals.css';
import React from 'react';
import type { AppProps } from 'next/app';
import { AuthProvider } from '../src/services/auth';

const MyApp: React.FC<AppProps> = ({ Component, pageProps }) => {
  return (
    <AuthProvider>
      {/* Tailwind Global Wrapper:
        - min-h-screen: Ensures the background covers the full page height.
        - bg-gray-50: A clean, off-white background.
        - font-sans: Uses the standard system sans-serif stack.
        - selection: Customizes the highlight color for the whole app.
      */}
      <div className="min-h-screen bg-gray-50 text-gray-900 antialiased selection:bg-blue-100 selection:text-blue-700">

        {/* Main Content Area */}
        <main className="relative">
          <Component {...pageProps} />
        </main>

        {/* Minimalist Tailwind Footer */}
        <footer className="py-8 flex flex-col items-center justify-center space-y-1.5">
          <div className="h-px w-12 bg-gray-200 mb-1.5"></div>
          <p className="text-[9px] font-medium uppercase tracking-wider text-gray-400">
            TaskFlow Pro Productivity Suite
          </p>
          <p className="text-[8px] text-gray-300">
            Advanced Task Management Platform
          </p>
        </footer>
      </div>
    </AuthProvider>
  );
};

export default MyApp;