# NextHire

> **Full-Stack AI-Powered Job Portal & Recruitment Management System**

[![Live Site](https://img.shields.io/badge/Live_Demo-nexthire.hostless.site-4F46E5?style=flat&logo=googlechrome&logoColor=white)](https://nexthire.hostless.site)
[![Node.js](https://img.shields.io/badge/Node.js-22+-43853D?style=flat&logo=node.js&logoColor=white)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-4.21.2-000000?style=flat&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-18.3.1-61DAFB?style=flat&logo=react&logoColor=black)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6.0.5-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Mongoose_8.9.5-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4.0.9-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![Groq AI](https://img.shields.io/badge/Groq_AI-GPT--OSS_120B-F55036?style=flat&logo=groq&logoColor=white)](https://groq.com/)
[![Cloudinary](https://img.shields.io/badge/Cloudinary-Media_Storage-3448C5?style=flat&logo=cloudinary&logoColor=white)](https://cloudinary.com/)

---

## 1. Project Title & Tagline

**NextHire** is a modern, full-stack recruitment platform and career development ecosystem built on the MERN stack. It bridges the gap between job candidates and hiring teams by pairing real-time applicant tracking with the Groq API (`openai/gpt-oss-120b`)—automating PDF resume parsing and powering interactive, multi-stage mock technical interviews.

---

## 2. Overview

### What It Is
NextHire is a full-stack web application designed to handle the end-to-end recruitment lifecycle. Built as a decoupled client-server architecture with a **Layered Express/Node.js backend** and a **Feature-Based React 18/Vite frontend**, NextHire provides dedicated portals for both job seekers (`student`) and employers (`recruiter`).

### Problem It Solves
- **High Application Friction:** Traditional platforms require candidates to repeatedly type skills, experience, and contact information into lengthy manual forms.
- **Unprepared Candidates:** Applicants rarely have access to customized, job-specific technical interview practice before speaking to a hiring manager.
- **Recruiter Overhead:** Hiring teams frequently sift through unstructured candidate pools without clear analytics on skill supply, acceptance ratios, or candidate pipelines.

### Why It Was Developed
NextHire was engineered to demonstrate how modern LLMs (via the Groq API using `openai/gpt-oss-120b`) can be natively woven into recruitment workflows. Instead of treating AI as an external gimmick, NextHire integrates generative models directly into document ingestion (extracting schema-conforming user profiles from raw PDF byte streams) and candidate preparation (conducting role-specific, context-aware 5-stage simulated interviews).

### Target Audience
- **Job Candidates (`student`):** Candidates seeking curated software and tech opportunities, automated profile building via PDF resume upload, and targeted AI mock interview practice with instant feedback.
- **Hiring Managers & Recruiters (`recruiter`):** Employers needing to manage corporate profiles, post job vacancies, track candidate pipelines across review stages, and analyze talent demographics via rich graphical dashboards.

---

## 3. Key Features

- **🤖 Groq AI Context-Aware Mock Interview Simulator:**
  An in-browser conversational interview simulator powered by `groq-sdk` with automatic model fallback. The engine ingests the specific job's title, description, and requirements alongside the applicant's bio and skills. It generates a warm opening question, conducts 5 progressive technical and behavioral interview rounds, evaluates candidate responses, and renders final actionable feedback accompanied by an authoritative performance score (`SCORE: X/10`).

- **📄 AI-Powered PDF Resume Parser & Direct Cloud Ingestion:**
  Candidates can upload raw PDF resumes (up to 5MB). The backend validates the `%PDF-` signature, extracts text in memory using `pdf-parse`, prompts Groq (`openai/gpt-oss-120b` in JSON mode) to output a structured JSON schema (`fullname`, `phoneNumber`, `bio`, `skills`, `education`, `experience`), auto-updates the user's MongoDB profile, and streams the PDF buffer directly to Cloudinary via `upload_stream()` over HTTPS.

- **☁️ Stateless Memory-Based Uploads (Read-Only FS Safe):**
  All image and PDF uploads (`profilePhoto`, `resume`, and company `logo`) use `multer.memoryStorage()` with magic-byte signature validation and bounded concurrent Cloudinary `upload_stream()` transfers—requiring zero local disk writes and operating seamlessly on read-only container filesystems like Hostless.

- **📊 Comprehensive Recruiter Analytics Dashboard:**
  An interactive metrics suite built with Recharts. Recruiters can monitor real-time recruitment KPIs including total job postings, aggregate applicant volume, review status distributions (`pending`, `accepted`, `rejected`), top 10 applicant skills frequency distributions, monthly application trend lines via `date-fns`, and top-performing job listings with calculated acceptance rates.

- **🔐 Dual-Layer Authentication & Role-Based Access Control:**
  Hybrid authentication architecture using JSON Web Tokens (JWT). The backend issues `httpOnly`, conditional `sameSite: "None"` cookies while returning a bearer token fallback in the response body. A centralized Axios instance dynamically attaches bearer tokens from `localStorage`, ensuring smooth session persistence across cross-domain and mobile Safari environments. Recruiters can log in with either their email or company username.

- **🏢 Multi-Company & Job Lifecycle Management:**
  Recruiters can register multiple corporate entities with custom logos hosted on Cloudinary over HTTPS, draft and publish structured job listings (salary, numeric/labeled experience levels, requirements, vacancy count), and manage applicants in dedicated data tables.

- **🎯 Real-Time Job Discovery & Filtering:**
  Candidates can browse active jobs with backend search queries (MongoDB `$regex` matching on job titles and descriptions) and client-side multi-facet filters (role type, geographic location, and salary ranges).

- **📁 Unified Applicant Tracking System (ATS):**
  Candidates can apply to jobs with duplicate application protection. Recruiters can inspect applicants per posting, view HTTPS Cloudinary-hosted resumes directly in the browser, and transition candidate status between `pending`, `accepted`, and `rejected`.

- **🎨 Enterprise Glassmorphism UI & Responsive Layout:**
  Crafted using Tailwind CSS v4, Radix UI primitives, Lucide React iconography, Framer Motion animations, and Redux Persist state management.

---

## 4. Tech Stack

### Frontend Application
| Category | Technology | Version | Purpose in NextHire |
|---|---|---|---|
| **Core Framework** | React | `^18.3.1` | Component-based user interface rendering |
| **Build Tool** | Vite | `^6.0.5` | Fast HMR dev server and optimized production bundling |
| **Routing** | React Router DOM | `^7.2.0` | Client-side routing, role-protected routes, and navigation |
| **State Management** | Redux Toolkit | `^2.6.0` | Feature-sliced state for auth, jobs, companies, and applications |
| **State Persistence** | Redux Persist | `^6.0.0` | LocalStorage session persistence across page refreshes |
| **Styling & Design** | Tailwind CSS | `^4.0.9` | Utility-first styling with `@tailwindcss/vite` |
| **UI Primitives** | Radix UI | Various | Accessible headless components (Dialog, Select, Popover, Avatar) |
| **Icons & Motion** | Lucide React / Framer Motion | `^0.476.0` / `^12.5.0` | Modern SVG iconography and micro-interactions |
| **Data Visualization**| Recharts | `^3.8.1` | Bar charts, line charts, and donut charts for recruiter analytics |
| **HTTP Client** | Axios | `^1.8.1` | Centralized API instance with Authorization header interceptor |
| **Feedback** | Sonner | `^2.0.1` | Rich toast notifications |

### Backend Application
| Category | Technology | Version | Purpose in NextHire |
|---|---|---|---|
| **Runtime** | Node.js (ESM) | `22+` | Server execution environment using native ES Modules & `node:test` |
| **Server Framework**| Express.js | `^4.21.2` | REST API routing, middleware chaining, and HTTP server |
| **Database ODM** | Mongoose | `^8.9.5` | Schema definition, indexes, getters, and MongoDB Atlas queries |
| **Authentication** | JSON Web Token | `^9.0.2` | Stateless cryptographic JWT token signing and verification |
| **Password Security**| bcryptjs | `^2.4.3` | Salted password hashing (10 salt rounds) |
| **AI Integration** | `groq-sdk` | `^1.6.0` | Groq API SDK (`openai/gpt-oss-120b`) for resume parsing & mock interview |
| **Document Parser** | `pdf-parse` | `^1.1.1` | In-memory text extraction from uploaded resume PDF buffers |
| **Cloud Storage** | Cloudinary SDK | `^2.0.1` | Direct `upload_stream()` HTTPS storage for images and raw PDFs |
| **File Ingestion** | Multer | `^1.4.5-lts.1` | In-memory multipart handling (`memoryStorage`) with size/count limits |
| **Date Handling** | date-fns | `^4.1.0` | Date manipulation and monthly analytics grouping |
| **Cross-Origin** | CORS | `^2.8.5` | Cross-Origin Resource Sharing with dynamic origin allowlist |

### Database & Cloud Infrastructure
| Component | Platform / Service | Purpose |
|---|---|---|
| **Primary Database** | MongoDB Atlas | Managed NoSQL document store for Users, Jobs, Companies, Applications |
| **Cloud Media Storage** | Cloudinary | HTTPS CDN storage for images (logos, photos) and raw PDFs (resumes) |
| **AI Engine** | Groq Cloud (`openai/gpt-oss-120b`) | Ultra-fast LLM inference for resume parsing and dynamic interview chat |
| **Frontend Hosting** | Hostless (`https://nexthire.hostless.site`) | Production SPA hosting |
| **Backend Hosting** | Hostless | Read-only container API hosting with `trust proxy` |

---

## 5. System Architecture

NextHire follows a decoupled client-server architecture: a **Feature-Based** React SPA on the frontend and a **Layered Architecture** (`Route → Middleware → Controller → Service → Model → MongoDB`) on the Express backend.

```mermaid
flowchart TB
    subgraph ClientLayer["Frontend Client (React 18 + Vite)"]
        UI["Pages & Feature Components"]
        Redux["Redux Toolkit Store + Redux Persist"]
        Axios["Centralized Axios Client (lib/axios.js)"]
        UI --> Redux
        Redux --> Axios
    end

    subgraph GatewayLayer["Express Backend (backend/src/app.js)"]
        Express["Express App + Rate Limiter + CORS"]
        AuthMid["JWT Auth & Role Middlewares"]
        ValidateMid["Request Validators & Centralized Error Handler"]
        UploadMid["Multer memoryStorage + Signature Check"]

        Express --> AuthMid --> ValidateMid --> UploadMid
    end

    subgraph LayeredCore["Controllers -> Services -> Models"]
        Controllers["Controllers (HTTP Request/Response)"]
        Services["Services (Business Logic & Orchestration)"]
        Models["Mongoose Models (Schemas, Indexes, HTTPS Getters)"]
        Controllers --> Services --> Models
    end

    subgraph DataAndExternal["Database & External Services"]
        MongoDB[("MongoDB Atlas")]
        Cloudinary["Cloudinary (upload_stream HTTPS)"]
        GroqAI["Groq AI (GPT-OSS 120B)"]
    end

    Axios -- "HTTPS / REST (JSON & Multipart)" --> Express
    UploadMid --> Controllers
    Models <--> MongoDB
    Services -- "Buffer Streams (Images & PDFs)" --> Cloudinary
    Services -- "Prompts & Chat Context" --> GroqAI
```

### Architectural Component Responsibilities
- **Frontend (`frontend/src/`):** Organized by feature (`auth`, `jobs`, `companies`, `applications`, `profile`, `resume`, `interview`, `analytics`, `home`), shared layouts (`MainLayout`, `AuthLayout`, `RecruiterLayout`), and centralized routing (`routes/AppRoutes.jsx`, `routes/ProtectedRoute.jsx`).
- **Backend Config & Entry (`backend/src/app.js`, `server.js`, `config/`):** Connects to MongoDB before starting the HTTP server, configures CORS, Cloudinary, Groq, and environment variables.
- **Middlewares & Validators (`backend/src/middlewares/`, `validators/`):** Enforces JWT auth, recruiter RBAC (`authorizeRoles`), in-memory rate limiting, Multer `memoryStorage` with magic-byte validation, request validation, and `ApiError`/`errorMiddleware` handling.
- **Services & Prompts (`backend/src/services/`, `prompts/`):** Isolates business logic, Cloudinary `upload_stream()` buffering (`storage.service.js`), and Groq AI prompt templates (`resume.prompt.js`, `interview.prompt.js`) from thin HTTP controllers.

---

## 6. How It Works

### Workflow 1: User Registration & Dual-Token Authentication

```mermaid
sequenceDiagram
    autonumber
    actor User as User / Candidate
    participant FE as React Frontend (Axios)
    participant BE as Express Backend
    participant Cloud as Cloudinary
    participant DB as MongoDB Atlas

    User->>FE: Fill details + optional profile photo + Role (student/recruiter)
    FE->>BE: POST /api/v1/user/register (Multipart FormData)
    BE->>BE: Validate fields + image magic-byte signature (memoryStorage)
    BE->>DB: Check if email already exists
    BE->>Cloud: Stream image buffer via upload_stream() (if provided)
    Cloud-->>BE: Return HTTPS secure_url
    BE->>BE: Hash password via bcrypt (10 rounds)
    BE->>DB: Create User record
    BE->>BE: Sign JWT (userId, expires 1d)
    BE-->>FE: 201 Created (Set-Cookie: token + Body: token, user)
    FE->>FE: Store token in localStorage + Dispatch Redux setUser
    FE-->>User: Redirect to Role Dashboard
```

### Workflow 2: AI PDF Resume Parsing

```mermaid
sequenceDiagram
    autonumber
    actor Candidate as Candidate
    participant FE as ResumeParser Modal
    participant BE as Backend (/api/v1/resume/parse)
    participant PDF as pdf-parse Engine
    participant Groq as Groq AI
    participant Cloud as Cloudinary
    participant DB as MongoDB Atlas

    Candidate->>FE: Upload Resume.pdf (<= 5MB)
    FE->>BE: POST /api/v1/resume/parse (multipart form-data)
    BE->>BE: Validate PDF mimetype, size (<= 5MB), and %PDF- signature
    BE->>PDF: Extract raw text from Buffer
    PDF-->>BE: Extracted plain text
    BE->>Groq: Prompt with text -> Request strict JSON schema
    Groq-->>BE: Structured JSON (skills, bio, education, experience)
    BE->>Cloud: Stream PDF buffer to folder 'resumes' via upload_stream()
    Cloud-->>BE: Return HTTPS secure_url (.pdf)
    BE->>DB: Update User.profile (skills, bio, phone, resume HTTPS URL)
    BE-->>FE: 200 OK (updated user profile + parsed JSON)
    FE->>FE: Dispatch Redux setUser + Show Success Toast
```

### Workflow 3: AI Mock Interview Simulation

1. **Initialization (`POST /api/v1/interview/start`):** The candidate triggers an interview for a specific job. The backend fetches the job description, required skills, and candidate's profile, prompting Groq to formulate a personalized, non-numbered opening question.
2. **Conversation Loop (`POST /api/v1/interview/message`):**
   - **Rounds 1 through 4:** The candidate submits their answer. Groq reviews the response, provides 1–2 sentences of positive feedback, and issues the next technical, behavioral, or situational question.
   - **Round 5 (Final Evaluation):** Upon receiving the final answer, Groq analyzes the complete conversation history, delivers a comprehensive review highlighting strengths and areas for improvement, and appends a standardized score: `SCORE: X/10`.
3. **Completion & UI State:** The frontend chatbot detects the `SCORE:` token, marks `isCompleted: true`, renders a celebratory trophy UI, and displays the final score badge.

---

## 7. Production Deployment

- **Live Application:** [https://nexthire.hostless.site](https://nexthire.hostless.site)

---

## 8. Installation & Setup

Follow these steps to run NextHire locally on your machine.

### Prerequisites
- **Node.js:** v22.0.0 or higher (recommended for built-in `node:test` runner; v18+ minimum)
- **npm:** v9.0.0 or higher
- **MongoDB:** A running local MongoDB instance or a free MongoDB Atlas connection string
- **Cloudinary Account:** For HTTPS image and PDF storage credentials
- **Groq API Key:** From [Groq Console](https://console.groq.com/)

### Step 1: Clone the Repository
```bash
git clone https://github.com/saurabh0772/NextHire.git
cd NextHire
```

### Step 2: Configure Backend Services
```bash
cd backend

# Install backend dependencies
npm install

# Create local environment configuration
cp .env.example .env
```
Open `backend/.env` in your editor and provide your MongoDB URI, JWT secret, Cloudinary credentials, and Groq API key.

Start the backend server in development mode:
```bash
npm run dev
```
*The backend API will initialize on `http://localhost:8000` with nodemon auto-reload.*

### Step 3: Configure Frontend Application
Open a new terminal window:
```bash
cd frontend

# Install frontend dependencies
npm install

# Create local environment configuration
cp .env.example .env
```
Verify that `frontend/.env` points to the local backend:
```env
VITE_API_URL=http://localhost:8000
```

Start the Vite development server:
```bash
npm run dev
```
*The frontend client will start on `http://localhost:5173`.*

### Step 4: Production Build Verification
To build and preview the optimized frontend production bundle:
```bash
cd frontend
npm run build
npm run preview
```
To run the production backend service:
```bash
cd backend
npm start
```

---

## 9. Environment Variables

All sensitive credentials and connection strings are managed strictly through environment variables. Safe reference templates are available at [`backend/.env.example`](backend/.env.example) and [`frontend/.env.example`](frontend/.env.example).

### Backend Variables (`backend/.env`)

| Variable | Description | Required | Safe Placeholder / Example |
|---|---|:---:|---|
| `PORT` | Local port for Express HTTP server | Optional | `8000` (Defaults to `8000` if omitted) |
| `NODE_ENV` | Application runtime environment | Optional | `development` or `production` |
| `FRONTEND_URL` | Frontend origin for CORS and cookie policy | Required | `http://localhost:5173` or `https://nexthire.hostless.site` |
| `MONGO_URI` | MongoDB Atlas or local connection string | Required | `mongodb+srv://<user>:<password>@cluster0.mongodb.net/nexthire` |
| `SECRET_KEY` | Secret key used to sign and verify JWT tokens | Required | `your_super_secret_jwt_key_here` |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary account cloud name | Required | `your_cloud_name` |
| `CLOUDINARY_API_KEY` | Cloudinary account public API key | Required | `123456789012345` |
| `CLOUDINARY_API_SECRET` | Cloudinary account private API secret | Required | `your_cloudinary_api_secret` |
| `GROQ_API_KEY` | Groq API key from Groq Console | Required | `gsk_...your_groq_api_key` |
| `GROQ_MODEL` | Groq model identifier (defaults to `openai/gpt-oss-120b`) | Optional | `openai/gpt-oss-120b` |

### Frontend Variables (`frontend/.env`)

| Variable | Description | Required | Safe Placeholder / Example |
|---|---|:---:|---|
| `VITE_API_URL` | Base HTTP/HTTPS endpoint of the backend API | Required | `http://localhost:8000` or `https://your-backend-api.com` |

---

## 10. API Documentation

All backend API routes are prefixed under `/api/v1`.

### Authentication & User Module (`/api/v1/user`)

| Method | Endpoint | Description | Auth Required | Parameters / Body |
|---|---|---|:---:|---|
| `POST` | `/register` | Register new user account with optional photo | No | **Multipart Body:** `fullname`, `email`, `phoneNumber`, `password`, `role` (`student`\|`recruiter`), `profilePhoto` / `file` *(image)* |
| `POST` | `/login` | Authenticate user credentials (email or company username) and return JWT | No | **JSON Body:** `email`, `password`, `role` |
| `GET` | `/me` | Fetch profile details of logged-in user | **Yes** | None (Resolves user from JWT) |
| `PUT` | `/update-profile` | Update user details, profile picture, or resume | **Yes** | **Multipart Body:** `fullname`, `email`, `phoneNumber`, `bio`, `skills`, `profilePhoto`, `resume` |
| `GET` | `/logout` | Expire JWT session and clear authentication cookie | No | None |

### Company Module (`/api/v1/company`)

| Method | Endpoint | Description | Auth Required | Parameters / Body |
|---|---|---|:---:|---|
| `POST` | `/register` | Register a new corporate entity | **Yes** (Recruiter) | **JSON Body:** `companyName` |
| `GET` | `/get` | Fetch all companies created by logged-in recruiter | **Yes** (Recruiter) | None |
| `GET` | `/get/:id` | Fetch specific company details by ID | **Yes** | **URL Param:** `id` (Company ObjectId) |
| `PUT` | `/update/:id` | Update company information and upload logo | **Yes** (Recruiter) | **Multipart Body:** `name`, `description`, `website`, `location`, `file` *(logo image)* |
| `GET` | `/past-recruiters` | Retrieve list of companies with active job postings | No | None |

### Job Module (`/api/v1/job`)

| Method | Endpoint | Description | Auth Required | Parameters / Body |
|---|---|---|:---:|---|
| `POST` | `/post` | Create a new job listing | **Yes** (Recruiter) | **JSON Body:** `title`, `description`, `requirements` *(comma-separated or array)*, `salary`, `location`, `jobType`, `experience`, `position`, `companyId` |
| `GET` | `/get` | Fetch all jobs (supports search filtering) | No | **Query Param:** `keyword` *(optional title/description search)* |
| `GET` | `/get/:id` | Fetch single job with populated company & applications | No | **URL Param:** `id` (Job ObjectId) |
| `GET` | `/getadminjobs` | Fetch all jobs posted by the authenticated recruiter | **Yes** (Recruiter) | None |

### Application Module (`/api/v1/application`)

| Method | Endpoint | Description | Auth Required | Parameters / Body |
|---|---|---|:---:|---|
| `GET` | `/apply/:id` | Submit an application for a specific job | **Yes** | **URL Param:** `id` (Job ObjectId) |
| `GET` | `/get` | Fetch all jobs applied to by the logged-in user | **Yes** | None |
| `GET` | `/:id/applicants` | Retrieve all applicants for a specific job | **Yes** (Recruiter) | **URL Param:** `id` (Job ObjectId) |
| `POST` | `/status/:id/update`| Update candidate status (`pending`, `accepted`, `rejected`) | **Yes** (Recruiter) | **URL Param:** `id` (Application ObjectId)<br>**JSON Body:** `status` |
| `GET` | `/recruiter/all` | Fetch all applications across recruiter's jobs | **Yes** (Recruiter) | None |

### AI Resume Module (`/api/v1/resume`)

| Method | Endpoint | Description | Auth Required | Parameters / Body |
|---|---|---|:---:|---|
| `POST` | `/parse` | Extract resume details via Groq AI and upload PDF | **Yes** | **Multipart Body:** `resume` *(PDF file, max 5MB)* |

**Example Response (`POST /api/v1/resume/parse`):**
```json
{
  "statusCode": 200,
  "success": true,
  "message": "Resume parsed and profile updated successfully",
  "parsedData": {
    "fullname": "Alex Johnson",
    "email": "alex@example.com",
    "phoneNumber": "9876543210",
    "bio": "Full-stack developer with 3 years experience building scalable MERN web applications.",
    "skills": ["React", "Node.js", "Express", "MongoDB", "TypeScript", "Tailwind CSS"],
    "education": [
      { "degree": "B.Tech Computer Science", "institution": "State University", "year": "2024" }
    ],
    "experience": [
      { "title": "Software Engineer Intern", "company": "TechCorp", "duration": "6 months", "description": "Built REST APIs" }
    ]
  },
  "user": {
    "_id": "6724...",
    "fullname": "Alex Johnson",
    "email": "alex@example.com",
    "role": "student",
    "profile": {
      "bio": "Full-stack developer...",
      "skills": ["React", "Node.js", "Express", "MongoDB"],
      "resume": "https://res.cloudinary.com/.../raw/upload/.../resume.pdf"
    }
  }
}
```

### AI Interview Simulation Module (`/api/v1/interview`)

| Method | Endpoint | Description | Auth Required | Parameters / Body |
|---|---|---|:---:|---|
| `POST` | `/start` | Generate the opening question for a role | **Yes** | **JSON Body:** `jobId` |
| `POST` | `/message` | Submit candidate answer and get feedback / next question | **Yes** | **JSON Body:** `jobId`, `userAnswer`, `conversationHistory`, `questionNumber` |

### Recruiter Analytics Module (`/api/v1/analytics`)

| Method | Endpoint | Description | Auth Required | Parameters / Body |
|---|---|---|:---:|---|
| `GET` | `/recruiter` | Retrieve computed KPIs, charts data, and skill trends | **Yes** (Recruiter) | None |

---

## 11. Project Structure

```text
NextHire/
├── .gitignore
├── README.md
│
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   ├── cloudinary.config.js    # Cloudinary SDK configuration & key/secret checks
│   │   │   ├── cors.config.js          # Dynamic origin allowlist & credentials CORS config
│   │   │   ├── db.config.js            # MongoDB Atlas connection logic
│   │   │   ├── env.config.js           # Environment variable loader & typed config object
│   │   │   └── groq.config.js          # Groq SDK client, model fallback, and error mapping
│   │   ├── constants/
│   │   │   ├── applicationStatus.js    # Application status enum constants
│   │   │   └── roles.js                # User role constants (student, recruiter)
│   │   ├── controllers/                # Thin HTTP request/response handlers
│   │   │   ├── analytics.controller.js
│   │   │   ├── application.controller.js
│   │   │   ├── auth.controller.js
│   │   │   ├── company.controller.js
│   │   │   ├── interview.controller.js
│   │   │   ├── job.controller.js
│   │   │   ├── resume.controller.js
│   │   │   └── user.controller.js
│   │   ├── middlewares/
│   │   │   ├── auth.middleware.js      # Dual-token (cookie / Authorization Bearer) JWT guard
│   │   │   ├── error.middleware.js     # Centralized Express & Multer error handler
│   │   │   ├── notFound.middleware.js  # 404 route fallback middleware
│   │   │   ├── rateLimit.middleware.js # In-memory API & auth rate limiter
│   │   │   ├── role.middleware.js      # Recruiter RBAC guard (authorizeRoles)
│   │   │   ├── upload.middleware.js    # Multer memoryStorage + magic-byte signature validation
│   │   │   └── validate.middleware.js  # Request validation middleware wrapper
│   │   ├── models/
│   │   │   ├── application.model.js
│   │   │   ├── company.model.js
│   │   │   ├── job.model.js
│   │   │   └── user.model.js
│   │   ├── prompts/
│   │   │   ├── interview.prompt.js     # Groq chat message builders for 5-round interviews
│   │   │   └── resume.prompt.js        # Groq structured JSON extraction prompts
│   │   ├── routes/
│   │   │   ├── analytics.routes.js
│   │   │   ├── application.routes.js
│   │   │   ├── auth.routes.js
│   │   │   ├── company.routes.js
│   │   │   ├── index.js                # Unified /api/v1 router registry
│   │   │   ├── interview.routes.js
│   │   │   ├── job.routes.js
│   │   │   ├── resume.routes.js
│   │   │   └── user.routes.js
│   │   ├── services/                   # Business logic, DB queries & external integrations
│   │   │   ├── analytics.service.js
│   │   │   ├── application.service.js
│   │   │   ├── auth.service.js
│   │   │   ├── company.service.js
│   │   │   ├── interview.service.js
│   │   │   ├── job.service.js
│   │   │   ├── resume.service.js
│   │   │   ├── storage.service.js      # Direct buffer-to-Cloudinary upload_stream() service
│   │   │   └── user.service.js
│   │   ├── utils/
│   │   │   ├── ApiError.js
│   │   │   ├── ApiResponse.js
│   │   │   ├── asyncHandler.js
│   │   │   ├── cloudinaryUrl.js        # HTTP -> HTTPS Cloudinary URL normalizer
│   │   │   ├── jwt.js
│   │   │   └── pdfParser.js            # pdf-parse buffer text extraction
│   │   ├── validators/                 # Zero-dependency request validators
│   │   │   ├── application.validator.js
│   │   │   ├── auth.validator.js
│   │   │   ├── company.validator.js
│   │   │   ├── interview.validator.js
│   │   │   ├── job.validator.js
│   │   │   └── user.validator.js
│   │   ├── app.js                      # Express app setup & middleware pipeline
│   │   └── server.js                   # DB connection followed by HTTP server startup
│   ├── tests/
│   │   ├── integration/                # Route & multipart upload integration tests
│   │   │   ├── application.test.js
│   │   │   ├── auth.test.js
│   │   │   ├── job.test.js
│   │   │   └── upload.test.js
│   │   └── unit/                       # Service & utility unit tests
│   │       ├── ai.service.test.js
│   │       ├── application.service.test.js
│   │       ├── auth.service.test.js
│   │       ├── job.service.test.js
│   │       └── storage.service.test.js
│   ├── uploads/.gitkeep
│   ├── .env.example
│   ├── .gitignore
│   ├── package-lock.json
│   └── package.json
│
└── frontend/
    ├── public/
    │   └── favicon.svg
    ├── src/
    │   ├── app/
    │   │   ├── providers.jsx           # Redux Provider, PersistGate, Toaster
    │   │   └── store.js                # Redux Toolkit + Redux Persist store
    │   ├── assets/illustrations/
    │   │   └── hero-illustration.svg
    │   ├── components/
    │   │   ├── common/                 # Navbar, Footer, Loader, EmptyState
    │   │   └── ui/                     # shadcn/ui + Radix primitives
    │   ├── config/
    │   │   └── env.js
    │   ├── constants/
    │   │   ├── applicationStatus.js
    │   │   └── roles.js
    │   ├── features/                   # Feature-sliced UI, hooks, APIs & slices
    │   │   ├── analytics/
    │   │   ├── applications/
    │   │   ├── auth/
    │   │   ├── companies/
    │   │   ├── home/
    │   │   ├── interview/
    │   │   ├── jobs/
    │   │   ├── profile/
    │   │   └── resume/
    │   ├── layouts/                    # MainLayout, AuthLayout, RecruiterLayout
    │   ├── lib/
    │   │   ├── axios.js                # Single centralized Axios instance + token interceptor
    │   │   └── utils.js                # cn() + ensureHttpsCloudinaryUrl()
    │   ├── pages/
    │   │   ├── recruiter/              # Dashboard, Analytics, Jobs, CreateJob, Applicants, Applications, Companies, Create/EditCompany
    │   │   ├── BrowsePage.jsx
    │   │   ├── HomePage.jsx
    │   │   ├── JobDetailsPage.jsx
    │   │   ├── JobsPage.jsx
    │   │   ├── LoginPage.jsx
    │   │   ├── NotFoundPage.jsx
    │   │   ├── ProfilePage.jsx
    │   │   └── SignupPage.jsx
    │   ├── routes/
    │   │   ├── AppRoutes.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── styles/
    │   │   └── globals.css
    │   ├── App.jsx
    │   └── main.jsx
    ├── .env.example
    ├── .gitignore
    ├── components.json
    ├── eslint.config.js
    ├── index.html
    ├── jsconfig.json
    ├── package-lock.json
    ├── package.json
    ├── vercel.json
    └── vite.config.js
```

---

## 12. Testing

### Backend Automated Test Suite
The backend uses Node's built-in `node:test` runner (`backend/tests/unit/` and `backend/tests/integration/`), covering authentication, job creation/validation, application flows, Groq AI services (with model fallback and rate-limit handling), and memory-based multipart uploads:

```bash
cd backend
npm test
```

### Frontend Build & Linting
```bash
cd frontend
npm run build
npm run lint
```

---

## 13. Security Considerations

- **Salted Password Hashing:** Passwords are encrypted using `bcryptjs` with 10 salt rounds prior to persistence.
- **Stateless JWT with Expiration:** Tokens are signed with a server-side `SECRET_KEY` and a `1d` expiration window.
- **Cross-Domain Cookie Hardening:** Cookies use `httpOnly: true`, with `sameSite: "None"` and `secure: true` in production (`NODE_ENV=production` or deployed frontend origins).
- **Dual Authentication Fallback:** `auth.middleware.js` inspects `req.cookies.token` first and falls back to `Authorization: Bearer <token>`.
- **Role-Based Access Control (RBAC):** Recruiter endpoints are protected by `authorizeRoles('recruiter')` on the backend and `<ProtectedRoute />` on the frontend.
- **Memory-Only Upload Validation & Concurrency Caps:** Multer `memoryStorage()` enforces 5MB file-size caps, per-request file count limits, MIME/extension checks, magic-byte file signature checks (images and `%PDF-`), and bounded concurrent `upload_stream()` transfers with zero local disk writes.
- **HTTPS Media & Mixed-Content Safety:** Cloudinary uploads always use `secure: true` (`secure_url`), and legacy `http://res.cloudinary.com/...` URLs are normalized to `https://` in both Mongoose serialization and frontend rendering.
- **Rate Limiting & CORS:** In-memory rate limiting (`rateLimit.middleware.js`) protects API and authentication endpoints; CORS restricts origins to `allowedOrigins` in production; `app.set('trust proxy', 1)` supports reverse-proxy HTTPS deployments.

---

## 14. Future Improvements

- **Frontend Component & E2E Tests:** Add Vitest + React Testing Library and Playwright end-to-end suites.
- **Distributed Rate Limiting:** Back rate limiting with Redis if scaling to multiple backend instances.
- **Server-Side Pagination:** Replace unpaginated `Job.find()` and `Application.find()` queries with limit/skip or cursor pagination for large datasets.
- **Email Notifications:** Alert candidates via transactional email (e.g., Resend or Nodemailer) when recruiters update application status.
- **Company Schema Cleanup:** Migrate the legacy `desciption` field typo in `company.model.js` to `description` with a database migration script.

---

## 15. Author

- **Author:** Saurabh Kumar
- **GitHub:** [@saurabh0772](https://github.com/saurabh0772)
- **Repository:** [https://github.com/saurabh0772/NextHire.git](https://github.com/saurabh0772/NextHire.git)
- **Live Application:** [https://nexthire.hostless.site](https://nexthire.hostless.site)
