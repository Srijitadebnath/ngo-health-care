# NGO Health Camp Management System

A comprehensive web-based platform for managing NGO health camps, coordinating volunteers, and tracking beneficiary impact. This application provides role-based dashboards for Admins, Health Workers, and Volunteers to streamline operations and enhance data visibility.

## 🚀 Key Features

*   **Role-Based Dashboards**:
    *   **Admin**: Complete oversight of camps, inventory, communications, and analytics.
    *   **Health Worker**: Patient management, health record entry, and camp logistics.
    *   **Volunteer**: Task assignment tracking and schedule coordination.
*   **Dynamic Landing Page**: Engaging public-facing site with impact statistics, role workflows, and volunteer registration.
*   **Camp Management**: Tools to schedule, track, and report on health camps across different locations.
*   **Beneficiary Tracking**: Secure management of patient data and health history.
*   **Reports & Analytics**: Visual insights into camp performance and health outcomes.
*   **Communication Hub**: Integrated messaging for internal team coordination.

## 🛠️ Tech Stack

Built with a modern, performance-focused frontend stack:

*   **Framework**: [React 19](https://react.dev/)
*   **Build Tool**: [Vite](https://vitejs.dev/)
*   **Styling**: [Tailwind CSS](https://tailwindcss.com/)
*   **Animations**: [Framer Motion](https://www.framer.com/motion/)
*   **Icons**: [Lucide React](https://lucide.dev/)
*   **Routing**: [React Router DOM](https://reactrouter.com/)

## 🏁 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

*   **Node.js**: Ensure you have Node.js installed (version 18+ recommended).
*   **npm**: Comes bundled with Node.js.

### Installation

1.  **Clone the repository**
    ```bash
    git clone <repository-url>
    cd ngo-health-camp
    ```

2.  **Install dependencies**
    ```bash
    npm install
    ```

3.  **Start the development server**
    ```bash
    npm run dev
    ```

    The application will actially start at `http://localhost:5173`.

## 📜 Available Scripts

*   `npm run dev`: Starts the development server with HMR.
*   `npm run build`: Builds the app for production.
*   `npm run lint`: Runs ESLint to check for code quality issues.
*   `npm run preview`: Locally previews the production build.

## 📂 Project Structure

```
src/
├── assets/         # Static assets (images, icons)
├── components/     # Reusable UI components
├── context/        # React Context providers (Auth, Theme, etc.)
├── pages/          # Page components (Dashboards, Landing, Auth)
│   ├── Dashboards/ # Role-specific dashboard views
│   ├── Landing/    # Public landing page sections
│   └── Auth/       # Login and registration pages
├── App.jsx         # Main application component & routes
└── main.jsx        # Entry point
```

## 🤝 Contributing

1.  Fork the project
2.  Create your feature branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

---

Built for social impact. 🏥✨
