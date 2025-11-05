# Simple Ledger System

A comprehensive online admin panel and user dashboard for managing investments, earnings, and withdrawals with secure authentication.

## Features

### Admin Panel
- **User Management**: View all registered users with their investment details
- **Package Management**: Create investment packages with 60% user / 40% admin split
- **Daily Funds Distribution**: Distribute earnings to users based on percentage
- **Transaction History**: Track all system transactions
- **Withdrawal Management**: Approve/reject user withdrawal requests
- **Secure Login**: Admin login with email OTP verification

### User Dashboard
- **Secure Registration**: Name, Email, Mobile, User ID, Password with confirmation
- **OTP Authentication**: Email-based OTP for secure login
- **Investment Tracking**: View invested amount, daily and monthly earnings
- **Transaction History**: Track all earnings and credits
- **Withdrawal System**: Request withdrawals from daily earnings
- **Withdrawal History**: Track withdrawal status (pending/approved/rejected)

## Tech Stack

### Frontend
- **React 19** with Vite
- **React Router** for navigation
- **Axios** for API calls
- **CSS3** with custom styling

### Backend
- **Node.js** with Express
- **JWT** for authentication
- **bcryptjs** for password hashing
- **Nodemailer** for email OTP
- **JSON file storage** (easily upgradeable to database)

## Setup Instructions

### 1. Install Dependencies

#### Frontend
```bash
npm install
```

#### Backend
```bash
cd backend
npm install
```

### 2. Environment Configuration

Create `backend/.env` file:
```env
PORT=5000
JWT_SECRET=your_jwt_secret_key_here
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password_here
ADMIN_EMAIL=admin@ledger.com
ADMIN_PASSWORD=admin123
```

**Email Setup:**
- Use Gmail with App Password (not regular password)
- Enable 2FA on Gmail and generate App Password
- Replace `EMAIL_USER` and `EMAIL_PASS` with your credentials

### 3. Run the Application

#### Start Backend Server
```bash
cd backend
npm run dev
```
Server runs on: http://localhost:5000

#### Start Frontend Development Server
```bash
npm run dev
```
Frontend runs on: http://localhost:5173

## Usage

### Admin Access
- **Login URL**: http://localhost:5173/login
- **Username**: admin
- **Password**: admin123
- **OTP**: Check the admin email for OTP

### User Registration
1. Go to http://localhost:5173/register
2. Fill in all required details
3. Login with User ID and password
4. Enter OTP sent to your email

### Key Features Usage

#### Admin Functions
1. **Add Package**: Set investment amount and timeframe
2. **Distribute Funds**: Enter percentage to distribute daily earnings
3. **Manage Withdrawals**: Approve or reject user requests
4. **View Reports**: Check user statistics and transaction history

#### User Functions
1. **View Dashboard**: Check investment and earning details
2. **Request Withdrawal**: Withdraw from daily earnings balance
3. **Track History**: Monitor transactions and withdrawal status

## API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/send-otp` - Send OTP for login
- `POST /api/auth/verify-otp` - Verify OTP and login

### Admin Routes
- `GET /api/admin/users` - Get all users
- `POST /api/admin/packages` - Add investment package
- `POST /api/admin/distribute-funds` - Distribute daily earnings
- `GET /api/admin/transactions` - Get transaction history
- `GET /api/admin/withdrawals` - Get withdrawal requests
- `PUT /api/admin/withdrawals/:id` - Update withdrawal status

### User Routes
- `GET /api/user/profile` - Get user profile
- `GET /api/user/transactions` - Get user transactions
- `POST /api/user/withdraw` - Request withdrawal
- `GET /api/user/withdrawals` - Get user withdrawal history

## Security Features

- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: bcrypt for secure password storage
- **Email OTP**: Two-factor authentication via email
- **Role-based Access**: Separate admin and user permissions
- **Input Validation**: Server-side validation for all inputs

## Data Storage

Currently uses JSON files for data storage:
- `backend/data/users.json` - User information
- `backend/data/packages.json` - Investment packages
- `backend/data/transactions.json` - Transaction history
- `backend/data/withdrawals.json` - Withdrawal requests

## Future Enhancements

- Database integration (MongoDB/PostgreSQL)
- SMS OTP option
- Payment gateway integration
- Advanced reporting and analytics
- Mobile app development
- Multi-language support

## Support

For technical support or questions, contact the development team.