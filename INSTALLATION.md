# Installation Guide

## Required Dependencies

Install the following Material-UI packages:

```bash
npm install @mui/material @emotion/react @emotion/styled @mui/icons-material
```

Or with yarn:

```bash
yarn add @mui/material @emotion/react @emotion/styled @mui/icons-material
```

Or with pnpm:

```bash
pnpm add @mui/material @emotion/react @emotion/styled @mui/icons-material
```

## Optional Dependencies

For additional features, consider installing:

### Charts and Data Visualization
```bash
npm install recharts @mui/x-charts
```

### Date Handling
```bash
npm install date-fns @mui/x-date-pickers
```

### Data Grid (for advanced tables)
```bash
npm install @mui/x-data-grid
```

## Package Versions

Recommended versions (as of February 2026):
- @mui/material: ^5.15.0 or higher
- @emotion/react: ^11.11.0 or higher
- @emotion/styled: ^11.11.0 or higher
- @mui/icons-material: ^5.15.0 or higher

## Verify Installation

After installation, verify by running:

```bash
npm list @mui/material @emotion/react @emotion/styled
```

## Environment Setup

1. Create `.env.local` file in the project root:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:3001/api
NEXT_PUBLIC_BASE_URL=http://localhost:3000
```

2. Update `.gitignore` to include:

```
.env.local
.env*.local
```

## TypeScript Configuration

Ensure your `tsconfig.json` includes:

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "jsx": "preserve",
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "allowJs": true,
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "paths": {
      "@/*": ["./app/*"]
    }
  }
}
```

## Development Server

Run the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Build for Production

```bash
npm run build
npm start
```

## Troubleshooting

### Issue: "Module not found" errors
**Solution**: Delete `node_modules` and `.next`, then reinstall:
```bash
rm -rf node_modules .next
npm install
```

### Issue: Theme not applying
**Solution**: Ensure you're using 'use client' directive in components that use context:
```tsx
'use client';
import { useTheme } from '@/app/contexts/ThemeContext';
```

### Issue: Hydration errors
**Solution**: The ThemeContext and SidebarContext are designed to prevent hydration mismatches. If you still see errors, ensure `suppressHydrationWarning` is on the html and body tags.

### Issue: TypeScript errors
**Solution**: Ensure all types are properly imported:
```tsx
import type { Emergency, DashboardStats } from '@/app/types';
```

## Next Steps

1. ✅ Install dependencies
2. ✅ Set up environment variables
3. ✅ Run development server
4. Start building your pages using the provided components and hooks
5. Connect to your backend API by updating `useApi.ts`

## Quick Start Example

Create a new page at `app/test/page.tsx`:

```tsx
'use client';

import { Box, Card, CardContent, Typography, Button } from '@mui/material';
import { useTheme } from '@/app/contexts/ThemeContext';

export default function TestPage() {
  const { mode, toggleTheme } = useTheme();
  
  return (
    <Box sx={{ p: 3 }}>
      <Card>
        <CardContent>
          <Typography variant="h4" gutterBottom>
            Theme Test Page
          </Typography>
          <Typography>
            Current mode: {mode}
          </Typography>
          <Button 
            variant="contained" 
            onClick={toggleTheme}
            sx={{ mt: 2 }}
          >
            Toggle Theme
          </Button>
        </CardContent>
      </Card>
    </Box>
  );
}
```

Visit `http://localhost:3000/test` to see it in action!
