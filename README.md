# Wholesale Shop Management System

A modern, premium SaaS-style wholesale shop management system built with React.js and Tailwind CSS.

## Run locally

1. Install and start MongoDB locally, or set `MONGODB_URI` in a `.env` file.
2. Copy `.env.example` to `.env` and replace `JWT_SECRET`.
3. Run `npm run dev:full` to start the API on port 3001 and the frontend on port 3000.

The server seeds the first run with `admin@wsm.com` / `admin123`. Change this password before deploying.

## 🚀 Features

### Authentication
- Modern login page with email/password authentication
- Remember me functionality
- Protected routes
- User session management
- Dark/Light mode support

### Dashboard
- Real-time statistics cards
- Monthly sales chart
- Top selling products analytics
- Stock status overview
- Recent activities feed
- Interactive charts with Recharts

### Inventory Management
- **Product List**: Search, filter, pagination, export
- **Add Product**: Comprehensive product creation form
- **Categories**: CRUD operations for product categories
- **Colors, Sizes, Brands**: Individual management pages
- **Stock Adjustment**: Increase, decrease, transfer, damage entry
- **Stock History**: Track inventory changes

### Customer Management
- Customer list with filtering
- Customer details and profiles
- Outstanding balance tracking
- Payment history
- Credit limit management
- Sales graph per customer
- Customer ledger

### Sales Management
- Invoice creation with barcode support
- Product search in invoices
- Automatic stock deduction
- Discount and tax calculations
- Multiple payment types
- Invoice list with print/download options
- Return sales management

### Financial Management
- **Customer Balance**: Track outstanding payments
- **Payment Entry**: Record customer payments
- **Accounts**: Income, Expense, Cash Book, Bank Book
- **Ledger**: Detailed financial records
- **Profit & Loss**: Financial summaries

### Reports
- Sales reports (Daily, Weekly, Monthly, Yearly)
- Customer reports
- Product reports
- Inventory reports
- Profit/Loss reports
- Export to PDF/Excel

### Additional Features
- Global search across products, customers, invoices
- Notification system
- Settings panel
- Company profile management
- Tax and currency configuration
- Backup and restore
- Dark mode
- Responsive design (Mobile, Tablet, Desktop)

## 🛠️ Tech Stack

- **Frontend Framework**: React 18.2
- **Styling**: Tailwind CSS 3.3
- **Routing**: React Router v6
- **Form Management**: React Hook Form
- **State Management**: Context API
- **HTTP Client**: Axios
- **Charts**: Recharts
- **Animations**: Framer Motion
- **Icons**: React Icons
- **Toast Notifications**: React Hot Toast
- **Build Tool**: Vite

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Button.jsx
│   ├── Input.jsx
│   ├── Card.jsx
│   ├── Modal.jsx
│   ├── Badge.jsx
│   ├── DataTable.jsx
│   ├── Pagination.jsx
│   ├── Skeleton.jsx
│   └── Alert.jsx
├── context/            # Global state management
│   ├── AuthContext.jsx
│   └── ThemeContext.jsx
├── layouts/            # Layout components
│   ├── Sidebar.jsx
│   ├── Navbar.jsx
│   └── MainLayout.jsx
├── pages/              # Page components
│   ├── LoginPage.jsx
│   ├── Dashboard.jsx
│   ├── Inventory/
│   ├── Customers/
│   ├── Sales/
│   ├── Reports/
│   └── Settings/
├── routes/             # Routing configuration
│   ├── index.jsx
│   └── ProtectedRoute.jsx
├── services/           # API services
│   ├── api.ts
│   └── index.ts
├── utils/              # Utility functions
│   └── helpers.ts
├── constants/          # App constants
│   └── index.ts
├── types/              # TypeScript types
│   └── index.ts
├── assets/             # Static assets
├── App.jsx             # Main app component
├── main.jsx            # Entry point
└── index.css           # Global styles
```

## 🚀 Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

1. **Navigate to project directory**
```bash
cd "g:\Webly Works\wholesale management"
```

2. **Install dependencies**
```bash
npm install
```

3. **Start development server**
```bash
npm run start
```

The application will open at `http://localhost:3000`

### Demo Credentials
- Email: `admin@wsm.com`
- Password: `admin123`

## 🔐 Authentication

All pages except the login page are protected. Users must be authenticated to access the system.

### Protected Routes
- `/dashboard`
- `/inventory/*`
- `/customers`
- `/sales/*`
- `/reports`
- `/accounts/*`
- `/settings`

## 🎨 Theming

The application supports dark and light modes. Users can toggle the theme using the button in the sidebar.

### Color Palette
- **Primary**: Indigo (#6366f1)
- **Secondary**: Emerald (#22c55e)
- **Danger**: Red (#ef4444)
- **Warning**: Amber (#f59e0b)

## 📱 Responsive Design

The application is fully responsive and optimized for:
- **Desktop** (1920px and above)
- **Tablet** (768px to 1024px)
- **Mobile** (320px to 767px)

## 🔌 API Integration

The application is ready for backend API integration. Update the API endpoints in:

**File**: `src/services/index.ts`

```typescript
export const productService = {
  getAll: () => api.get<Product[]>('/products'),
  create: (data: Partial<Product>) => api.post<Product>('/products', data),
  // ... other endpoints
};
```

## 🚀 Building for Production

```bash
npm run build
```

The production build will be created in the `dist/` directory.

## 📦 Key Components

### Button
```jsx
<Button variant="primary" size="lg" loading={false}>
  Click Me
</Button>
```

### Input
```jsx
<Input 
  label="Email" 
  type="email" 
  placeholder="Enter email"
  error="Invalid email"
/>
```

### Card
```jsx
<Card className="p-6">
  Content here
</Card>
```

### Modal
```jsx
<Modal 
  isOpen={true} 
  onClose={() => {}} 
  title="Modal Title"
>
  Modal content
</Modal>
```

### DataTable
```jsx
<DataTable 
  columns={columns} 
  data={data}
  actions={(row) => <button>Delete</button>}
/>
```

## 🎯 Next Steps

1. **Backend API Setup**: Create Node.js/Express backend
2. **Database**: Set up MongoDB or PostgreSQL
3. **Authentication**: Integrate JWT authentication
4. **Payment Gateway**: Add payment processing
5. **Email Service**: Configure email notifications
6. **Hosting**: Deploy to production (Vercel, Netlify, etc.)

## 🐛 Troubleshooting

### Port 3000 already in use
```bash
# Use a different port
PORT=3001 npm run start
```

### Dependencies not installing
```bash
# Clear npm cache
npm cache clean --force
# Reinstall
rm -rf node_modules
npm install
```

## 📄 License

This project is proprietary and confidential.

## 🤝 Support

For issues or questions, contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Status**: In Development
