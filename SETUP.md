# Installation & Setup Guide

## Quick Start

### 1. Install Dependencies
```bash
cd "g:\Webly Works\wholesale management"
npm install
```

### 2. Start Development Server
```bash
npm run dev
```

The application will open at `http://localhost:3000`

## Credentials
- **Email**: admin@wsm.com
- **Password**: admin123

## Project Features Implemented

### ✅ Core Features
- Authentication system with login page
- Protected routes
- Dashboard with statistics and charts
- Dark/Light theme toggle
- Responsive design

### ✅ Inventory Management
- Product list with search, filter, pagination
- Add new product form
- Product categories CRUD
- Stock overview charts

### ✅ Customer Management
- Customer list with status
- Outstanding balance tracking
- Customer details

### ✅ Sales Management
- Invoice list
- Invoice creation interface
- Payment tracking

### ✅ Financial Management
- Payment entry tracking
- Outstanding balance reports
- Financial summaries

### ✅ Reports & Analytics
- Sales performance charts
- Customer reports
- Inventory analytics
- Export functionality

### ✅ Settings & Configuration
- Company profile settings
- Invoice customization
- Tax and currency configuration
- Backup and restore options

## Project Structure

```
wholesale-management/
├── src/
│   ├── components/       # Reusable UI components (Button, Input, Card, etc.)
│   ├── context/          # Global state (Auth, Theme)
│   ├── layouts/          # Layout components (Sidebar, Navbar)
│   ├── pages/            # Page components
│   │   ├── LoginPage.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Inventory/    # Product, Categories
│   │   ├── Customers/    # Customer List
│   │   ├── Sales/        # Invoices
│   │   ├── Accounts/     # Payment Entry, Outstanding
│   │   ├── Reports/      # Reports
│   │   └── Settings/     # Settings
│   ├── routes/           # Routing configuration
│   ├── services/         # API services
│   ├── utils/            # Utility functions
│   ├── constants/        # App constants
│   ├── types/            # TypeScript types
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── public/               # Static files
├── tailwind.config.js    # Tailwind CSS config
├── vite.config.js        # Vite config
├── postcss.config.js     # PostCSS config
├── package.json
├── README.md
└── .env.example
```

## Next Steps

### 1. Backend API Setup
Create a Node.js/Express backend with:
- User authentication
- Product management endpoints
- Customer management
- Invoice/Sales tracking
- Financial reporting

### 2. Database Setup
- MongoDB or PostgreSQL
- Schema design for all entities
- Migrations and seeding

### 3. Integration
- Connect frontend to backend APIs
- Implement real data loading
- Add error handling

### 4. Additional Features
- Payment gateway integration
- Email notifications
- PDF report generation
- Data export (Excel, CSV)

### 5. Deployment
- Build optimization
- Deploy to Vercel, Netlify, or AWS
- Set up CI/CD pipeline
- Configure environment variables

## Available Scripts

```bash
# Development
npm run dev          # Start development server

# Production
npm run build        # Build for production
npm run preview      # Preview production build

# Utilities
npm run lint         # Run ESLint
```

## Technology Stack

- React 18.2
- Vite
- Tailwind CSS 3.3
- Framer Motion
- Recharts
- React Hook Form
- Axios
- React Router v6
- React Icons
- React Hot Toast

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Lazy loading of routes
- Code splitting
- Image optimization
- CSS optimization with Tailwind

## Customization

### Change Primary Color
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: {
    600: '#YOUR_COLOR',
  }
}
```

### Add New Page
1. Create component in `src/pages/`
2. Add route in `src/routes/index.jsx`
3. Add menu item in `src/layouts/Sidebar.jsx`

## Troubleshooting

### Port 3000 Already in Use
```bash
PORT=3001 npm run dev
```

### Clear Cache
```bash
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
npm cache clean --force
npm install
npm run build
```

## Support

For documentation on components and APIs, refer to:
- [React Documentation](https://react.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Vite Guide](https://vitejs.dev)

## License

Proprietary & Confidential

---

**Status**: Development Complete (v1.0.0)
**Last Updated**: 2024
