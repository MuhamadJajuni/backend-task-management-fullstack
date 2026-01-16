# 🛠 Backend - Task Management System

NestJS + PostgreSQL backend untuk **Task Management System** dengan REST API & JWT Authentication.

---

## ⚡ Tech Stack
- **Framework**: NestJS  
- **Database**: PostgreSQL  
- **ORM**: TypeORM  
- **Auth**: JWT  

---

## 🚀 Setup
```bash
# Clone repo
git clone https://github.com/MuhamadJajuni/backend-task-management-fullstack.git
cd backend

# Install dependencies
npm install

# Buat .env (contoh)
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=yourpassword
DB_NAME=task_management
JWT_SECRET=your_jwt_secret

# Jalankan server
npm run start:dev
📌 API Endpoints
Method	Endpoint	Description
POST	/auth/login	User login
POST	/auth/register	Register user
GET	/tasks	Get all tasks
POST	/tasks	Create task
PUT	/tasks/:id	Update task
DELETE	/tasks/:id	Delete task

```
