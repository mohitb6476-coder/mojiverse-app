# Mojiverse

A production-ready, mobile-first web application designed for Gen Z teenagers. Generates highly personalized vibes and couple compatibility matches with a premium glassmorphic UI.

## Tech Stack
* **Frontend**: React (Vite), Tailwind CSS
* **Backend**: Laravel 11 (REST API), MySQL (or SQLite)

## Deployment Instructions

The application is specifically designed to be easily deployable on low-cost shared hosting (like Hostinger) or modern platforms like Vercel/Netlify.

### 1. Frontend (React + Vite)
The frontend should be compiled to static HTML/JS/CSS.
1. Navigate to the `frontend` folder: `cd frontend`
2. Install dependencies: `npm install`
3. Create a `.env` file with your backend API URL:
   ```env
   VITE_API_URL=https://api.yourdomain.com/api
   ```
4. Build the project: `npm run build`
5. Upload the contents of the `dist/` folder to your Hostinger File Manager (`public_html`) or deploy directly via Netlify/Vercel.

### 2. Backend (Laravel API)
The backend requires a PHP server with MySQL.
1. Navigate to the `backend` folder: `cd backend`
2. Install dependencies: `composer install --optimize-autoloader --no-dev`
3. Copy `.env.example` to `.env`: `cp .env.example .env`
4. Update `.env` with your database credentials:
   ```env
   DB_CONNECTION=mysql
   DB_HOST=127.0.0.1
   DB_PORT=3306
   DB_DATABASE=your_database_name
   DB_USERNAME=your_database_user
   DB_PASSWORD=your_database_password
   ```
5. Generate the application key: `php artisan key:generate`
6. Run database migrations: `php artisan migrate --force`
7. Ensure the CORS configuration in Laravel allows requests from your frontend domain.

### Local Development
To run the app locally for testing:
1. In the `backend` directory, run: `php artisan serve` (Defaults to http://localhost:8000)
2. In the `frontend` directory, run: `npm run dev` (Defaults to http://localhost:5173)

Enjoy the vibes! ✨
