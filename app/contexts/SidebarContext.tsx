'use client';

import React, { createContext, useContext, useState, useMemo, ReactNode, useCallback, useEffect } from 'react';
import { useMediaQuery, useTheme } from '@mui/material';
import { STORAGE_KEYS, SIDEBAR_CONFIG } from '../lib/constants';

interface SidebarContextType {
  isOpen: boolean;
  isMobile: boolean;
  toggleSidebar: () => void;
  openSidebar: () => void;
  closeSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined);

interface SidebarProviderProps {
  children: ReactNode;
}

export function SidebarProvider({ children }: SidebarProviderProps) {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down(SIDEBAR_CONFIG.mobileBreakpoint));
  
  const [mounted, setMounted] = useState(false);
  const [isOpen, setIsOpen] = useState(true); // Default to open

  // Initialize state from localStorage on client side
  useEffect(() => {
    const savedState = localStorage.getItem(STORAGE_KEYS.sidebarOpen);
    if (savedState !== null) {
      setIsOpen(savedState === 'true');
    }
    setMounted(true);
  }, []);

  const toggleSidebar = useCallback(() => {
    setIsOpen((prev) => {
      const newState = !prev;
      localStorage.setItem(STORAGE_KEYS.sidebarOpen, String(newState));
      return newState;
    });
  }, []);

  const openSidebar = useCallback(() => {
    setIsOpen(true);
    localStorage.setItem(STORAGE_KEYS.sidebarOpen, 'true');
  }, []);

  const closeSidebar = useCallback(() => {
    setIsOpen(false);
    localStorage.setItem(STORAGE_KEYS.sidebarOpen, 'false');
  }, []);

  const setSidebarOpen = useCallback((open: boolean) => {
    setIsOpen(open);
    localStorage.setItem(STORAGE_KEYS.sidebarOpen, String(open));
  }, []);

  const value = useMemo(
    () => ({
      isOpen: mounted ? isOpen : true,
      isMobile,
      toggleSidebar,
      openSidebar,
      closeSidebar,
      setSidebarOpen,
    }),
    [isOpen, isMobile, mounted, toggleSidebar, openSidebar, closeSidebar, setSidebarOpen]
  );

  return (
    <SidebarContext.Provider value={value}>
      {children}
    </SidebarContext.Provider>
  );
}

export function useSidebar() {
  const context = useContext(SidebarContext);
  if (context === undefined) {
    throw new Error('useSidebar must be used within a SidebarProvider');
  }
  return context;
}
