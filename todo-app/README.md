# Taskr — Full-Stack Todo App

A clean, production-quality Todo application built with **Django REST Framework** (backend) and **React + Vite** (frontend).

---

## Tech Stack

| Layer     | Technology                              |
|-----------|-----------------------------------------|
| Backend   | Python 3.11+, Django 5, DRF, SQLite     |
| Frontend  | React 18, Vite, CSS Modules, Axios      |
| API style | REST (JSON)                             |

---

## Features

- ✅ Create, read, update, delete tasks
- 🏷 Priority levels: Low / Medium / High
- 📅 Optional due dates with overdue highlighting
- 🔍 Live search + filter by status and priority
- ☑️ Bulk select → mark done / mark pending / delete
- 📊 Progress bar with live stats
- 🌑 Dark editorial design

---

## Quick Start

### Prerequisites
- Python 3.11+ and `pip`
- Node.js 18+ and `npm`

### One-command setup
```bash
bash setup.sh
```

### Manual setup

**Backend**
```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate        # Windows: .venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver       # → http://localhost:8000
```

**Frontend** (new terminal)
```bash
cd frontend
npm install
npm run dev                      # → http://localhost:5173
```

Open **http://localhost:5173** in your browser.

---

## API Reference

| Method | Endpoint                    | Description          |
|--------|-----------------------------|----------------------|
| GET    | `/api/todos/`               | List all todos       |
| POST   | `/api/todos/`               | Create todo          |
| GET    | `/api/todos/<id>/`          | Get one todo         |
| PUT    | `/api/todos/<id>/`          | Full update          |
| PATCH  | `/api/todos/<id>/`          | Partial update       |
| DELETE | `/api/todos/<id>/`          | Delete todo          |
| GET    | `/api/todos/stats/`         | Summary statistics   |
| POST   | `/api/todos/bulk-delete/`   | Bulk delete by IDs   |
| PATCH  | `/api/todos/bulk-complete/` | Bulk toggle complete |

### Query parameters (GET `/api/todos/`)
| Param       | Example           | Description              |
|-------------|-------------------|--------------------------|
| `completed` | `true` / `false`  | Filter by status         |
| `priority`  | `low/medium/high` | Filter by priority       |
| `search`    | `meeting`         | Search title/description |
| `ordering`  | `-created_at`     | Sort field               |

---

## Project Structure

```
todo-app/
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   ├── todo_backend/
│   │   ├── settings.py
│   │   └── urls.py
│   └── todos/
│       ├── models.py
│       ├── serializers.py
│       ├── views.py
│       ├── urls.py
│       └── admin.py
└── frontend/
    ├── package.json
    ├── vite.config.js
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── api.js
        └── components/
            ├── TodoForm.jsx
            ├── TodoItem.jsx
            └── StatsBar.jsx
```

---

## Django Admin

Create a superuser to access the admin panel at `/admin/`:
```bash
cd backend
source .venv/bin/activate
python manage.py createsuperuser
```
