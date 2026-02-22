# Expert Session Booking Platform

A production-grade full-stack expert booking web application with real-time updates and race condition prevention.

## Features

- **Browse Experts**: Search and filter verified experts by category
- **Real-time Booking**: Prevent double-booking with Socket.io real-time updates
- **Race Condition Safe**: MongoDB compound unique indexes prevent concurrent bookings
- **Professional UI**: Modern, responsive design with Tailwind CSS and Framer Motion
- **Booking Management**: Track booking status (Pending, Confirmed, Completed)
- **Form Validation**: Client and server-side validation with proper error handling

## Tech Stack

### Backend
- Node.js + Express
- MongoDB with Mongoose
- Socket.io for real-time updates
- Express Validator for input validation
- Helmet for security
- Morgan for logging

### Frontend
- React 19 with Vite
- Tailwind CSS for styling
- Framer Motion for animations
- React Router for navigation
- React Hook Form with Yup validation
- Axios for API calls
- React Hot Toast for notifications

## Quick Start

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (local or cloud instance)

### Setup Instructions

1. **Clone and Install Dependencies**
   ```bash
   # Backend dependencies
   cd backend
   npm install
   
   # Frontend dependencies
   cd ../frontend
   npm install
   ```

2. **Environment Configuration**
   
   Backend (backend/.env):
   ```
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/expert-booking
   FRONTEND_URL=http://localhost:3000
   ```
   
   Frontend (frontend/.env):
   ```
   VITE_API_URL=http://localhost:5000
   ```

3. **Seed the Database**
   ```bash
   cd backend
   npm run seed
   ```

4. **Start the Application**
   
   Terminal 1 - Backend:
   ```bash
   cd backend
   npm run dev
   ```
   
   Terminal 2 - Frontend:
   ```bash
   cd frontend
   npm run dev
   ```

5. **Access the Application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:5000

## API Endpoints

### Experts
- `GET /api/experts` - Get all experts with pagination, search, and filters
- `GET /api/experts/:id` - Get single expert by ID

### Bookings
- `POST /api/bookings` - Create a new booking
- `GET /api/bookings?email=<email>` - Get bookings by user email

## Key Features Demonstrated

### Race Condition Prevention
- Compound unique index on `{ expertId, bookingDate, timeSlot }`
- Proper error handling for MongoDB Error 11000
- Returns 409 Conflict when slot is already booked

### Real-time Updates
- Socket.io emits `slot_booked` events
- Frontend immediately disables booked slots
- Works across multiple browser tabs

### Production-Ready Architecture
- MVC pattern in backend
- Component-based frontend architecture
- Proper error boundaries and loading states
- Optimistic UI updates
- Debounced search
- Form validation
- Responsive design

### Advanced Features
- Skeleton loaders for better UX
- Pagination with infinite scroll capability
- Status badges for booking tracking
- Professional animations and transitions
- Clean reusable components
- Environment-based configuration

## Project Structure

```
vedaz/
├── backend/
│   ├── models/          # MongoDB models
│   ├── controllers/     # Route controllers
│   ├── routes/          # API routes
│   ├── middleware/      # Custom middleware
│   ├── config/          # Database configuration
│   ├── seed.js          # Data seeding script
│   └── server.js        # Main server file
├── frontend/
│   ├── src/
│   │   ├── components/  # Reusable components
│   │   ├── pages/       # Page components
│   │   ├── context/     # React contexts
│   │   ├── services/    # API services
│   │   ├── hooks/       # Custom hooks
│   │   └── utils/       # Utility functions
│   └── package.json
└── README.md
```

## Development Notes

- The application uses MongoDB's atomic operations and compound indexes to prevent race conditions
- Socket.io ensures real-time updates across all connected clients
- The frontend implements optimistic UI updates for better user experience
- All forms are properly validated both client-side and server-side
- The codebase follows clean architecture principles with proper separation of concerns

## License

MIT
