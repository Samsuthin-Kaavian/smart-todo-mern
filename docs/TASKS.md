# Smart Todo App - Task Breakdown

## Task Overview

This document outlines the specific tasks assigned to each team member for the Smart Todo App development.

## Task Assignment Table

| Code | Title | Assignee | Branch | Status |
|------|-------|----------|---------|---------|
| ST001 | Schema Definition & MongoDB Connection | kokila-Kaavian | `feature/ST001-schema-db` | TODO |
| ST002 | Show Todo Items – API & UI | Samsuthin-Kaavian | `feature/ST002-show-todos` | TODO |
| ST003 | Create Todo Items – API & UI | Poomathi-Kaavian | `feature/ST003-create-todo` | TODO |

## Detailed Task Descriptions

### ST001: Schema Definition & MongoDB Connection
**Assignee:** kokila-Kaavian  
**Branch:** `feature/ST001-schema-db`

#### Backend Tasks
- [ ] Define Todo Mongoose schema in `server/src/models/Todo.ts`
- [ ] Implement MongoDB connection in `server/src/config/db.ts`
- [ ] Add environment variable handling for `MONGO_URI`
- [ ] Test database connection and error handling

#### Files to Modify
- `server/src/models/Todo.ts`
- `server/src/config/db.ts`
- `server/src/index.ts`

#### Acceptance Criteria
- [ ] Todo schema includes all required fields (title, description, status, dueDate, timestamps)
- [ ] MongoDB connection established successfully
- [ ] Connection errors handled gracefully
- [ ] Environment variables properly configured

---

### ST002: Show Todo Items – API & UI
**Assignee:** Samsuthin-Kaavian  
**Branch:** `feature/ST002-show-todos`

#### Backend Tasks
- [ ] Implement GET `/api/todos` endpoint in `server/src/controllers/todoController.ts`
- [ ] Add route handler in `server/src/routes/todoRoutes.ts`
- [ ] Implement basic error handling

#### Frontend Tasks
- [ ] Create `TodoList` component in `client/src/components/TodoList.tsx`
- [ ] Create `TodoItem` component in `client/src/components/TodoItem.tsx`
- [ ] Implement API call in `client/src/api/todoApi.ts`
- [ ] Update `TodosPage` to display todo list
- [ ] Add loading and empty states

#### Files to Modify
- `server/src/controllers/todoController.ts`
- `server/src/routes/todoRoutes.ts`
- `client/src/components/TodoList.tsx`
- `client/src/components/TodoItem.tsx`
- `client/src/api/todoApi.ts`
- `client/src/pages/TodosPage.tsx`

#### Acceptance Criteria
- [ ] API endpoint returns list of todos
- [ ] Frontend displays todos in a clean list format
- [ ] Loading states implemented
- [ ] Empty state handled gracefully
- [ ] Basic error handling in place

---

### ST003: Create Todo Items – API & UI
**Assignee:** Poomathi-Kaavian  
**Branch:** `feature/ST003-create-todo`

#### Backend Tasks
- [ ] Implement POST `/api/todos` endpoint in `server/src/controllers/todoController.ts`
- [ ] Add route handler in `server/src/routes/todoRoutes.ts`
- [ ] Implement basic input validation
- [ ] Add error handling for invalid input

#### Frontend Tasks
- [ ] Create `TodoForm` component in `client/src/components/TodoForm.tsx`
- [ ] Implement form submission in `client/src/api/todoApi.ts`
- [ ] Update `CreateTodoPage` to handle form submission
- [ ] Add form validation and error handling
- [ ] Implement success feedback

#### Files to Modify
- `server/src/controllers/todoController.ts`
- `server/src/routes/todoRoutes.ts`
- `client/src/components/TodoForm.tsx`
- `client/src/api/todoApi.ts`
- `client/src/pages/CreateTodoPage.tsx`

#### Acceptance Criteria
- [ ] API endpoint accepts POST requests with todo data
- [ ] Form includes fields for title, description, and due date
- [ ] Input validation implemented
- [ ] Success feedback provided after creation
- [ ] Error handling for failed submissions

## Development Guidelines

### Code Quality
- [ ] Follow TypeScript best practices
- [ ] Use consistent naming conventions
- [ ] Add appropriate comments and documentation
- [ ] Ensure no business logic is implemented (only scaffolding)

### Testing
- [ ] Test API endpoints manually
- [ ] Verify frontend components render correctly
- [ ] Check error handling scenarios
- [ ] Validate form submissions

### Git Workflow
- [ ] Work on assigned feature branch
- [ ] Commit frequently with descriptive messages
- [ ] Use conventional commit format
- [ ] Create pull request when ready for review

## Dependencies Between Tasks

- **ST001** must be completed first (database foundation)
- **ST002** and **ST003** can be developed in parallel after ST001
- All tasks should be completed before integration testing

## Definition of Done

A task is considered complete when:
- [ ] All acceptance criteria are met
- [ ] Code follows project conventions
- [ ] No business logic is introduced (only scaffolding)
- [ ] Pull request is approved and merged
- [ ] Feature branch is deleted after merge

## Questions and Clarifications

For any questions about task requirements or implementation details, please reach out to the team lead @mohammedsamsuthin.k
