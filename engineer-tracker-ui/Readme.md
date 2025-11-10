# 🧠 Glu Agents PM UI

**Glu Agents PM UI** is a frontend application built using **Next.js**, **TypeScript**, and **Tailwind CSS**.  
It provides an intuitive interface for managing agent operations, authentication, and project workflows.

---

## 🚀 Tech Stack

- **Framework:** Next.js
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Form Handling:** Formik + Yup
- **HTTP Client:** Axios
- **Authentication:** JWT (JSON Web Token)
- **Linting & Formatting:** ESLint + Prettier

---

## 🌐 Deployment

- **Deployed URL:** [https://gluagents.com/](https://gluagents.com/)
- **Hosting Platform:** Netlify
- **CI/CD:** Configured via GitHub → Netlify pipeline

---

## 🧩 Features

- 🔐 Secure user authentication using JWT
- 🧾 Robust form validation using Formik & Yup
- ⚡ API integration with Axios
- 🎨 Responsive and modern UI using Tailwind CSS
- 🧰 Code quality enforcement via ESLint & Prettier
- 🔄 Continuous deployment with Netlify CI/CD

---

## 📂 Project Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/Creative-Glu/glu-agents-project-management-ui.git
cd glu-agents-project-management-ui
```

### 2️⃣ Install Dependencies

```bash
npm install
# or
yarn install
```

### 3️⃣ Environment Setup

Create a `.env.local` file in the root directory and add required environment variables:

```bash
NEXT_PUBLIC_API_BASE_URL=your_api_url
NEXT_PUBLIC_JWT_SECRET=your_jwt_secret
```

---

## 🏗️ Available Scripts

| Command                | Description                             |
| ---------------------- | --------------------------------------- |
| `npm run dev`          | Starts the development server           |
| `npm run build`        | Builds the application for production   |
| `npm run start`        | Runs the production build               |
| `npm run lint`         | Runs ESLint to check for linting issues |
| `npm run format`       | Formats code using Prettier             |
| `npm run format:check` | Checks if code is properly formatted    |

---

## 🧠 Folder Structure

```
glu-agents-pm-ui/
│
├── public/           # Static assets
├── src/
│   ├── components/   # Reusable UI components
│   ├── pages/        # Next.js pages
│   ├── hooks/        # Custom React hooks
│   ├── utils/        # Helper functions
│   ├── services/     # API & auth services
│   └── styles/       # Global styles
│
├── .prettierrc       # Prettier configuration
├── package.json
└── README.md
```

---

## ✅ Code Quality

- Formatting maintained using **Prettier**
- Followed clean code principles with modular structure

---

## 👨‍💻 Author

**Rahul Chauhdhary**
Frontend Developer | Next.js • TypeScript • Tailwind
