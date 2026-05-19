# Air Pollution Monitoring Dashboard

A simple, beginner-friendly live air pollution dashboard built with **React** and **Django**. It fetches live telemetry data completely for free using the Open-Meteo Air Quality API without requiring any external API keys.

## Features

- **Live Data**: View AQI, PM2.5, PM10, NOx, Ozone, and more.
- **Search Location**: Find any city/location globally with built-in geocoding.
- **Visuals**: Hourly trend forecasts and an interactive map view.
- **Simple Deployment**: Comes with a built-in Render setup script (`build.sh`) to deploy both frontend and backend seamlessly as a single free service.

## Local Setup Instructions

### 1. Setup Backend (Django)

Open a terminal in the `pollution_dashboard` folder:

```bash
cd backend
python -m venv venv

# Windows
.\venv\Scripts\activate
# Mac/Linux
source venv/bin/activate

pip install -r ../requirements.txt
python manage.py migrate
python manage.py runserver
```

The Django server will run on `http://localhost:8000`.

### 2. Setup Frontend (React)

Open a *new* terminal in the `pollution_dashboard` folder:

```bash
cd frontend
npm install
npm run dev
```

The React App will run on `http://localhost:5173`. Make sure the Django server is also running so React can fetch data!

## Deploying for Free (Render)

This repository is pre-configured to be deployed as a **single Render Web Service**, saving your free tier limits!

1. Push this folder to a new GitHub repository.
2. Sign up on [Render](https://render.com/).
3. Create a **New Web Service** and connect your GitHub repo.
4. Settings:
   - **Environment**: `Python 3`
   - **Build Command**: `./build.sh`
   - **Start Command**: `cd backend && gunicorn backend.wsgi:application`
   - **Root Directory**: leave blank (root of repo)
5. Under Environment Variables, add `PYTHON_VERSION` with value `3.10.0` or later.
6. Click **Deploy**! Render will install Node, build React, install Python requirements, collect static files, and launch your live dashboard instantly.
