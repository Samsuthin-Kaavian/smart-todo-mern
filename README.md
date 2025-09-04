# Smart Todo App - MERN Stack

A modern, collaborative todo application built with the MERN stack (MongoDB, Express, React, Node.js).

## 🚀 Quick Start

### Prerequisites
- Node.js 20+
- npm
- MongoDB (local or Atlas)

### Development Setup

1. **Clone and Install Dependencies**
   ```bash
   git clone <repo-url>
   cd smart-todo-mern
   npm install
   cd server && npm install
   cd ../client && npm install
   ```

2. **Environment Setup**
   ```bash
   cd server
   cp .env.example .env
   # Edit .env with your MongoDB URI
   ```

3. **Start Development Servers**
   ```bash
   # Terminal 1 - Start Server
   cd server
   npm run dev
   
   # Terminal 2 - Start Client
   cd client
   npm run dev
   ```

4. **Access the App**
   - Frontend: http://localhost:5173
   - Backend: http://localhost:5000

## 🏗️ Project Structure

```
smart-todo-mern/
├── server/          # Express + MongoDB backend
├── client/          # React + Vite frontend
├── docs/            # Project documentation
└── .github/         # GitHub workflows and templates
```

## 📋 Tasks & Assignments

| Code | Title | Assignee | Branch | Status |
|------|-------|----------|---------|---------|
| ST001 | Schema Definition & MongoDB Connection | kokila-Kaavian | `feature/ST001-schema-db` | TODO |
| ST002 | Show Todo Items – API & UI | Samsuthin-Kaavian | `feature/ST002-show-todos` | TODO |
| ST003 | Create Todo Items – API & UI | Poomathi-Kaavian | `feature/ST003-create-todo` | TODO |

## 🌿 Branch Strategy

- `main` - Production-ready code
- `feature/ST00x-<short-name>` - Feature development branches
- `develop` - Integration branch (optional)

## 🚀 GitHub Setup Commands

### 1. Create Repository
```bash
gh repo create smart-todo-mern --public --description "Smart Todo App - MERN Stack" --org Smartsoft-AI-Innovation-Team
```

### 2. Push Initial Code
```bash
git add .
git commit -m "feat: initial project scaffolding with TODO markers"
git push -u origin main
```

### 3. Create GitHub Project
```bash
gh project create --title "Smart Todo – MERN" --owner Smartsoft-AI-Innovation-Team --format json
```

### 4. Create Labels
```bash
gh label create "task" --color "0366d6" --description "General task"
gh label create "backend" --color "d73a4a" --description "Backend related"
gh label create "frontend" --color "0075ca" --description "Frontend related"
gh label create "ST001" --color "fbca04" --description "Schema & MongoDB Connection"
gh label create "ST002" --color "fbca04" --description "Show Todo Items"
gh label create "ST003" --color "fbca04" --description "Create Todo Items"
```

### 5. Create Issues
```bash
gh issue create --title "ST001: Schema & MongoDB Connection" --body "Implement Todo schema and MongoDB connection" --label "task,backend,ST001" --assignee "kokila-Kaavian"
gh issue create --title "ST002: Show Todo Items – API & UI" --body "Implement API endpoint and UI components to display todos" --label "task,backend,frontend,ST002" --assignee "Samsuthin-Kaavian"
gh issue create --title "ST003: Create Todo Items – API & UI" --body "Implement API endpoint and UI components to create todos" --label "task,backend,frontend,ST003" --assignee "Poomathi-Kaavian"
```

### 6. Create Feature Branches
```bash
git checkout -b feature/ST001-schema-db
git push -u origin feature/ST001-schema-db

git checkout -b feature/ST002-show-todos
git push -u origin feature/ST002-show-todos

git checkout -b feature/ST003-create-todo
git push -u origin feature/ST003-create-todo
```

## 🛠️ Available Scripts

### Server
- `npm run dev` - Start development server with nodemon
- `npm run build` - Build TypeScript to JavaScript
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

### Client
- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm start` - Preview production build
- `npm run lint` - Run ESLint
- `npm run format` - Format code with Prettier

## 📚 Documentation

- [Architecture](./docs/ARCHITECTURE.md) - System design and data flow
- [Tasks](./docs/TASKS.md) - Detailed task breakdown
- [API Specification](./docs/API_SPEC.md) - Backend API endpoints

## 🤝 Contributing

1. Checkout the appropriate feature branch
2. Implement your assigned task
3. Ensure no business logic is introduced (only scaffolding)
4. Submit a pull request with proper conventional commit message

## 📝 Commit Convention

- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code style changes
- `refactor:` - Code refactoring
- `test:` - Adding tests
- `chore:` - Maintenance tasks

---

**Team Lead:** @mohammedsamsuthin.k  
**Organization:** Smartsoft AI Innovation Team
