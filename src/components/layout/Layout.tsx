import React from 'react';
import Header from './Header';
import Footer from './Footer';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col w-full selection:bg-neon-green selection:text-rich-black overflow-x-hidden">
      <Header />
      <main className="w-full flex-1 flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
};


export default Layout;
