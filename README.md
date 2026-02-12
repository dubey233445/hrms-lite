# HRMS Lite

A lightweight Human Resource Management System built with React, TailwindCSS, and Supabase.

## Features

- **Dashboard**: Overview of total employees and daily attendance stats.
- **Employee Management**: Add, list, view, and delete employees.
- **Attendance Tracking**: Mark daily attendance (Present/Absent) and sync with the database.

## Prerequisites

- Node.js (v18 or higher)
- Supabase Account

## Setup

1.  **Clone/Download the repository**.
2.  **Install dependencies**:
    ```bash
    npm install
    ```
3.  **Environment Variables**:
    - Copy `.env.example` to `.env`.
    - Update `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` with your Supabase credentials.
4.  **Database Setup**:
    - Run the SQL script found in `supabase_schema.sql` in your Supabase SQL Editor to create the necessary tables and policies.
5.  **Run the application**:
    ```bash
    npm run dev
    ```

## Technology Stack

- **Frontend**: React (Vite)
- **Styling**: TailwindCSS
- **Backend/DB**: Supabase
- **Icons**: Lucide React
- **Routing**: React Router DOM
