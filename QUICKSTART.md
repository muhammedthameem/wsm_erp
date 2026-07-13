# Quick Start Guide

## 🚀 Get Started in 3 Steps

### Step 1: Install Dependencies
Open terminal/PowerShell in the project folder and run:
```bash
npm install
```

This will install all required packages (takes 2-3 minutes on first run).

### Step 2: Start Development Server
```bash
npm run dev
```

The application will automatically open in your browser at `http://localhost:3000`

### Step 3: Login
Use the demo credentials:
- **Email**: `admin@wsm.com`
- **Password**: `admin123`

---

## 📍 Navigation Menu

After login, you'll see the sidebar with these options:

### Dashboard 📊
- Overview of key metrics
- Sales and revenue charts
- Stock status
- Recent activities

### Inventory 📦
- **Products**: View and manage all products
- **Categories**: Organize products by category

### Customers 👥
- Customer list
- Contact information
- Outstanding balances
- Payment status

### Sales 💼
- Invoice management
- Create new invoices
- Invoice tracking
- Print receipts

### Reports 📈
- Sales analysis
- Customer reports
- Inventory reports
- Financial summaries

### Settings ⚙️
- Company settings
- Backup & restore
- Tax configuration
- User management

---

## 🎨 Theme Toggle

Click the **Dark/Light** button in the sidebar to switch between themes.

---

## 📱 Mobile View

Open on your phone or use browser DevTools (F12) to see responsive design:
- Sidebar collapses on mobile
- Full-screen modals
- Touch-friendly buttons

---

## 🔗 Important Routes

| Page | URL |
|------|-----|
| Login | `/login` |
| Dashboard | `/dashboard` |
| Products | `/inventory/products` |
| Categories | `/inventory/categories` |
| Customers | `/customers` |
| Invoices | `/sales/invoices` |
| Reports | `/reports` |
| Settings | `/settings` |

---

## 🛠️ Available Commands

```bash
# Development
npm run dev          # Start dev server (http://localhost:3000)

# Production
npm run build        # Build for production
npm run preview      # Preview production build locally
```

---

## 📝 Demo Data

The application comes with realistic sample data:

### Products
- Cotton T-Shirt (Stock: 150)
- Denim Jeans (Stock: 75)
- Sports Shoes (Stock: 12)

### Customers
- ABC Retail (Outstanding: ₹15,000)
- XYZ Store (Outstanding: ₹0)
- PQR Mart (Outstanding: ₹45,000)

### Invoices
- Various invoices with different statuses
- Some marked as pending
- Some marked as overdue

---

## 🔍 Features to Try

1. **Search**: Use the search bar in navbar to find products/customers
2. **Filter**: Click filters on product list to narrow results
3. **Export**: Export data to CSV/Excel (mock functionality)
4. **Charts**: Hover over charts to see details
5. **Dark Mode**: Toggle theme in sidebar
6. **Responsive**: Resize browser to see mobile layout
7. **Modals**: Click on products to see details modal
8. **Notifications**: Check notification bell in navbar

---

## ❓ Troubleshooting

### Port 3000 already in use?
```bash
PORT=3001 npm run dev
```

### Dependencies not installing?
```bash
# Clear npm cache
npm cache clean --force

# Delete and reinstall
rm -rf node_modules
npm install
```

### Blank page after running npm start?
- Check browser console (F12) for errors
- Clear browser cache (Ctrl+Shift+Delete)
- Try a different browser
- Restart the dev server

---

## 📦 What's Included

✅ 13 fully functional pages  
✅ 10 reusable UI components  
✅ Dark/Light theme  
✅ Responsive design  
✅ Charts & analytics  
✅ Form validation  
✅ Protected routes  
✅ Mock data  

---

## 🎯 Next Steps

1. **Explore the UI** - Click around and get familiar
2. **Check responsiveness** - Test on mobile view
3. **Read documentation** - See README.md for details
4. **Plan backend** - Prepare to connect API
5. **Customize colors** - Edit tailwind.config.js as needed

---

## 📞 Need Help?

Check these files:
- `README.md` - Full documentation
- `PROJECT_SUMMARY.md` - Feature overview
- `SETUP.md` - Detailed setup guide

---

## ✨ Enjoy!

Your professional wholesale management system is ready to use!

Questions? Issues? Check the console (F12) for error messages.

Good luck! 🚀
