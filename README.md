## Project Name
    MonitorMyAPI

## Project Start Commands
    python3 main.py
        ├── frontend --> http://localhost:3000
        ├── backend  --> http://localhost:8000

## Project Structure
    api_monitoring/
    │
    ├── apps/
    │   ├── api_service/
    |   |    ├── routes.py                  # 🚦 Central file to define all API endpoints (similar to routes/index.js in Node.js)
    |   |    │                              #    - This includes routes for auth, user, collection, logs, etc.
    |   |    │
    |   |    ├── main.py                    # 🚀 Entry point of the API app (like app.js or server.js in Express)
    |   |    │                              #    - You run this to start the FastAPI server
    |   |    │
    |   |    ├── controllers/               # 🧠 Logic for handling API requests (like Express route handlers/controllers)
    |   |    │   ├── auth_controller.py     # Handles login, signup, forgot/reset password
    |   |    │   ├── user_controller.py     # Handles getting/updating user profile
    |   |    │   ├── monitor_controller.py  # Starts monitoring jobs
    |   |    │   └── report_controller.py   # Fetches logs/reports for a user
    |   |    │
    |   |    ├── services/                  # ⚙️ Business logic (called by controllers)
    |   |    │   ├── auth_service.py        # Handles user registration, login, token creation
    |   |    │   ├── user_service.py        # Handles database operations for users
    |   |    │   ├── monitor_service.py     # Executes Postman collections and saves logs
    |   |    │   └── report_service.py      # Reads logs, summarizes pass/fail, analytics
    |   |    │
    |   |    ├── models/                    # 📦 MongoDB models (like Mongoose schemas)
    |   |    │   ├── user.py                # User model/schema (email, password, etc.)
    |   |    │   └── monitoring.py          # Monitoring schema (collection info, log files)
    |   |    │
    |   |    ├── config/                    # ⚙️ Configuration (like .env, DB setup)
    |   |    │   ├── db.py                  # Connects to MongoDB using PyMongo or Beanie
    |   |    │   └── settings.py            # Loads config variables from .env
    |   |    │
    |   |    ├── utils/                     # 🧰 Helper functions used everywhere
    |   |    │   ├── auth.py                # JWT encoding/decoding, password hashing
    |   |    │   └── logger.py              # Custom logging formatter (logs to console or file)
    |   |    │
    |   |    ├── .env                       # 🔐 Environment variables (e.g., DB URI, JWT secret)
    |   |    │                              #    - Never commit this file to GitHub!
    |   |    │
    |   |    └── requirements.txt          # 📦 Python dependencies (like package.json in Node.js)
    |   |                                  #    - Run `pip install -r requirements.txt`
    │
    ├── script/
    │   ├── monitor.py
    │   ├── config.py
    │   ├── utils.py
    │   ├── .env
    │   └── requirements.txt
    │
    ├── storage/
    │   ├── collections/
    │   ├── reports/
    │   └── README.md
    │
    ├── frontend/
    │   ├── public/
    │   ├── src/
    │   │   ├── pages/
    │   │   │   ├── index.tsx
    │   │   │   ├── login.tsx
    │   │   │   ├── signup.tsx
    │   │   │   ├── forgot-password.tsx
    │   │   │   ├── reset-password.tsx
    │   │   │   ├── dashboard.tsx
    │   │   │   ├── user.tsx
    │   │   │   └── collections/
    │   │   │       ├── index.tsx           # List of user's collections
    │   │   │       ├── [id].tsx            # View/Edit a collection
    │   │   │       └── create.tsx
    │   │   ├── components/
    │   │   │   ├── Auth/
    │   │   │   ├── Dashboard/
    │   │   │   ├── Collection/
    │   │   │   └── Logs/
    │   │   ├── services/                   # API calls (e.g. login, createCollection)
    │   │   ├── context/                    # Auth context (user state)
    │   │   └── utils/
    │   ├── .env.local
    │   └── package.json
    │
    ├── tests/
    │   ├── api_service/
    │   ├── script/
    │   └── frontend/
    │
    ├── docker-compose.yml
    ├── README.md
    └── .gitignore

## Features
    Key Function

## Configuration
    Env Templates
        └── api_services


        └── frontend


        └── scripts
        


## License


## Contact/ Author Info
    Email: ssingh77022@gmail.com