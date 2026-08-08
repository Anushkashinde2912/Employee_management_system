# Employee Management System - Setup & Deployment Guide

## 🚀 Quick Start Guide

### Prerequisites
- Node.js 16+ and npm installed
- Backend running on `http://localhost:8080` (Java Spring Boot)
- MySQL database connected and running

### Frontend Setup

#### 1. Install Dependencies
```bash
cd E:\Employee_management_system\frontend
npm install
```

This will install the new packages:
- recharts (^2.10.0) - Professional charts
- notistack (^3.0.1) - Toast notifications
- @mui/lab (^5.0.0-alpha.60) - Additional MUI components
- date-fns (^2.30.0) - Date utilities

#### 2. Start Development Server
```bash
npm start
```

The application will open at `http://localhost:3000`

#### 3. Build for Production
```bash
npm run build
```

This creates an optimized production build in the `build/` folder.

---

## 📋 What's New

### New Components
1. **Layout.js** - Master layout wrapper combining Navbar and Sidebar
2. **Sidebar.js** - Navigation sidebar with menu items and user profile
3. **TopNavbar.js** - Professional top navigation with search, notifications, user menu
4. **UIComponents.js** - Reusable components (StatCard, EmptyState, LoadingState, etc.)
5. **professionalTheme.js** - Complete Material-UI theme with enterprise colors

### Enhanced Pages
1. **Dashboard.js** - Now includes:
   - 4 statistics cards with trends
   - Weekly attendance area chart
   - Department distribution pie chart
   - Leave requests bar chart (last 6 months)
   - Employee growth line chart
   - System status section
   - Quick action cards

2. **EmployeeList.js** - Now includes:
   - Professional employee table with avatars
   - Pagination (5, 10, 25 rows per page)
   - Search functionality
   - Status filter dropdown
   - Professional add/edit dialog with validation
   - Delete confirmation dialog
   - Responsive design

3. **Login.js** - Upgraded with:
   - Gradient background with decorative elements
   - Show/hide password toggle
   - Remember me checkbox
   - Professional styling
   - Demo credentials display

### Updated App Structure
- **App.js** - Now uses Notistack provider and Layout wrapper
- **package.json** - Updated with new dependencies

---

## 🎨 Design Features

### Color Scheme
- **Primary**: #4F46E5 (Professional Indigo)
- **Secondary**: #10B981 (Soft Green)
- **Success**: #10B981
- **Warning**: #F59E0B
- **Error**: #EF4444
- **Background**: #F9FAFB

### Typography
- Professional font hierarchy
- Clear, readable font sizes
- Proper line heights and letter spacing

### Responsive Design
- **Desktop**: Full layout with permanent sidebar
- **Tablet**: Adaptive layout
- **Mobile**: Collapsible sidebar, compact tables

---

## 🔗 API Integration

### Existing Backend APIs Used
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration
- `GET /api/employees` - Get employees (paginated)
- `POST /api/employees` - Create employee
- `PUT /api/employees/{id}` - Update employee
- `DELETE /api/employees/{id}` - Delete employee

### Authentication
- JWT token stored in localStorage
- Axios interceptor automatically adds Authorization header
- Token-based authentication for all protected routes

---

## 📱 Features by Page

### Dashboard
- [x] Statistics cards showing key metrics
- [x] Employee attendance trend chart
- [x] Department distribution chart
- [x] Leave request statistics
- [x] Employee growth tracking
- [x] System status overview
- [x] Quick action buttons

### Employees
- [x] Professional data table
- [x] Search employees
- [x] Filter by status
- [x] Pagination
- [x] Add new employee
- [x] Edit employee details
- [x] Delete employee (with confirmation)
- [x] Employee avatars
- [x] Responsive design

### Login
- [x] Professional design
- [x] Email/Username input
- [x] Password field with toggle
- [x] Remember me option
- [x] Forgot password link
- [x] Form validation
- [x] Loading states
- [x] Demo credentials

### Navigation
- [x] Professional sidebar
- [x] Menu items for all modules
- [x] User profile section
- [x] Logout functionality
- [x] Active menu highlighting
- [x] Collapsible on mobile
- [x] Top navigation with search
- [x] Notifications bell
- [x] User dropdown menu

---

## 🛠️ Customization Guide

### Change Primary Color
Edit `src/theme/professionalTheme.js`:
```javascript
primary: {
  main: '#YOUR_COLOR', // Change this
  light: '#LIGHT_VERSION',
  dark: '#DARK_VERSION'
}
```

### Add New Menu Items
Edit `src/components/Sidebar.js`:
```javascript
const menuItems = [
  { label: 'Your Item', icon: YourIcon, path: '/your-path' },
  // Add more items
];
```

### Modify Charts
Edit `src/pages/Dashboard.js`:
- Replace sample data with API calls
- Adjust chart settings
- Add/remove chart types

### Update Table Columns
Edit `src/pages/EmployeeList.js`:
- Add/remove table columns
- Change column headers
- Modify data display format

---

## 🧪 Testing

### Manual Testing Checklist
- [ ] Login with demo credentials (admin/pass123)
- [ ] Navigate between pages
- [ ] Search for employees
- [ ] Add new employee
- [ ] Edit employee
- [ ] Delete employee (with confirmation)
- [ ] View charts on dashboard
- [ ] Test responsive design on mobile
- [ ] Check pagination
- [ ] Verify all icons are visible

### Browser Testing
- [ ] Chrome/Chromium (latest)
- [ ] Firefox (latest)
- [ ] Safari/Edge (latest)
- [ ] Mobile devices

---

## 🚀 Deployment Instructions

### Development Deployment
```bash
npm start
```

### Production Build
```bash
npm run build
cd build/
# Serve with any static server
python -m http.server 3000
# or
npx serve -s . -p 3000
```

### Docker Deployment
Create a `Dockerfile`:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
EXPOSE 3000
CMD ["npx", "serve", "-s", "build", "-l", "3000"]
```

Build and run:
```bash
docker build -t employee-portal-frontend .
docker run -p 3000:3000 employee-portal-frontend
```

### Cloud Deployment
- **Vercel**: Push to GitHub, import project, deploy automatically
- **Netlify**: Similar to Vercel, supports continuous deployment
- **AWS S3 + CloudFront**: Upload build folder to S3, distribute via CloudFront
- **Azure**: Use Azure Static Web Apps for automatic deployment

---

## 🐛 Troubleshooting

### Issue: "npm not found"
- Install Node.js from https://nodejs.org/
- Ensure npm is in PATH
- Run `npm -v` to verify

### Issue: Port 3000 already in use
```bash
# Find and kill process using port 3000
lsof -i :3000  # macOS/Linux
netstat -ano | findstr :3000  # Windows
kill -9 <PID>  # macOS/Linux
taskkill /PID <PID> /F  # Windows
```

### Issue: Backend connection error
- Verify backend is running on `http://localhost:8080`
- Check CORS settings in backend
- Verify JWT token is being sent correctly
- Check browser console for error details

### Issue: Build errors
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📚 Project Structure Reference

```
frontend/
├── public/
│   └── index.html
├── src/
│   ├── pages/
│   │   ├── Login.js          ← Professional login page
│   │   ├── Dashboard.js      ← Charts & statistics
│   │   └── EmployeeList.js   ← Employee management
│   ├── components/
│   │   ├── Layout.js         ← Main wrapper
│   │   ├── Sidebar.js        ← Navigation menu
│   │   ├── TopNavbar.js      ← Top bar
│   │   ├── UIComponents.js   ← Reusable components
│   │   └── ProtectedRoute.js ← Route guard
│   ├── theme/
│   │   └── professionalTheme.js  ← Material-UI theme
│   ├── store/
│   │   ├── store.js          ← Redux store
│   │   └── authSlice.js      ← Auth state
│   ├── api/
│   │   └── axios.js          ← API client
│   ├── App.js                ← Main component
│   └── index.js              ← Entry point
├── package.json
├── package-lock.json
└── UPGRADE_SUMMARY.md        ← What's new
```

---

## 📝 Environment Variables

Create `.env` file in frontend directory:
```
REACT_APP_API_BASE_URL=http://localhost:8080/api
REACT_APP_JWT_STORAGE_KEY=authToken
```

Use in code:
```javascript
const apiUrl = process.env.REACT_APP_API_BASE_URL;
```

---

## 📊 Performance Tips

1. **Code Splitting**: Use React.lazy() for large components
2. **Image Optimization**: Use WebP format for avatars
3. **Caching**: Enable service workers for offline support
4. **Bundle Analysis**: Run `npm run build -- --stats` to analyze bundle size
5. **Lazy Loading**: Charts load only when needed

---

## 🔒 Security Considerations

1. **JWT Token**: Stored in localStorage (consider sessionStorage for higher security)
2. **HTTPS**: Use HTTPS in production
3. **CORS**: Backend should restrict CORS to your domain
4. **XSS Protection**: Material-UI sanitizes inputs by default
5. **CSRF**: Use CSRF tokens for state-changing operations

---

## 🎓 Learning Resources

- [Material-UI Documentation](https://mui.com/)
- [React Documentation](https://react.dev/)
- [Redux Toolkit Guide](https://redux-toolkit.js.org/)
- [Recharts Documentation](https://recharts.org/)
- [React Router v6](https://reactrouter.com/)

---

## 📞 Support

For issues or questions:
1. Check the troubleshooting section above
2. Review browser console for error messages
3. Check network tab for API errors
4. Verify backend is running and accessible
5. Ensure all dependencies are installed

---

**Your professional Employee Management System is now ready for deployment! 🎉**
