# HRMS Lite

A lightweight Human Resource Management System built with React, TailwindCSS, and Supabase.

## Project Overview

HRMS Lite is a basic internal HR tool designed for small teams to manage employee records and track daily attendance. It focuses on essential operations with a clean, professional, and responsive user interface.

## Tech Stack

-   **Frontend**: React (Vite)
-   **Styling**: TailwindCSS
-   **Backend/Database**: Supabase (PostgreSQL)
-   **Routing**: React Router DOM (v7)
-   **Icons**: Lucide React

## Features

-   **Dashboard**: Overview of total employees and daily attendance stats.
-   **Employee Management**:
    -   Add new employees.
    -   View list of all employees.
    -   Delete employee records.
-   **Attendance Tracking**:
    -   Mark daily attendance (Present/Absent).
    -   Filter view by date.
    -   Visual indicators for attendance status.

## Prerequisites

-   Node.js (v18 or higher)
-   Supabase Account

## Setup & Run Locally

1.  **Clone/Download the repository**.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Variables**:
    -   Create a `.env` file in the root directory.
    -   Add your Supabase credentials:
        ```
        VITE_SUPABASE_URL=your_project_url
        VITE_SUPABASE_ANON_KEY=your_anon_key
        ```
4.  **Database Setup**:
    -   Go to your Supabase project's SQL Editor.
    -   Run the script located in `supabase_schema.sql` to create tables and RLS policies.
5.  **Run the application**:
    ```bash
    npm run dev
    ```
    Open your browser to `http://localhost:5173`.

## Assumptions & Limitations

-   **Authentication**: The current version assumes a single admin user. There is no login/signup functionality implemented.
-   **Validation**: Basic client-side validation is in place. Advanced server-side validation rules are minimal.
-   **Attendance**: Currently, attendance is marked per day. Historical reporting or complex leave management is out of scope.
-   **Deployment**: When deploying (e.g., to Vercel), you must manually add the Environment Variables in the platform's settings as `.env` is not committed.
