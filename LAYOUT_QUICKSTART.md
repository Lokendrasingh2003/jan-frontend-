# Layout System - Quick Start Guide

## 🚀 Quick Setup

The layout system is already integrated into your app! Just use it in your pages:

```tsx
// Any page file (e.g., app/dashboard/page.tsx)
'use client';

import { Box, Typography, Card, CardContent } from '@mui/material';

export default function DashboardPage() {
  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        Dashboard
      </Typography>
      
      <Card>
        <CardContent>
          Your content here
        </CardContent>
      </Card>
    </Box>
  );
}
```

The MainLayout wrapper is already applied globally in `app/layout.tsx`, so all your pages automatically get:
- ✅ Responsive sidebar
- ✅ Top navigation bar
- ✅ Theme support
- ✅ Proper spacing
- ✅ Footer

## 📱 Responsive Features

### Mobile (< 900px)
- Hamburger menu opens sidebar drawer
- Sidebar auto-closes after clicking menu item
- Compact layout
- Touch-friendly

### Tablet+ (≥ 900px)
- Sidebar always visible
- Collapse/expand toggle button
- Full search bar in top bar
- Spacious layout

## 🎨 Key Features

### Sidebar
- **Company Logo**: JAN Platform branding (customizable)
- **Menu Navigation**: 8 main menu items with icons
- **Active Highlighting**: Current page is highlighted
- **Smooth Animations**: Beautiful hover and transition effects
- **Urgent Badge**: "Emergencies" shows red "URGENT" badge

### Top Bar
- **Breadcrumbs**: Auto-generated navigation path
- **Search**: Functional search bar (desktop)
- **Notifications**: Bell icon with badge count (3 mock notifications)
- **Theme Toggle**: Switch light/dark mode
- **Profile Menu**: Admin dropdown with Profile, Settings, Logout

## 🎯 Customization

### Change Menu Items

Edit [app/components/Layout/Sidebar.tsx](app/components/Layout/Sidebar.tsx):

```tsx
const menuItems: MenuItem[] = [
  {
    id: 'my-page',
    label: 'My Page',
    path: '/my-page',
    icon: <MyIcon />,
    badge: 'new', // Optional
  },
  // ...
];
```

### Modify Company Logo

In Sidebar.tsx, find the logo section:

```tsx
<Box
  sx={{
    width: 40,
    height: 40,
    borderRadius: 2,
    background: `linear-gradient(...)`,
    // ... customize here
  }}
>
  JAN
</Box>
```

Replace with your logo:

```tsx
<Image 
  src="/your-logo.png" 
  alt="Company Logo" 
  width={40} 
  height={40} 
/>
```

### Update App Title

In TopBar.tsx:

```tsx
<Typography variant="h6" sx={{ fontWeight: 700 }}>
  Your App Name  {/* Change this */}
</Typography>
```

### Customize Colors

All colors come from the theme ([app/lib/theme.ts](app/lib/theme.ts)):

```tsx
primary: {
  main: '#1976d2', // Change primary color
},
secondary: {
  main: '#dc004e', // Change secondary/alert color
}
```

## 📋 Available Pages (Routes)

Based on the sidebar menu:

- `/dashboard` - Dashboard
- `/emergencies` - Emergency Alerts
- `/qr-alerts` - QR Code Alerts
- `/grievances` - Grievances Management
- `/partners` - Partner Organizations
- `/payments` - Payments & Wallet
- `/banners` - Marketing Banners
- `/reports` - Reports & Analytics

## 🔧 Common Tasks

### Add a New Page

1. Create page file: `app/my-page/page.tsx`
2. Add to sidebar menu (see above)
3. Access at `/my-page`

### Change Sidebar Width

In [app/lib/constants.ts](app/lib/constants.ts):

```tsx
export const SIDEBAR_CONFIG = {
  width: 280,        // Expanded width
  collapsedWidth: 64, // Collapsed width
  mobileBreakpoint: 'md', // Breakpoint
};
```

### Toggle Sidebar Programmatically

```tsx
import { useSidebar } from '@/app/contexts/SidebarContext';

function MyComponent() {
  const { toggleSidebar, isOpen } = useSidebar();
  
  return (
    <button onClick={toggleSidebar}>
      {isOpen ? 'Close' : 'Open'} Sidebar
    </button>
  );
}
```

### Toggle Theme Programmatically

```tsx
import { useTheme } from '@/app/contexts/ThemeContext';

function MyComponent() {
  const { mode, toggleTheme } = useTheme();
  
  return (
    <button onClick={toggleTheme}>
      Current: {mode}
    </button>
  );
}
```

## 🎭 Theme Modes

### Light Mode (Default)
- White background
- Dark text
- Blue accents
- Clean, professional

### Dark Mode
- Dark background (#121212)
- Light text
- Muted colors
- Easy on eyes

Toggle with sun/moon icon in top bar!

## 📦 Component Exports

```tsx
// Import individual components
import { Sidebar, TopBar, MainLayout } from '@/app/components/Layout';

// Or use the wrapper
import AdminLayout from '@/app/components/AdminLayout';
```

## 🐛 Troubleshooting

### Sidebar not responsive?
✅ Check that `SidebarContext` is wrapped in your app

### Theme not changing?
✅ Verify `ThemeContext` is in your layout

### Menu items not highlighting?
✅ Ensure paths match exactly (case-sensitive)

### Logo not showing?
✅ Check image path and Next.js Image configuration

## 📚 Learn More

- Full Documentation: [LAYOUT_SYSTEM.md](LAYOUT_SYSTEM.md)
- Theme Setup: [THEME_SETUP.md](THEME_SETUP.md)
- Installation: [INSTALLATION.md](INSTALLATION.md)
- Material-UI Docs: https://mui.com

## ✨ Pro Tips

1. **Use theme spacing**: `sx={{ p: 3 }}` instead of `padding: '24px'`
2. **Leverage responsive props**: `sx={{ display: { xs: 'none', md: 'block' } }}`
3. **Import icons as needed**: Tree-shaking keeps bundle small
4. **Test on mobile**: Use Chrome DevTools responsive mode
5. **Follow MUI patterns**: Check their docs for best practices

## 🎉 You're All Set!

Your layout system is complete and ready to use. Start building your pages and the layout will handle all the navigation, responsive behavior, and theming automatically!

Happy coding! 🚀
