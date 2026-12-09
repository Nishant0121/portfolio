import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';

export function Layout() {
  return (
    <div className="min-h-screen flex flex-col bg-[#151312] text-white transition-colors font-sans">
      <Navbar />
      <main className="flex-1 flex flex-col min-h-0 w-full">
        <Outlet />
      </main>
    </div>
  );
}
