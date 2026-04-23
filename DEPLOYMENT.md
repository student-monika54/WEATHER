# Weather App Deployment Guide

## 1. Local Docker run

1. Create a `.env` file in the project root with your OpenWeather key:

```env
API_KEY=your_openweather_api_key_here
```

2. Build and start the app:

```bash
docker compose up --build
```

3. Open the app:

```text
Frontend: http://localhost:8080
Backend:  http://localhost:5000/health
```

The frontend calls `/api/weather`, and Nginx forwards that to the backend container.

## 2. Deploy backend to Render

1. Push this repository to GitHub.
2. In Render, create a new **Web Service**.
3. Connect the GitHub repository.
4. Use these settings:

```text
Root Directory: backend
Build Command: npm install
Start Command: npm start
```

5. Add an environment variable:

```text
API_KEY = your_openweather_api_key_here
```

6. Deploy and copy the public Render URL.
7. Update `frontend/vercel.json` and replace `YOUR-RENDER-BACKEND-URL` with your real Render domain.

## 3. Deploy frontend to Vercel

1. In Vercel, import the same GitHub repository.
2. Set the **Root Directory** to `frontend`.
3. Keep the framework as static/other if Vercel asks.
4. Deploy.
5. Vercel serves `index.html` and rewrites `/api/*` requests to Render.

## 4. Final check

1. Open the Vercel site.
2. Enter a city name.
3. Confirm weather results appear.
4. If it fails, check the Render logs first, then confirm the Vercel rewrite URL is correct.