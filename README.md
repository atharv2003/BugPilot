# 🐛 BugPilot - Bug Tracking & Test Case Management System

[![Node.js](https://img.shields.io/badge/Node.js-18+-green.svg)](https://nodejs.org/)
[![React](https://img.shields.io/badge/React-18.2.0-blue.svg)](https://reactjs.org/)
[![MongoDB](https://img.shields.io/badge/MongoDB-7.5+-green.svg)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-4.18.2-gray.svg)](https://expressjs.com/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)

> A modern, full-stack bug tracking and test case management system built with React, Node.js, Express, and MongoDB. Streamline your development workflow with comprehensive bug tracking, user management, and real-time collaboration features.

## ✨ Features

### 🎯 Core Functionality
- **Bug Management**: Create, track, and manage bugs with detailed information
- **User Authentication**: Secure user registration and login system
- **Role-Based Access Control**: Admin, Manager, Tester, and Viewer roles
- **Priority Management**: Low, Medium, and High priority levels
- **Status Tracking**: Open, In Progress, and Closed statuses
- **Assignment System**: Assign bugs to team members
- **Search & Filtering**: Advanced search and filtering capabilities
- **Real-time Dashboard**: Live overview of all bugs and their statuses

### 🛠 Technical Features
- **RESTful API**: Clean and well-documented API endpoints
- **JWT Authentication**: Secure token-based authentication
- **Password Hashing**: Bcrypt encryption for user security
- **MongoDB Integration**: Scalable NoSQL database
- **Responsive Design**: Modern, mobile-friendly UI
- **Error Handling**: Comprehensive error handling and validation
- **Testing**: Jest and Supertest for backend testing

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ 
- **MongoDB** 7.5+
- **npm** or **yarn**

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/BugPilot.git
   cd BugPilot
   ```

2. **Install backend dependencies**
   ```bash
   cd Backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../Frontend
   npm install
   ```

4. **Environment Setup**
   
   Create a `.env` file in the `Backend` directory:
   ```env
   PORT=5000
   MONGO_URI=mongodb://127.0.0.1:27017/bugpilot
   JWT_SECRET=your_super_secret_jwt_key_here
   CORS_ORIGIN=http://localhost:3000
   ```

5. **Start MongoDB**
   ```bash
   # Make sure MongoDB is running on your system
   mongod
   ```

6. **Run the application**
   
   **Terminal 1 - Backend:**
   ```bash
   cd Backend
   npm start
   ```
   
   **Terminal 2 - Frontend:**
   ```bash
   cd Frontend
   npm start
   ```

7. **Access the application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🏗 Project Structure

```
BugPilot/
├── Backend/                 # Node.js/Express backend
│   ├── models/             # MongoDB schemas
│   │   ├── Bug.js         # Bug model with validation
│   │   └── User.js        # User model with authentication
│   ├── routes/             # API route handlers
│   │   ├── bugRoutes.js   # Bug CRUD operations
│   │   └── userRoutes.js  # User authentication routes
│   ├── tests/              # Test files
│   ├── server.js           # Express server setup
│   └── package.json        # Backend dependencies
├── Frontend/                # React frontend
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── Dashboard.js    # Main dashboard view
│   │   │   ├── BugList.js      # Bug listing component
│   │   │   ├── AddBug.js       # Bug creation form
│   │   │   └── Navbar.js       # Navigation component
│   │   ├── api.js          # API client configuration
│   │   ├── App.js          # Main React application
│   │   └── index.js        # React entry point
│   └── package.json        # Frontend dependencies
└── README.md               # This file
```

## 🔌 API Endpoints

### Authentication
- `POST /api/users/register` - User registration
- `POST /api/users/login` - User login

### Bug Management
- `GET /api/bugs` - Get all bugs (with filtering)
- `GET /api/bugs/:id` - Get specific bug
- `POST /api/bugs` - Create new bug
- `PATCH /api/bugs/:id` - Update bug
- `DELETE /api/bugs/:id` - Delete bug

### Query Parameters
- `status` - Filter by bug status
- `priority` - Filter by priority level
- `assignedTo` - Filter by assignee
- `createdBy` - Filter by creator
- `q` - Search in title and description
- `page` - Pagination page number
- `limit` - Items per page

## 🎨 User Interface

### Dashboard
- **Overview**: Real-time bug statistics and summaries
- **Quick Actions**: Fast access to common tasks
- **Recent Bugs**: Latest bug reports and updates

### Bug Management
- **Create Bug**: Intuitive form with validation
- **Bug List**: Sortable table with status indicators
- **Priority Colors**: Visual priority level indicators
- **Status Tracking**: Clear status progression

### Navigation
- **Responsive Design**: Works on all device sizes
- **Intuitive Layout**: Easy-to-use navigation structure
- **Modern UI**: Clean, professional appearance

## 🔒 Security Features

- **Password Hashing**: Bcrypt with salt rounds
- **JWT Tokens**: Secure authentication tokens
- **Input Validation**: Comprehensive data validation
- **CORS Protection**: Configurable cross-origin settings
- **Role-Based Access**: Granular permission system

## 🧪 Testing

### Backend Testing
```bash
cd Backend
npm test
```

### Frontend Testing
```bash
cd Frontend
npm test
```

### E2E Testing (Cypress)
```bash
cd Frontend
npm run cy:open    # Open Cypress UI
npm run cy:run     # Run tests in headless mode
```

## 🚀 Deployment

### Environment Variables
Set the following environment variables for production:

```env
NODE_ENV=production
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
CORS_ORIGIN=your_frontend_domain
```

### Build Frontend
```bash
cd Frontend
npm run build
```

### Deploy Backend
```bash
cd Backend
npm start
```

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style and conventions
- Add tests for new functionality
- Update documentation as needed
- Ensure all tests pass before submitting

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **React** - Frontend framework
- **Express.js** - Backend framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing

## 📞 Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/BugPilot/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/BugPilot/discussions)
- **Email**: your.email@example.com

---

<div align="center">
  <p>Made with ❤️ by the BugPilot Team</p>
  <p>⭐ Star this repository if you found it helpful!</p>
</div>
