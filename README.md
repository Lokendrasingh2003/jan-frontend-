# JAN - Emergency Management System (Frontend)

A modern, comprehensive emergency management system built with Next.js 15, Material-UI, and TypeScript. This admin dashboard provides real-time monitoring and management of emergencies, QR alerts, partners, payments, grievances, and more.

## 🚀 Features

### Core Functionality
- **Dashboard**: Real-time KPI metrics, emergency tracking, incident charts, and revenue analytics
- **Emergency Management**: View, track, and escalate emergency situations with detailed information
- **QR Alert System**: Modern card-based interface for monitoring QR code scans across different categories (key chains, mobiles, laptops, pets, parking, highway)
- **Partner Management**: Onboard, approve, and manage emergency response partners with performance tracking
- **Payment & Wallet System**: Transaction management, wallet tracking, commission settings, and payment approvals
- **Grievance & Support**: Complete ticket management system with status tracking and assignment
- **Banner Management**: Create and manage promotional banners with carousel display
- **Notifications**: Real-time notification system with read/unread status
- **Reports**: Comprehensive reports for emergencies, financials, and partner performance

### Technical Features
- **Authentication System**: JWT-based authentication with protected routes
- **API Integration Ready**: Complete API service layer with axios interceptors
- **React Query Integration**: Efficient data fetching, caching, and state management
- **Responsive Design**: Mobile-first design that works seamlessly across all devices
- **Modern UI/UX**: Material-UI v5 components with custom theming and animations
- **Type Safety**: Full TypeScript implementation with comprehensive type definitions
- **Mock Data**: Development-ready with mock data for all features

## 🛠️ Tech Stack

- **Framework**: [Next.js 15.1.6](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **UI Library**: [Material-UI v5](https://mui.com/)
- **Data Fetching**: [@tanstack/react-query](https://tanstack.com/query/latest)
- **HTTP Client**: [Axios](https://axios-http.com/)
- **State Management**: React Context API
- **Icons**: Material-UI Icons
- **Charts**: Recharts
- **Date Handling**: date-fns
- **Form Handling**: Material-UI components with React hooks

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js**: v18.0.0 or higher
- **npm**: v9.0.0 or higher (comes with Node.js)
- **Git**: For version control

## 💻 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Lokendrasingh2003/jan-frontend-.git
   cd jan-frontend-
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🔑 Default Login Credentials

For development/testing purposes:
```
Email: admin@jan.com
Password: admin123
```

## 📁 Project Structure

```
jan-frontend-/
├── app/
│   ├── banners/              # Banner management page
│   ├── components/           # React components
│   │   ├── Banners/         # Banner components
│   │   ├── Dashboard/       # Dashboard components
│   │   ├── Emergencies/     # Emergency components
│   │   ├── Grievances/      # Grievance components
│   │   ├── Layout/          # Layout components (Sidebar, TopBar, MainLayout)
│   │   ├── Notifications/   # Notification components
│   │   ├── Partners/        # Partner management components
│   │   ├── Payments/        # Payment components
│   │   ├── QRAlerts/        # QR alert components
│   │   ├── Reports/         # Report components
│   │   └── UI/              # Shared UI components
│   ├── contexts/            # React Context providers
│   │   ├── AuthContext.tsx  # Authentication context
│   │   ├── ThemeContext.tsx # Theme management
│   │   └── SidebarContext.tsx # Sidebar state
│   ├── dashboard/           # Dashboard page
│   ├── emergencies/         # Emergencies page
│   ├── grievances/          # Grievances page
│   ├── hooks/               # Custom React hooks
│   │   ├── useAuth.ts       # Authentication hook
│   │   ├── useApi.ts        # API hook
│   │   ├── useAnimatedNumber.ts
│   │   └── usePageTransition.ts
│   ├── lib/                 # Utility functions and mock data
│   ├── login/               # Login page
│   ├── notifications/       # Notifications page
│   ├── partners/            # Partners page
│   ├── payments/            # Payments page
│   ├── qr-alerts/           # QR alerts page
│   ├── reports/             # Reports page
│   ├── services/            # API service layer
│   │   └── api.ts           # API client with axios
│   ├── types/               # TypeScript type definitions
│   └── utils/               # Utility functions
├── public/                  # Static assets
└── package.json            # Dependencies and scripts
```

## 🔌 API Integration

The application includes a comprehensive API service layer located in `app/services/api.ts`. Currently configured with mock implementations for development.

### API Modules

- **Authentication**: Login, logout, get current user
- **Dashboard**: Stats, chart data
- **Emergency**: Get emergencies, create, update status
- **QR Alerts**: Get alerts, resolve, contact scanner
- **Partners**: CRUD operations for partners
- **Payments**: Transactions, approvals, wallet management
- **Banners**: Banner CRUD operations
- **Notifications**: Get notifications, mark as read
- **Grievances**: Ticket management, status updates

### Connecting to Real Backend

1. Update `NEXT_PUBLIC_API_BASE_URL` in `.env.local`
2. Replace mock implementations in `app/services/api.ts` with real API calls
3. The axios instance is already configured with:
   - Request interceptor for authentication headers
   - Response interceptor for error handling
   - Automatic token refresh on 401 errors

## 🎨 Theming

The application uses Material-UI's theming system. Theme configuration is located in:
- `app/contexts/ThemeContext.tsx` - Theme provider and toggle
- `app/lib/theme.ts` - Theme definitions (light/dark)

## 🔐 Authentication Flow

1. User logs in via `/login` page
2. JWT token is stored in localStorage
3. `AuthContext` manages authentication state
4. Protected routes check authentication status
5. Axios interceptor adds Bearer token to all requests
6. On 401 error, user is redirected to login

## 📱 Available Pages

| Page | Route | Description |
|------|-------|-------------|
| Login | `/login` | Authentication page |
| Dashboard | `/dashboard` | Main dashboard with KPIs and charts |
| Emergencies | `/emergencies` | Emergency management |
| QR Alerts | `/qr-alerts` | QR scan monitoring |
| Partners | `/partners` | Partner management |
| Payments | `/payments` | Transaction and wallet management |
| Grievances | `/grievances` | Support ticket system |
| Banners | `/banners` | Banner management |
| Notifications | `/notifications` | Notification center |
| Reports | `/reports` | Analytics and reports |

## 🚀 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint

# Type check
npm run type-check
```

## 🌐 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NEXT_PUBLIC_API_BASE_URL` | Backend API base URL | `http://localhost:8000/api` |

## 📦 Key Dependencies

```json
{
  "@mui/material": "^5.16.15",
  "@mui/icons-material": "^5.16.15",
  "@tanstack/react-query": "^5.90.20",
  "axios": "^1.13.5",
  "next": "15.1.6",
  "react": "^19.0.0",
  "recharts": "^2.15.0",
  "date-fns": "^4.1.0"
}
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is proprietary software. All rights reserved.

## 👥 Team

- **Developer**: [Lokendra Singh](https://github.com/Lokendrasingh2003)

## 📞 Support

For support and queries, please create an issue in the GitHub repository.

---

**Built with ❤️ using Next.js and Material-UI**
