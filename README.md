# Potenz Technologies -- Job Application Portal

## 1. Project Introduction

The **Job Application Portal** is a web application that allows
candidates to find job opportunities and apply online.

Candidates can: - Register and log in. - View available jobs and job
details. - Upload their resume in PDF format. - Apply for jobs. - View
their submitted applications.

Administrators can manage job listings.

## 2. Live Project Links

-   **Frontend Website:** https://frontend-job-portal-h2rq.onrender.com/
-   **Backend API:** https://job-portal-backend-mrzd.onrender.com/

## 3. Technology Stack

-   **Frontend:** React, Vite, React Router
-   **Backend:** Node.js, Express.js
-   **Database:** MongoDB with Mongoose
-   **Authentication:** JSON Web Token (JWT)
-   **File Upload:** Multer
-   **Deployment:** Render
-   **API Testing:** Postman

## 4. Project Structure

``` text
Potenz_Job_Portal/
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── package.json
└── README.md
```

## 5. Installation and Setup

### Prerequisites

Install Node.js and npm, MongoDB locally or a MongoDB Atlas account, and
Git.

### Step 1: Clone the repository

``` bash
git clone https://github.com/YashviPrajapati9/Job_Portal.git
cd Potenz_Job_Portal
```

### Step 2: Install backend dependencies

``` bash
cd backend
npm install
```

### Step 3: Configure environment variables

Create `backend/.env`:

``` env
PORT=5000
MONGO_URI= mongodb://localhost:27017/
JWT_SECRET=your_private_jwt_secret
```

### Step 4: Start the backend

``` bash
npm start
```

For development, if configured:

``` bash
npm run dev
```

Local backend URL: `http://localhost:5000`

### Step 5: Install and start the frontend

Open another terminal from the project root:

``` bash
cd frontend
npm install
npm run dev
```

Vite displays the local frontend URL (usually `http://localhost:5173`).


## 6. API Endpoint Documentation

### Base URLs

-   **Deployed:** `https://job-portal-backend-mrzd.onrender.com`

### Authentication APIs

  ----------------------------------------------------------------------------
  Method            Endpoint               Purpose           Access
  ----------------- ---------------------- ----------------- -----------------
  POST              `/api/auth/register`   Register a        Public
                                           candidate         

  POST              `/api/auth/login`      Log in            Public

  GET               `/api/auth/profile`    Get the logged-in Authentication
                                           user's profile    required
  ----------------------------------------------------------------------------

### Job APIs

  Method   Endpoint          Purpose           Access
  -------- ----------------- ----------------- --------
  GET      `/api/jobs`       Get all jobs      Public
  GET      `/api/jobs/:id`   Get a job by ID   Public
  POST     `/api/jobs`       Create a job      Admin
  PUT      `/api/jobs/:id`   Update a job      Admin
  DELETE   `/api/jobs/:id`   Delete a job      Admin

### Application APIs

  -------------------------------------------------------------------------------------------
  Method            Endpoint                              Purpose           Access
  ----------------- ------------------------------------- ----------------- -----------------
  POST              `/api/applications/apply`             Submit a job      Logged-in
                                                          application with  candidate
                                                          a resume          

  GET               `/api/applications/my-applications`   View the          Authentication
                                                          logged-in         required
                                                          candidate's       
                                                          applications      
  -------------------------------------------------------------------------------------------

For protected endpoints, include this request header:

``` text
Authorization: Bearer YOUR_JWT_TOKEN
```

## 7. Sample API Requests and Responses

The examples illustrate request formats. Replace sample IDs and tokens
with values from your API. Response fields may vary according to the
implemented controllers.

### A. Register a candidate

**Request**

``` http
POST /api/auth/register
Content-Type: application/json
```

``` json
{
  "fullName": "Yashvi Prajapati",
  "email": "yashvi@gmail.com",
  "phone": "1234567890",
  "password": "12345"
}
```

**Illustrative response**

``` json
{
  "message": "User registered successfully"
}
```

### B. Log in

**Request**

``` http
POST /api/auth/login
Content-Type: application/json
```

``` json
{
  "email": "yashvi@gmail.com",
  "password": "12345"
}
```

### C. Get all jobs

**Request**

``` http
GET /api/jobs
```

### D. Apply for a job

**Request**

``` http
POST /api/applications/apply
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: multipart/form-data
```

In Postman, select **Body → form-data**:

  Key             Type   Value
  --------------- ------ -------------------------------------
  `jobId`         Text   `JOB_ID`
  `coverLetter`   Text   `I am interested in this position.`
  `resume`        File   Select a PDF resume

**Illustrative success response**

``` json
{
  "message": "Application submitted successfully",
  "application": {
    "_id": "APPLICATION_ID",
    "candidate": "USER_ID",
    "job": "JOB_ID",
    "coverLetter": "I am interested in this position.",
    "resume": "uploaded-resume.pdf",
    "status": "Pending"
  }
}
```

## 8. Resume Upload

-   Resume uploads are handled using Multer.
-   The configured upload middleware accepts PDF files.
-   The maximum configured file size is 5 MB.
-   Uploaded resumes are stored in the backend resume upload directory.

Do not commit real candidate resumes to GitHub.

## 9. Deployment

The application is deployed using Render:

-   **Frontend Static Site:**
    https://frontend-job-portal-h2rq.onrender.com/
-   **Backend Web Service:**
    https://job-portal-backend-mrzd.onrender.com/

Configure production environment variables in Render. The frontend must
use the deployed backend URL for API requests instead of
`http://localhost:5000`.
