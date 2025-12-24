import { useState, type ReactNode } from 'react';
import Sidebar from './Sidebar';
import Header from './Header';

interface LayoutProps {
  children: ReactNode;
  title?: string;
}

export default function Layout({ children, title }: LayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="flex">
        {/* Sidebar */}
        <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />

        {/* Main content */}
        <div className="flex-1 flex flex-col min-h-screen lg:ml-0">
          <Header title={title} onMenuClick={() => setSidebarOpen(true)} />

          <main className="flex-1 p-4 sm:p-6">
            {children}
          </main>

          {/* Footer */}
          <footer className="py-4 px-6 text-center text-sm text-gray-500 border-t border-gray-200">
            © 2024 COVID-19 Healthcare System. All rights reserved.
          </footer>
        </div>
      </div>
    </div>
  );
}
