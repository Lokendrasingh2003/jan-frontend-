'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import MainLayout from './MainLayout';

interface ConditionalLayoutProps {
  children: ReactNode;
}

export function ConditionalLayout({ children }: ConditionalLayoutProps) {
  const pathname = usePathname();
  
  // Don't wrap login page in MainLayout
  if (pathname === '/login') {
    return <>{children}</>;
  }
  
  // Wrap all other pages in MainLayout
  return <MainLayout>{children}</MainLayout>;
}
