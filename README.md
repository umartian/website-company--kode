# Kodegear Web Application

This is a modern web application built with Vite and Tailwind CSS.

## Prerequisites

- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

## Getting Started

Follow these steps to set up and run the project locally:

1.  **Clone or Download the Repository**
    If you haven't already, download the project files to your local machine.

2.  **Install Dependencies**
    Open your terminal, navigate to the project directory, and run:
    ```bash
    npm install
    ```

3.  **Environment Setup**
    Create a `.env` file in the root directory by copying the example file:
    ```bash
    cp .env.example .env
    ```
    
    Open the `.env` file and configure your environment variables:
    - `APP_URL`: The local URL (e.g., `http://localhost:3000`).

4.  **Run the Development Server**
    Start the local development server:
    ```bash
    npm run dev
    ```

    The application should now be running at `http://localhost:3000`.

## Building for Production

To build the application for production:

```bash
npm run build
```

To preview the production build locally:

```bash
npm run preview
```

## Deploying to Netlify

This project is configured for easy deployment on Netlify.

1.  **Push to GitHub/GitLab/Bitbucket**
    Ensure your project is pushed to a Git repository.

2.  **Connect to Netlify**
    - Log in to Netlify.
    - Click "Add new site" -> "Import an existing project".
    - Select your Git provider and repository.

3.  **Configure Build Settings**
    Netlify should automatically detect the settings from `netlify.toml`.
    - **Build command:** `npm run build`
    - **Publish directory:** `dist`

4.  **Environment Variables**
    If you are using environment variables, add them in the Netlify dashboard under **Site settings > Build & deploy > Environment > Environment variables**.

5.  **Deploy**
    Click "Deploy site".

Your application will be live in a few minutes!
