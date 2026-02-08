# Material-UI Theme Configuration - JAN Admin Dashboard

## Overview
This project includes a comprehensive Material-UI theme configuration with dark/light mode support, custom typography, and a well-organized project structure.

## Project Structure

```
app/
├── lib/
│   ├── theme.ts          # MUI theme configuration
│   └── constants.ts      # App constants and config
├── contexts/
│   ├── ThemeContext.tsx  # Theme provider with toggle
│   └── SidebarContext.tsx # Sidebar state management
├── hooks/
│   └── useApi.ts         # Custom API hook (mock for now)
├── utils/
│   └── mockData.ts       # Mock data for development
├── types/
│   ├── dashboard.ts      # Already exists
│   ├── dashboardTypes.ts # Dashboard stats, KPIs
│   ├── emergencyTypes.ts # Emergency alerts & incidents
│   ├── userTypes.ts      # Users, volunteers, partners
│   ├── notificationTypes.ts # Notification types
│   ├── bannerTypes.ts    # Marketing banner types
│   ├── walletTypes.ts    # Wallet and payment types
│   └── index.ts          # Central export for all types
└── layout.tsx            # Updated with providers
```

## Features

### 1. Theme Configuration
- **Primary Color**: #1976d2 (Blue)
- **Secondary Color**: #dc004e (Red for alerts)
- **Dark/Light Mode**: Automatic system detection with manual toggle
- **Typography**: 
  - Body text: Roboto
  - Headings: Poppins
- **Custom Shadows**: 25 elevation levels
- **Border Radius**: 8px default
- **Spacing**: 8px base unit

### 2. Context Providers

#### ThemeContext
Manages theme mode (light/dark) with persistence.

```tsx
import { useTheme } from '@/app/contexts/ThemeContext';

function MyComponent() {
  const { mode, toggleTheme, setTheme } = useTheme();
  
  return (
    <Button onClick={toggleTheme}>
      Toggle Theme (Current: {mode})
    </Button>
  );
}
```

#### SidebarContext
Manages sidebar open/close state with responsive behavior.

```tsx
import { useSidebar } from '@/app/contexts/SidebarContext';

function MyComponent() {
  const { isOpen, isMobile, toggleSidebar } = useSidebar();
  
  return (
    <Button onClick={toggleSidebar}>
      {isOpen ? 'Close' : 'Open'} Sidebar
    </Button>
  );
}
```

### 3. Custom Hooks

#### useApi
Generic API hook with loading, error, and data states (currently using mock data).

```tsx
import { useGet, usePost } from '@/app/hooks/useApi';

function MyComponent() {
  const { data, loading, error, execute } = useGet('/emergencies');
  
  useEffect(() => {
    execute();
  }, []);
  
  if (loading) return <CircularProgress />;
  if (error) return <Alert severity="error">{error}</Alert>;
  
  return <div>{JSON.stringify(data)}</div>;
}
```

Available hooks:
- `useApi<T>(endpoint, options)` - Generic
- `useGet<T>(endpoint, params)` - GET requests
- `usePost<T>(endpoint)` - POST requests
- `usePut<T>(endpoint)` - PUT requests
- `useDelete<T>(endpoint)` - DELETE requests
- `usePatch<T>(endpoint)` - PATCH requests

### 4. TypeScript Types

All types are fully typed and exported from `@/app/types/index.ts`:

```tsx
import type { 
  Emergency, 
  DashboardStats, 
  User, 
  Payment 
} from '@/app/types';

const stats: DashboardStats = {
  totalUsers: 15234,
  activeEmergencies: 23,
  // ...
};
```

### 5. Mock Data

Development mock data is available in `utils/mockData.ts`:

```tsx
import { 
  mockDashboardStats, 
  mockEmergencies,
  mockGrievances 
} from '@/app/utils/mockData';
```

## Usage Examples

### Creating a Page with Theme

```tsx
'use client';

import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import { useTheme } from '@/app/contexts/ThemeContext';
import { useGet } from '@/app/hooks/useApi';
import type { DashboardStats } from '@/app/types';

export default function DashboardPage() {
  const { mode, toggleTheme } = useTheme();
  const { data, loading } = useGet<DashboardStats>('/dashboard/stats');
  
  return (
    <Box sx={{ p: 3 }}>
      <Button onClick={toggleTheme}>Toggle Theme</Button>
      
      <Card>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            Dashboard Stats
          </Typography>
          {!loading && data && (
            <>
              <Typography>Total Users: {data.totalUsers}</Typography>
              <Typography>Active Emergencies: {data.activeEmergencies}</Typography>
            </>
          )}
        </CardContent>
      </Card>
    </Box>
  );
}
```

### Using Constants

```tsx
import { 
  MENU_ITEMS, 
  STATUS_COLORS, 
  EMERGENCY_PRIORITY 
} from '@/app/lib/constants';

// Navigation
MENU_ITEMS.map(item => (
  <Link key={item.id} href={item.path}>{item.label}</Link>
));

// Status colors
<Chip 
  label="Active" 
  sx={{ bgcolor: STATUS_COLORS.active }} 
/>

// Emergency priority
<Alert severity="error">
  {EMERGENCY_PRIORITY.critical.label}
</Alert>
```

## Component Styling

### Using Theme in Components

```tsx
import { useTheme } from '@mui/material/styles';

function MyComponent() {
  const theme = useTheme();
  
  return (
    <Box sx={{
      p: theme.spacing(3),
      borderRadius: theme.shape.borderRadius,
      bgcolor: theme.palette.background.paper,
      boxShadow: theme.shadows[2],
    }}>
      <Typography 
        variant="h5" 
        sx={{ color: theme.palette.primary.main }}
      >
        Themed Component
      </Typography>
    </Box>
  );
}
```

### Responsive Design

```tsx
import { useMediaQuery, useTheme } from '@mui/material';

function ResponsiveComponent() {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));
  
  return (
    <Box sx={{
      p: { xs: 2, md: 3 },
      flexDirection: { xs: 'column', md: 'row' },
    }}>
      {isMobile ? 'Mobile View' : 'Desktop View'}
    </Box>
  );
}
```

## Color Palette

### Primary Colors
- Main: `#1976d2`
- Light: `#42a5f5`
- Dark: `#1565c0`

### Secondary Colors
- Main: `#dc004e`
- Light: `#ff5983`
- Dark: `#9a0036`

### Status Colors
- Success: `#2e7d32`
- Error: `#d32f2f`
- Warning: `#ed6c02`
- Info: `#0288d1`

## Best Practices

1. **Always use 'use client' directive** for components using context or hooks
2. **Use TypeScript types** from `@/app/types` for type safety
3. **Import constants** instead of hardcoding values
4. **Use theme spacing** instead of fixed pixel values
5. **Use responsive breakpoints** for mobile-first design
6. **Leverage mock data** during development
7. **Keep components modular** and reusable

## Environment Variables

Create a `.env.local` file with:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

## Additional MUI Components

The theme is configured to work with all MUI components:
- Cards, Papers, Dialogs
- Data Tables, Lists
- Forms, Inputs
- Charts (with custom colors in `CHART_COLORS`)
- Navigation (Drawer, AppBar, Tabs)

## Next Steps

1. Install required dependencies:
   ```bash
   npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
   ```

2. Connect real API endpoints by updating `useApi.ts`

3. Create page components using the provided types and hooks

4. Customize theme colors and typography as needed

## Support

For issues or questions, refer to:
- [Material-UI Documentation](https://mui.com)
- [Next.js Documentation](https://nextjs.org/docs)
- Project types in `/app/types`
