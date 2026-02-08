# Layout System Documentation

## Overview
The Admin Dashboard features a comprehensive, responsive layout system with a collapsible sidebar, top navigation bar, and main content area. Built with Material-UI and fully responsive across all devices.

## Components

### 1. Sidebar (`/app/components/Layout/Sidebar.tsx`)

A beautiful, collapsible sidebar with smooth animations and transitions.

#### Features:
- ✅ **Responsive Design**: Drawer on mobile, permanent on desktop
- ✅ **Collapsible**: Expands to 280px, collapses to 64px
- ✅ **Smooth Animations**: Beautiful hover effects and transitions
- ✅ **Active State Highlighting**: Visual feedback for current page
- ✅ **Nested Menu Support**: Ready for sub-menus
- ✅ **Badge Support**: Shows urgent/new indicators
- ✅ **Beautiful Scrollbar**: Custom styled scrollbar

#### Menu Items:
- Dashboard (DashboardIcon)
- Emergencies (LocalHospitalIcon) - with "urgent" badge
- QR Alerts (QrCode2Icon)
- Grievances (ReportProblemIcon)
- Partners (BusinessIcon)
- Payments & Wallet (AccountBalanceWalletIcon)
- Banners (CampaignIcon)
- Reports (AssessmentIcon)

#### Usage:
```tsx
import { Sidebar } from '@/app/components/Layout';

<Sidebar 
  collapsed={false} 
  onToggleCollapse={() => setCollapsed(!collapsed)} 
/>
```

#### Customization:
To add new menu items, edit the `menuItems` array in Sidebar.tsx:
```tsx
const menuItems: MenuItem[] = [
  {
    id: 'my-item',
    label: 'My Item',
    path: '/my-path',
    icon: <MyIcon />,
    badge: 'new', // Optional
    children: [ /* for nested menus */ ]
  },
  // ...
];
```

### 2. TopBar (`/app/components/Layout/TopBar.tsx`)

A feature-rich top navigation bar with search, notifications, theme toggle, and user menu.

#### Features:
- ✅ **App Branding**: "JAN Admin Panel" title
- ✅ **Breadcrumb Navigation**: Auto-generated from route
- ✅ **Search Bar**: Functional search input (desktop only)
- ✅ **Notification Bell**: Badge with unread count
- ✅ **Theme Toggle**: Switch between light/dark mode
- ✅ **Profile Dropdown**: Profile, Settings, Logout

#### Notification System:
Displays recent notifications with:
- Notification type icons
- Titles and descriptions
- "View All" link
- Real-time badge count

#### Profile Menu:
- Profile - View/edit profile
- Settings - App settings
- Logout - Sign out (red color)

#### Usage:
```tsx
import { TopBar } from '@/app/components/Layout';

<TopBar sidebarCollapsed={false} />
```

### 3. MainLayout (`/app/components/Layout/MainLayout.tsx`)

The main layout wrapper that combines Sidebar, TopBar, and content area.

#### Features:
- ✅ **Responsive Layout**: Adapts to screen size
- ✅ **Smooth Transitions**: Animated sidebar toggle
- ✅ **Footer**: Copyright and links
- ✅ **Content Container**: Proper spacing and padding
- ✅ **Flexible Height**: Full-screen layout

#### Usage:
```tsx
import { MainLayout } from '@/app/components/Layout';

export default function MyPage() {
  return (
    <MainLayout>
      <YourPageContent />
    </MainLayout>
  );
}
```

Or in your root layout:
```tsx
// app/layout.tsx
import AdminLayout from './components/AdminLayout'; // Re-exports MainLayout

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ThemeProvider>
          <SidebarProvider>
            <AdminLayout>
              {children}
            </AdminLayout>
          </SidebarProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
```

## Responsive Behavior

### Mobile (< 900px)
- Sidebar becomes a temporary drawer
- Opens/closes via hamburger menu
- Auto-closes after navigation
- Search bar hidden
- Compact spacing

### Tablet (900px - 1200px)
- Sidebar can be collapsed/expanded
- Full features available
- Responsive padding

### Desktop (> 1200px)
- Sidebar permanently visible
- Can toggle collapse state
- Full search bar
- Maximum content width

## Layout Dimensions

```
Sidebar:
- Expanded: 280px
- Collapsed: 64px

TopBar:
- Height: 64px (mobile), 70px (desktop)

Content:
- Padding: 16px (mobile), 24px (desktop)
```

## Theme Integration

The layout fully integrates with the theme system:

```tsx
// Automatic theme mode detection
const { mode, toggleTheme } = useTheme();

// Sidebar state management
const { isOpen, isMobile, toggleSidebar } = useSidebar();
```

## Animations & Transitions

All components feature smooth animations:
- Sidebar collapse: 225ms
- Menu item hover: 200ms
- Dropdown menus: Material-UI defaults
- Icon transitions: 200ms

## Styling Approach

### Colors
- Uses theme palette colors
- Supports light/dark mode
- Primary color: #1976d2
- Secondary/Alert: #dc004e

### Hover Effects
```tsx
'&:hover': {
  bgcolor: alpha(theme.palette.primary.main, 0.08),
  transform: 'translateX(4px)',
}
```

### Active States
```tsx
'&.Mui-selected': {
  bgcolor: alpha(theme.palette.primary.main, 0.12),
  color: theme.palette.primary.main,
}
```

## Customization Guide

### Change Sidebar Width
```tsx
// In constants.ts
export const SIDEBAR_CONFIG = {
  width: 280, // Change this
  collapsedWidth: 64, // And this
  mobileBreakpoint: 'md',
};
```

### Add New Menu Item
```tsx
// In Sidebar.tsx menuItems array
{
  id: 'settings',
  label: 'Settings',
  path: '/settings',
  icon: <SettingsIcon />,
}
```

### Modify TopBar Actions
```tsx
// In TopBar.tsx
// Add new icon button:
<IconButton>
  <YourIcon />
</IconButton>
```

### Change Footer Content
```tsx
// In MainLayout.tsx footer section
<Typography variant="body2">
  Your Custom Footer Text
</Typography>
```

## Best Practices

1. **Always wrap pages with MainLayout**:
   ```tsx
   <MainLayout>
     <YourContent />
   </MainLayout>
   ```

2. **Use theme colors** instead of hardcoded values
3. **Keep menu items organized** by functionality
4. **Test responsive behavior** on all breakpoints
5. **Use proper icons** from @mui/icons-material
6. **Handle navigation** with Next.js router

## File Structure

```
app/
  components/
    Layout/
      Sidebar.tsx        # 350+ lines
      TopBar.tsx         # 420+ lines
      MainLayout.tsx     # 150+ lines
      index.ts           # Exports
    AdminLayout.tsx      # Re-export wrapper
```

## Dependencies

Required packages:
```json
{
  "@mui/material": "^5.15.0",
  "@mui/icons-material": "^5.15.0",
  "@emotion/react": "^11.11.0",
  "@emotion/styled": "^11.11.0"
}
```

## Browser Support

- Chrome/Edge: ✅ Latest 2 versions
- Firefox: ✅ Latest 2 versions
- Safari: ✅ Latest 2 versions
- Mobile browsers: ✅ iOS Safari, Chrome Mobile

## Accessibility

- ✅ Keyboard navigation support
- ✅ ARIA labels on interactive elements
- ✅ Focus management
- ✅ Screen reader friendly
- ✅ Proper heading hierarchy
- ✅ Color contrast compliance

## Performance

- Lazy loading for icons
- Memoized callbacks with useCallback
- Optimized re-renders
- Smooth 60fps animations
- Efficient state management

## Troubleshooting

### Sidebar not showing on mobile
**Solution**: Ensure SidebarContext is properly wrapped in your app

### Theme toggle not working
**Solution**: Verify ThemeContext is in your layout

### Navigation not closing sidebar on mobile
**Solution**: Check that `closeSidebar()` is called after navigation

### Content overlapping with sidebar
**Solution**: Ensure proper margin calculations based on `drawerWidth`

## Future Enhancements

- [ ] User preferences persistence (collapse state)
- [ ] Keyboard shortcuts
- [ ] Quick search with results
- [ ] Real notification system
- [ ] User profile integration
- [ ] Multi-level nested menus
- [ ] Pinned menu items
- [ ] Recent pages history

## Examples

### Adding a notification
```tsx
// In your component
const newNotification = {
  title: 'New Alert',
  description: 'Description here',
  timestamp: new Date(),
};
// Dispatch to notification system
```

### Programmatic navigation
```tsx
import { useRouter } from 'next/navigation';

const router = useRouter();
router.push('/dashboard');
```

### Toggle sidebar programmatically
```tsx
const { toggleSidebar } = useSidebar();
toggleSidebar();
```

## Credits

- Design: Material Design 3 principles
- Icons: Material Icons
- Framework: Next.js 14+ App Router
- UI Library: Material-UI v5

## Support

For issues or questions:
1. Check this documentation
2. Review component source code
3. Check MUI documentation: https://mui.com
4. Review theme configuration in `/app/lib/theme.ts`
