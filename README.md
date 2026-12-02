# Slaves of Stereotypes
Online clothing store with worldwide delivery.

Навчальний стартовий шаблон, не готовий магазин.

## Local setup (Windows PowerShell)
Install Git, Node.js 22+ and PostgreSQL. Clone this repository:
```powershell
git clone https://github.com/lizafilipova/slaves-of-stereotypes.git
cd slaves-of-stereotypes
```
Create a PostgreSQL database `sos_store` using pgAdmin or `createdb -U postgres sos_store`. Run `psql -U postgres -d sos_store -f database/schema.sql` from the root (or execute the SQL in pgAdmin).

Terminal 1:
```powershell
cd backend
Copy-Item .env.example .env
# Edit .env with your local PostgreSQL password
npm install
npm run dev
```
Terminal 2 (from repository root):
```powershell
cd frontend
npm install
npm run dev
```
Open http://localhost:5173. API: http://localhost:3001/api/products. Never commit .env.

Jira: https://projects3.atlassian.net/jira/software/projects/SS/boards/2
