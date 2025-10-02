# Task Manager API & Frontend

A scalable REST API with authentication, role-based access control, and a modern React frontend for task management.

## 🚀 Features

### Backend (Node.js + Express + MongoDB)
- ✅ **User Authentication & Authorization**
  - JWT-based authentication
  - Password hashing with bcrypt
  - Role-based access control (User/Admin)
  - Secure token handling

- ✅ **Task Management CRUD**
  - Create, read, update, delete tasks
  - Task status tracking (pending, in-progress, completed, cancelled)
  - Priority levels (low, medium, high, urgent)
  - Due date management
  - Tag system for categorization

- ✅ **API Features**
  - RESTful API design
  - API versioning (v1)
  - Comprehensive input validation
  - Error handling middleware
  - Rate limiting
  - CORS configuration
  - Swagger API documentation

- ✅ **Security & Scalability**
  - Helmet for security headers
  - Input sanitization
  - Scalable project structure
  - Environment-based configuration

### Frontend (React + Vite + Tailwind CSS)
- ✅ **Authentication UI**
  - Login/Register forms with validation
  - Protected routes
  - JWT token management
  - Auto-logout on token expiry

- ✅ **Task Management Dashboard**
  - Task list with filtering and pagination
  - Create/Edit task modal
  - Task statistics
  - Real-time status updates
  - Responsive design

- ✅ **User Experience**
  - Toast notifications for feedback
  - Loading states
  - Error handling
  - Modern UI with Tailwind CSS

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn

## 🛠️ Installation & Setup

### 1. Clone the repository
```bash
git clone <repository-url>
cd task-manager
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/taskmanager
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
JWT_EXPIRE=7d
```

Start MongoDB (if not running):
```bash
# On Windows
net start MongoDB

# On macOS/Linux
sudo systemctl start mongod
```

Start the backend server:
```bash
npm run dev
```

The API will be available at `http://localhost:5000`
API Documentation: `http://localhost:5000/api-docs`

### 3. Frontend Setup

```bash
cd frontend
npm install
```

Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## 📚 API Documentation

### Base URL
```
http://localhost:5000/api/v1
```

### Authentication Endpoints

#### Register User
```http
POST /auth/register
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password123",
  "role": "user"
}
```

#### Login User
```http
POST /auth/login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "Password123"
}
```

#### Get User Profile
```http
GET /auth/me
Authorization: Bearer <jwt-token>
```

#### Logout
```http
POST /auth/logout
Authorization: Bearer <jwt-token>
```

### Task Endpoints

#### Get All Tasks
```http
GET /tasks?page=1&limit=10&status=pending&priority=high
Authorization: Bearer <jwt-token>
```

#### Create Task
```http
POST /tasks
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "title": "Complete project documentation",
  "description": "Write comprehensive documentation for the API",
  "status": "pending",
  "priority": "high",
  "dueDate": "2024-12-31T23:59:59.000Z",
  "tags": ["documentation", "api", "urgent"]
}
```

#### Get Single Task
```http
GET /tasks/:id
Authorization: Bearer <jwt-token>
```

#### Update Task
```http
PUT /tasks/:id
Authorization: Bearer <jwt-token>
Content-Type: application/json

{
  "title": "Updated task title",
  "status": "in-progress",
  "priority": "medium"
}
```

#### Delete Task
```http
DELETE /tasks/:id
Authorization: Bearer <jwt-token>
```

#### Get Task Statistics
```http
GET /tasks/stats
Authorization: Bearer <jwt-token>
```

### Response Format

All API responses follow this format:

```json
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  }
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "email",
      "message": "Invalid email format"
    }
  ]
}
```

## 🗄️ Database Schema

### User Model
```javascript
{
  name: String (required, 2-50 chars),
  email: String (required, unique, lowercase),
  password: String (required, min 6 chars, hashed),
  role: String (enum: ['user', 'admin'], default: 'user'),
  isActive: Boolean (default: true),
  lastLogin: Date,
  createdAt: Date,
  updatedAt: Date
}
```

### Task Model
```javascript
{
  title: String (required, 3-100 chars),
  description: String (max 500 chars),
  status: String (enum: ['pending', 'in-progress', 'completed', 'cancelled']),
  priority: String (enum: ['low', 'medium', 'high', 'urgent']),
  dueDate: Date (must be future date),
  assignedTo: ObjectId (ref: User, required),
  createdBy: ObjectId (ref: User, required),
  tags: [String] (max 10 tags, 20 chars each),
  isArchived: Boolean (default: false),
  createdAt: Date,
  updatedAt: Date
}
```

## 🔒 Security Features

- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: Secure token-based auth
- **Input Validation**: Comprehensive validation with express-validator
- **Rate Limiting**: 100 requests per 15 minutes per IP
- **CORS Protection**: Configured for specific origins
- **Security Headers**: Helmet middleware
- **SQL Injection Protection**: MongoDB with proper queries
- **XSS Protection**: Input sanitization

## 🚀 Deployment

### Backend Deployment
1. Set production environment variables
2. Use PM2 for process management
3. Configure reverse proxy (Nginx)
4. Set up SSL certificates
5. Configure MongoDB Atlas for production

### Frontend Deployment
1. Build the production bundle: `npm run build`
2. Deploy to Vercel, Netlify, or similar
3. Configure environment variables
4. Update API base URL for production

## 🧪 Testing

### Manual Testing
1. Start both backend and frontend servers
2. Register a new user
3. Login with credentials
4. Create, update, and delete tasks
5. Test different user roles
6. Verify API documentation at `/api-docs`

### API Testing with Postman
Import the Postman collection from the API documentation endpoint.

## 📁 Project Structure

```
task-manager/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   └── Task.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── tasks.js
│   ├── middleware/
│   │   ├── auth.js
│   │   └── validation.js
│   ├── .env
│   ├── index.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── auth/
│   │   │   │   ├── LoginForm.jsx
│   │   │   │   └── RegisterForm.jsx
│   │   │   ├── dashboard/
│   │   │   │   ├── TaskList.jsx
│   │   │   │   ├── TaskItem.jsx
│   │   │   │   ├── TaskForm.jsx
│   │   │   │   └── TaskStats.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   └── ProtectedRoute.jsx
│   │   ├── contexts/
│   │   │   └── AuthContext.jsx
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support, email support@example.com or create an issue in the repository.

## 🔄 Version History

- **v1.0.0** - Initial release with authentication and task management
- **v1.1.0** - Added task statistics and improved UI
- **v1.2.0** - Enhanced security and error handling

---

**Note**: Remember to change the JWT secret and other sensitive configuration values before deploying to production!
