# Employee Management System deployment

This folder combines the React/Vite frontend and Spring Boot backend into one
Railway service. Spring Boot serves the built frontend and the `/api` endpoints
from the same public origin.

## Local development

Run the backend from `backend/` with Java 21 and MySQL environment variables
set (`MYSQLHOST`, `MYSQLPORT`, `MYSQLDATABASE`, `MYSQLUSER`, `MYSQLPASSWORD`,
and `JWT_SECRET`). In another terminal, run the frontend:

```powershell
Set-Location frontend
npm ci
npm run dev
```

Vite proxies `/api` requests to `http://localhost:8080` during development.
The production frontend uses the same relative `/api` paths and needs no
browser-visible API URL or frontend secret.

## Railway deployment

1. Create a **new private GitHub repository** for this deployment folder. From
   this already-initialized folder, commit the source, add the new repository
   as `origin`, and push the `main` branch:

   ```powershell
   git add .
   git commit -m "Prepare Employee Management System deployment"
   git remote add origin <private-github-repo-url>
   git push -u origin main
   ```

   Do not copy `.env` files or credentials into the repository.
2. In Railway, create a project and deploy that GitHub repository. The root
   `Dockerfile` builds Vite, copies its output into Spring Boot's static
   resources, and packages both into one Java 21 application.
3. Add a Railway **MySQL** service to the same project.
4. In the application service's Variables, use Railway's reference picker to
   map `MYSQLHOST`, `MYSQLPORT`, `MYSQLDATABASE`, `MYSQLUSER`, and
   `MYSQLPASSWORD` to the corresponding variables from the MySQL service.
5. Add `JWT_SECRET` as a Railway-only secret variable. Use a unique,
   cryptographically random value of at least 32 bytes. Never put it in source
   files, Docker build arguments, or the Git repository. The application fails
   to start if the variable is missing or too short.
6. Deploy the application service, then use Railway's networking settings to
   generate its public domain. That one URL serves the React pages and `/api`.
   Railway supplies the runtime port; no frontend or API domain needs to be
   configured separately.
7. Check the deployment logs and open the generated domain. Sign in, exercise
   employee CRUD, and refresh `/employees` or `/dashboard` directly to verify
   that the frontend route fallback works.

Spring Boot reads the database and JWT settings from environment variables;
database passwords and the JWT signing key are not stored in this repository.
Hibernate retains the existing `update` schema behavior. A newly provisioned
Railway database starts empty; import existing records separately if they need
to be retained, and never commit a database dump containing sensitive data.

The backend currently allows unauthenticated `POST /api/auth/register`. The
frontend has no registration page, but review whether public administrator
registration is intended before sharing the public URL.
