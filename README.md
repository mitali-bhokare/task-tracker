# Task Tracker

A full-stack task management application built with Django REST Framework backend and React TypeScript frontend. This application allows users to create and view tasks in a clean, modern interface.

## 🚀 Features

- **Add Tasks**: Create new tasks with a simple title input
- **View Tasks**: Display all tasks in a clean, organized list
- **Real-time Updates**: Tasks are automatically refreshed after creation
- **Responsive Design**: Modern UI built with Chakra UI components
- **RESTful API**: Clean API endpoints for task management

## 🏗️ Architecture

### Backend (Django REST Framework)
- **Framework**: Django 4.2.23 with Django REST Framework
- **Database**: SQLite (development)
- **API**: RESTful endpoints for task operations
- **CORS**: Configured for cross-origin requests from frontend

### Frontend (React TypeScript)
- **Framework**: React 19.1.1 with TypeScript
- **UI Library**: Chakra UI v3 for modern, accessible components
- **HTTP Client**: Axios for API communication
- **Build Tool**: Create React App with TypeScript template

## 📁 Project Structure

```
task-tracker/
├── backend/                    # Django REST Framework API
│   ├── manage.py              # Django management script
│   ├── db.sqlite3             # SQLite database
│   ├── tasktracker/           # Main Django project
│   │   ├── settings.py        # Django configuration
│   │   ├── urls.py            # Main URL routing
│   │   ├── wsgi.py            # WSGI application
│   │   └── asgi.py            # ASGI application
│   └── tasks/                 # Tasks Django app
│       ├── models.py          # Task data model
│       ├── views.py           # API view functions
│       ├── serializers.py     # Data serialization
│       ├── urls.py            # App URL routing
│       ├── admin.py           # Django admin configuration
│       └── migrations/        # Database migrations
└── frontend/                  # React TypeScript application
    ├── package.json           # Node.js dependencies
    ├── tsconfig.json          # TypeScript configuration
    ├── public/                # Static assets
    │   ├── index.html         # Main HTML template
    │   └── ...               # Icons and manifest files
    └── src/                   # React source code
        ├── App.tsx            # Main application component
        ├── index.tsx          # Application entry point
        └── ...               # Additional React files
```

## 🛠️ Technology Stack

### Backend Technologies
- **Python 3.x** - Programming language
- **Django 4.2.23** - Web framework
- **Django REST Framework** - API framework
- **django-cors-headers** - CORS handling
- **SQLite** - Database (development)

### Frontend Technologies
- **React 19.1.1** - UI library
- **TypeScript 4.9.5** - Type-safe JavaScript
- **Chakra UI 3.25.0** - Component library
- **Axios 1.11.0** - HTTP client
- **Framer Motion** - Animation library
- **Testing Library** - Testing utilities

## 📊 Database Schema

### Task Model
```python
class Task(models.Model):
    id = models.BigAutoField(primary_key=True)  # Auto-generated
    title = models.CharField(max_length=255)    # Task title
    created_at = models.DateTimeField(auto_now_add=True)  # Creation timestamp
```

## 🔌 API Endpoints

### Base URL: `http://localhost:8000/api/`

| Method | Endpoint | Description | Request Body |
|--------|----------|-------------|--------------|
| GET | `/tasks/` | Retrieve all tasks | None |
| POST | `/tasks/create/` | Create a new task | `{"title": "Task title"}` |
| DELETE | `/tasks/delete/<id>/` | Delete a specific task | None |


### API Response Examples

**GET /api/tasks/**
```json
[
  {
    "id": 1,
    "title": "Complete the project",
    "created_at": "2025-08-27T10:30:00Z"
  },
  {
    "id": 2,
    "title": "Review code",
    "created_at": "2025-08-27T11:15:00Z"
  }
]
```

**POST /api/tasks/create/**
```json
{
  "id": 3,
  "title": "New task",
  "created_at": "2025-08-27T12:00:00Z"
}
```

**DELETE /api/tasks/delete/3/**
```json
{
  "message": "Task deleted successfully"
}
```

## 🚀 Getting Started

### Prerequisites
- Python 3.8+ installed
- Node.js 16+ and npm installed
- Git installed

### Backend Setup

**Important**: The backend runs in a Python virtual environment to isolate dependencies and avoid conflicts with system packages.

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Create virtual environment**
   ```bash
   python -m venv venv
   # or if you have Python 3 specifically:
   python3 -m venv venv
   ```

3. **Activate virtual environment**
   ```bash
   # On macOS/Linux:
   source venv/bin/activate
   
   # On Windows:
   venv\Scripts\activate
   
   # You should see (venv) in your terminal prompt when activated
   ```

4. **Install dependencies**
   ```bash
   pip install django djangorestframework django-cors-headers
   ```

5. **Run migrations**
   ```bash
   python manage.py migrate
   ```

6. **Start development server**
   ```bash
   python manage.py runserver
   ```

The backend API will be available at `http://localhost:8000`

**Note**: Always ensure your virtual environment is activated (you'll see `(venv)` in your terminal prompt) before running Django commands or installing packages.

### Frontend Setup

1. **Navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm start
   ```

The frontend application will be available at `http://localhost:3000`

## 🧪 Running the Application

1. **Start the backend server** (Terminal 1):
   ```bash
   cd backend
   # Activate virtual environment first
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   # Run the server
   python manage.py runserver
   ```

2. **Start the frontend server** (Terminal 2):
   ```bash
   cd frontend
   npm start
   ```

3. **Access the application**:
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8000/api/

**Important**: The backend must run in the virtual environment. Always activate it with `source venv/bin/activate` before running Django commands.

## 🧪 Testing

### Backend Testing
```bash
cd backend
python manage.py test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🔧 Configuration

### Backend Configuration (settings.py)
- **DEBUG**: Set to `True` for development
- **CORS_ALLOW_ALL_ORIGINS**: Set to `True` for development
- **Database**: SQLite for development (configurable for production)
- **Installed Apps**: Includes REST framework and CORS headers

### Frontend Configuration
- **TypeScript**: Strict mode enabled
- **Chakra UI**: Custom theme system configured
- **API Base URL**: Configured for localhost development

## 🚀 Deployment

### Backend Deployment
1. Set `DEBUG = False` in settings.py
2. Configure production database
3. Set up proper CORS origins
4. Configure static files serving
5. Use WSGI server like Gunicorn

### Frontend Deployment
1. Build the production bundle:
   ```bash
   npm run build
   ```
2. Serve the `build` directory with a web server
3. Update API URLs for production backend

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 Development Notes

### Code Structure
- **Backend**: Follows Django best practices with separate apps
- **Frontend**: Component-based architecture with TypeScript
- **API**: RESTful design with proper HTTP methods
- **State Management**: React hooks for local state
- **Styling**: Chakra UI for consistent design system

### Future Enhancements
- [ ] Task completion/deletion functionality
- [ ] Task editing capabilities
- [ ] User authentication and authorization
- [ ] Task categories and tags
- [ ] Due dates and reminders
- [ ] Task search and filtering
- [ ] Data persistence improvements
- [ ] Enhanced error handling
- [ ] Loading states and better UX

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🐛 Troubleshooting

### Common Issues

**CORS Errors**
- Ensure `django-cors-headers` is installed and configured
- Check that CORS middleware is properly ordered in settings

**API Connection Issues**
- Verify backend server is running on port 8000
- Check frontend API URLs match backend configuration

**Node.js/npm Issues**
- Ensure Node.js version 16+ is installed
- Clear npm cache if needed: `npm cache clean --force`

**Python/Django Issues**
- Ensure virtual environment is activated (you should see `(venv)` in your terminal prompt)
- Check Python version compatibility
- Run migrations if database issues occur
- If Django is not found, make sure you're in the activated virtual environment and have installed the dependencies

**Virtual Environment Issues**
- If `python -m venv venv` fails, try `python3 -m venv venv`
- To deactivate the virtual environment, simply run: `deactivate`
- To reactivate: `source venv/bin/activate` (macOS/Linux) or `venv\Scripts\activate` (Windows)
- If you accidentally install packages outside the virtual environment, delete the `venv` folder and recreate it

## 📞 Support

For questions or issues, please open an issue in the GitHub repository or contact the development team.

---

Built with ❤️ using Django REST Framework and React TypeScript
