# Task Management System

A comprehensive task management application built with React frontend and Node.js/Express backend with MongoDB database.

## Features

### Core Task Management
- ✅ **Task Creation**: Create tasks with title, description, due date, and priority
- ✅ **Task List**: View all tasks with load more functionality
- ✅ **Task Details**: Detailed view of individual tasks
- ✅ **Task Editing**: Update task details, including title, description, and due date
- ✅ **Task Deletion**: Delete tasks with confirmation dialog
- ✅ **Task Status Update**: Mark tasks as pending, in-progress, or completed

### User Management
- ✅ **User Authentication**: Secure login/register system with JWT tokens

### Priority Management
- ✅ **Priority Lists**: Update Task's priority through editing tasks.
- ✅ **Color Coding**: Visual priority identification with color-coded lists
- ✅ **Priority Levels**: Low, Medium, High, and Urgent priorities

### Additional Features
- ✅ **Responsive Design**: Modern, mobile-friendly UI
- ✅ **Real-time Updates**: AJAX-based task management
- ✅ **Task Assignment**: Assign tasks to specific users
- ✅ **Overdue Indicators**: Visual indicators for overdue tasks

## Technology Stack

### Backend
- Node.js with Express.js
- MongoDB with Mongoose
- JWT for authentication
- bcryptjs for password hashing
- CORS enabled for cross-origin requests

### Frontend
- React 18 with functional components and hooks
- React Router for navigation
- Axios for API calls
- CSS3 with modern styling

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```



3. Create a `.env` file in the server directory:
```env
MONGODB_URI=mongodb://localhost:27017/taskmanagement
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
PORT=5000
```

4. Start the server:
```bash
# Development mode
npm run dev

# Production mode
npm start
```

### Frontend Setup

1. Navigate to the client directory:
```bash
cd client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The application will be available at `http://localhost:5173` and the API at `http://localhost:5000`.

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user

### Tasks
- `GET /api/tasks` - Get all tasks 
- `GET /api/tasks/:id` - Get specific task
- `POST /api/tasks` - Create new task
- `PUT /api/tasks/:id` - Update task
- `DELETE /api/tasks/:id` - Delete task
- `PATCH /api/tasks/:id/status` - Update task status
- `PATCH /api/tasks/:id/priority` - Update task priority

## Usage

### Getting Started
1. Register a new account or login
2. Create your first task using the "Create New Task" button
3. Click on tasks to view details or edit them
   
### Task Management
- **Create**: Click "Create New Task" and fill in the form
- **Edit**: Click the "Edit" button on any task card
- **Delete**: Click the "Delete" button and confirm
- **Complete**: Click the "Complete" button to mark as done
- **Priority**: Drag tasks between priority columns
- **Assign**: Assign tasks to other users during creation/editing

## Project Structure

```
task-management/
├── client/                 # Vite frontend
│   ├── public/
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── contexts/       # React contexts
│   │   └── App.jsx        # Main app component
│   └── package.json
├── server/                 # Node.js backend
│   ├── controllers/        # Route controllers
│   ├── middleware/         # Custom middleware
│   ├── models/            # Database models
│   ├── routes/            # API routes
│   ├── index.js           # Server entry point
│   └── package.json
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the ISC License.
