// Export all custom hooks for easy importing

export { 
  useApi, 
  useGet, 
  usePost, 
  usePut, 
  useDelete, 
  usePatch 
} from './useApi';

// Animation hooks
export { useAnimatedNumber } from './useAnimatedNumber';
export { usePageTransition } from './usePageTransition';

// Re-export context hooks for convenience
export { useTheme } from '../contexts/ThemeContext';
export { useSidebar } from '../contexts/SidebarContext';
export { useAuth, ProtectedRoute } from './useAuth';
