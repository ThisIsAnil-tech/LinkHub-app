# 🚀 LinkHub — Personalized Link Manager & Admin Dashboard

LinkHub is a full-stack web application that allows users to store, manage, and share their important profile links in one place.

It includes an admin dashboard, authentication system, analytics tracking, customizable UI themes, and mobile-friendly design.

Built with **React + Node.js + Express + JSON storage**, it is lightweight, fast, and easy to deploy.

---

## 🌐 Live Features

### 🔐 Authentication System
- Admin login with JWT authentication
- Password hashing using bcrypt
- Remember-me login option
- Auto logout when session expires
- Change email & password from dashboard
- Password strength indicator
- Secure token-based route protection

---

### 🔗 Link Management Dashboard
- Add links with:
  - Site name
  - Username
  - Profile URL
  - Uploaded logo image
  - Category selection
  - Visibility toggle
- Edit / delete links
- Duplicate links
- Pin links to top
- Bulk delete links
- Drag-ready structure for future reordering
- Private hidden links support

---

### 🖼 Logo Handling
- Upload PNG logos stored locally on backend
- Logo preview before upload
- Auto persistent storage
- Multi-format support (PNG/JPG/SVG/WEBP ready)
- Auto fallback logo support possible

---

### 🔍 Search & Filtering
- Live search by site name
- Filter links by category
- Show only visible links on public page
- Ready structure for tags system

---

### 📊 Analytics & Click Tracking
- Track clicks for each link
- Store click counts in backend
- Sort links by popularity
- Show total clicks in dashboard
- Identify top-performing link

---

### 🎨 UI Customization System
- Dark mode toggle
- Accent color picker
- Font selector
- Background gradient themes
- Persistent theme settings
- Premium UI with smooth transitions

---

### ✨ Premium UX Enhancements
- Toast notifications
- Skeleton loading cards
- API loading spinner
- Copy-to-clipboard success animation
- Smooth page transitions
- Hover card effects
- Icon-based UI controls

---

### 📱 Mobile-Friendly Design
- Responsive layout
- Collapsible navbar
- Floating add button
- Touch-friendly UI
- Swipe-ready card interactions

---

## 🛠 Tech Stack

### Frontend
- React.js
- React Router
- Axios
- Framer Motion
- React Hot Toast
- Context API for theme system

### Backend
- Node.js
- Express.js
- Multer (file uploads)
- bcryptjs (password hashing)
- jsonwebtoken (JWT auth)
- Local JSON storage system

### Storage
- JSON-based database
- Uploaded logos stored in backend folder


---

## 🚀 Future Enhancements

- Multi-user support
- Public profile pages with custom URLs
- Advanced analytics charts
- Cloud image storage
- Database support (MongoDB/PostgreSQL)
- Link preview metadata
- QR code generator
- Shareable profile pages

---