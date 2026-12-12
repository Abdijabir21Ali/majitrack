# Individual Contribution Log

Since this was developed individually, all contributions were made by Abdijabir Ali.

### Backend & Database
- Designed the PostgreSQL relational schema using Prisma ORM (8 models, 4 enums).
- Built a secure NestJS API with JWT authentication and Bcrypt password hashing.
- Implemented Role-Based Access Control (RBAC) restricting routes to Residents, Operators, Technicians, and Coordinators.
- Developed complex workflows: Automated maintenance transactions (auto-updating water point status upon job completion).
- Wrote unit tests for maintenance conflict checks using Vitest.

### Frontend
- Built a responsive React SPA using Vite, React Router, and Axios.
- Developed a premium split-screen authentication UI with Tailwind CSS.
- Created role-specific dashboards with real-time statistics and search/filtering.
- Implemented a visual timeline for maintenance progress.

### Deployment
- Deployed the database to Neon, backend to Render, and frontend to Vercel.
