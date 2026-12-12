# 💧 MajiTrack

### Reliable Water. Connected Communities.

**A Community Water Infrastructure Management System built to improve the monitoring, reporting and maintenance of essential community water facilities.**

<p align="center">
  <strong>SDG 6 — Clean Water and Sanitation</strong>
</p>

---

## 🌍 About the Project

Access to reliable water infrastructure is essential for healthy, resilient communities. However, when community water facilities break down, reporting delays, poor maintenance coordination and limited visibility can make it difficult to restore services efficiently.

**MajiTrack** is a web-based Community Water Infrastructure Management System designed to address these challenges through a centralized, role-based platform.

It connects residents, water operators, maintenance technicians and county coordinators, providing a structured way to monitor water-point availability, report infrastructure breakdowns, coordinate maintenance activities and track repair progress.

Rather than relying on disconnected reporting and maintenance processes, MajiTrack brings the entire workflow into one accessible platform.

The project is developed as a practical software solution inspired by community water infrastructure challenges in Kenya.

## 🎯 Project Objectives

- Improve visibility into the operational status of community water points.
- Make it easier for residents to report water infrastructure breakdowns.
- Strengthen coordination between water operators and maintenance technicians.
- Improve accountability through maintenance tracking and repair histories.
- Provide county-level insights into water infrastructure performance.

## ✨ Core Features

### 1. Role-Based Access Control (RBAC)

A secure, role-specific experience with dedicated dashboards and permissions for four user categories:

| Role                   | Responsibilities                                                                   |
| ---------------------- | ---------------------------------------------------------------------------------- |
| **Resident**           | Discover water points, report breakdowns and track submitted reports.              |
| **Water Operator**     | Manage water points, review reports and coordinate maintenance assignments.        |
| **Technician**         | Access assigned jobs, update repair progress and record maintenance activities.    |
| **County Coordinator** | Oversee communities, users, infrastructure performance and system-wide activities. |

### 2. Water Point Management

- Register and manage community water facilities.
- Maintain water-point information and location details.
- Monitor operational statuses.
- Search and filter registered water points.

### 3. Breakdown Reporting

- Submit reports against specific water points.
- Categorize breakdowns and indicate their severity.
- Track report status and maintenance progress.
- Maintain a structured record of reported infrastructure issues.

### 4. Maintenance Coordination

- Allow operators to assign maintenance jobs to technicians.
- Enable technicians to manage their assigned work.
- Record maintenance updates and repair progress.
- Track assignments through the maintenance lifecycle.
- Update water-point operational status following successful repair completion.

### 5. Role-Specific Dashboards

Provide relevant operational insights based on the authenticated user's role, including:

- Water-point availability.
- Breakdown report statistics.
- Pending and completed maintenance activities.
- Technician assignments and repair progress.
- Community-level and county-wide performance indicators.

### 6. Search and Filtering

Quickly locate water points and breakdown reports using available search, status and category filters.

---

## 🛠️ Technology Stack

MajiTrack is built using a modern TypeScript-based full-stack architecture.

| Layer             | Technologies                     |
| ----------------- | -------------------------------- |
| Frontend          | React, Vite, TypeScript          |
| Styling           | Tailwind CSS                     |
| Routing           | React Router                     |
| API Communication | Axios                            |
| Backend           | NestJS, TypeScript               |
| Database          | PostgreSQL                       |
| ORM               | Prisma                           |
| Authentication    | Passport, JWT                    |
| Password Security | Bcrypt                           |
| Authorization     | Role-Based Access Control (RBAC) |
| Deployment        | Vercel, Render                   |

---

## 🏗️ System Architecture

MajiTrack follows a client-server architecture:

1. **React Frontend:** Provides the user interface and role-specific experiences.
2. **NestJS Backend:** Handles business logic, authentication, authorization and API requests.
3. **Prisma ORM:** Manages database interactions and data access.
4. **PostgreSQL:** Stores users, communities, water points, reports and maintenance records.

The frontend communicates with the backend through RESTful API endpoints, while the backend enforces authentication, role permissions and data integrity.

---

## 🚀 Live Application

Experience the deployed MajiTrack application:

| Component         | Link                                                               |
| ----------------- | ------------------------------------------------------------------ |
| **Live Frontend** | [Launch MajiTrack](https://majitrack-6ku3spcte-aj-8962.vercel.app) |
| **Backend API**   | [MajiTrack API](https://majitrack-api.onrender.com/api/v1)         |

_Note: The backend API base URL is provided for reference. It is not necessarily a browsable API documentation page._

## 🔐 Demo Credentials

Use the following accounts to explore the different role-based experiences.

**Demo password for all accounts:** `password123`

| User Role          | Email                       |
| ------------------ | --------------------------- |
| County Coordinator | `coordinator@majitrack.com` |
| Water Operator     | `operator@majitrack.com`    |
| Technician         | `technician@majitrack.com`  |
| Resident           | `resident@majitrack.com`    |

_These are demonstration credentials. Do not use them for real accounts or sensitive information._

---

## 💻 Getting Started — Local Installation

Follow these steps to run MajiTrack locally.

### Prerequisites

Ensure you have the following installed:

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone <https://github.com/Abdijabir21Ali/majitrack>
cd MajiTrack
```

### 2. Configure the Backend

Navigate to the API directory:

```bash
cd api
npm install
```

Create a `.env` file in the `api` directory:

```env
DATABASE_URL="your_postgresql_connection_string"
JWT_SECRET="your_secure_secret"
CLIENT_URL="http://localhost:5173"
```

Apply database migrations and seed the database:

```bash
npx prisma migrate dev
npx prisma db seed
```

Start the backend development server:

```bash
npm run start:dev
```

### 3. Configure the Frontend

Open a separate terminal and navigate to the client directory:

```bash
cd client
npm install
```

Create a `.env` file in the `client` directory:

```env
VITE_API_URL="http://localhost:3000/api/v1"
```

Start the frontend development server:

```bash
npm run dev
```

The application should now be accessible at:

```text
http://localhost:5173
```

_Ensure your environment variable names, ports, scripts and database configuration match the actual project implementation._

---

## 🧪 Testing

Backend unit tests are configured using Vitest.

Run the test suite from the `api` directory:

```bash
npm run test
```

Testing should cover authentication, role permissions, API functionality, validation and the core water-point reporting and maintenance workflows.

---

## 📸 Application Preview

Explore the key interfaces of MajiTrack.

Add screenshots of the actual deployed application in the sections below.

| Interface                    | Screenshot                                                        |
| ---------------------------- | ----------------------------------------------------------------- |
| Authentication               | <img width="942" height="419" alt="Screenshot 2026-12-12 194450" src="https://github.com/user-attachments/assets/024e7ed2-d3f5-414a-9b97-9e1adbd34ca6" />
                  |
| County Coordinator Dashboard | ` <img width="758" height="412" alt="Screenshot 2026-12-12 195849" src="https://github.com/user-attachments/assets/af7dc73d-cdb2-4d94-b193-2a5dd7ceda86" />
` |
| Breakdown Report Timeline    | `<img width="749" height="416" alt="image" src="https://github.com/user-attachments/assets/17fd101f-3b2d-4844-91f3-b1e2af8d19f2" />
`             |

---

## 🔮 Future Enhancements

Potential improvements include:

- Interactive maps for visualizing registered water points.
- Water-quality testing and monitoring records.
- Automated notifications for new reports and maintenance assignments.
- Advanced maintenance performance analytics.
- Image attachments for breakdown reports.
- Improved offline reporting capabilities.

---

## 🌱 Social Impact

MajiTrack supports **United Nations Sustainable Development Goal 6: Clean Water and Sanitation** by focusing on the management and maintenance of community water infrastructure.

By connecting the people who depend on water facilities with the people responsible for maintaining them, the platform demonstrates how technology can support more responsive, transparent and accountable water infrastructure management.

## 👨‍💻 Project Information

**Project:** MajiTrack — Community Water Infrastructure Management System

**Category:** Full-Stack Web Application

**Primary SDG:** SDG 6 — Clean Water and Sanitation

**Development Approach:** Full-stack development using React, NestJS, TypeScript and PostgreSQL.
