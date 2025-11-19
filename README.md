# ToDoApp
A lightweight Todo application built with ASP.NET Core and JavaScript. This project was created as my first step into backend development with C#.
---
## 🚀 Features
- Add new todos  
- Delete todos  
- Mark todos as completed/uncompleted  
- Separate lists for all, completed, and not completed todos  
- Date and day greeting  
- Clean, minimal frontend  
---
## 🧰 Technologies
### Backend
- C#  
- ASP.NET Core Web API  
- Entity Framework Core  

### Frontend
- HTML, CSS, JavaScript  
---
## 📦 API Endpoints
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET    | `/api/todo` | Get all todos |
| POST   | `/api/todo` | Create a new todo |
| PATCH  | `/api/todo/{id}/toggle` | Toggle completed status |
| DELETE | `/api/todo/{id}` | Delete todo |
| GET    | `/api/todo/completed` | Get completed todos |
| GET    | `/api/todo/notcompleted` | Get not completed todos |
| GET    | `/api/todo/filter?title=` | Search todos by title |
---



