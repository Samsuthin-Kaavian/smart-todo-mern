# Smart Todo App - API Specification

## Overview

This document defines the REST API endpoints for the Smart Todo App backend service.

## Base URL

```
http://localhost:5000/api
```

## Authentication

// TODO: implement JWT authentication
// TODO: add API key validation for external services

## Response Format

All API responses follow this standard format:

```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}
```

## Error Handling

### HTTP Status Codes
- `200` - Success
- `201` - Created
- `400` - Bad Request
- `401` - Unauthorized
- `404` - Not Found
- `500` - Internal Server Error

### Error Response Format
```typescript
interface ErrorResponse {
  success: false;
  error: string;
  message: string;
  timestamp: string;
}
```

## Endpoints

### Todo Management

#### GET /api/todos
- **Purpose**: List all todos
- **Method**: GET
- **Query Parameters**:
  - `status?` - Filter by status ("open" | "done")
  - `search?` - Search in title and description
  - `limit?` - Number of items per page (default: 20)
  - `page?` - Page number (default: 1)
- **Response**: `200` → `Todo[]`
- **Headers**: 
  - `Content-Type: application/json`
- **Example Response**:
  ```json
  {
    "success": true,
    "data": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Complete project setup",
        "description": "Set up the initial project structure",
        "status": "open",
        "dueDate": "2024-01-15T00:00:00.000Z",
        "createdAt": "2024-01-01T10:00:00.000Z",
        "updatedAt": "2024-01-01T10:00:00.000Z"
      }
    ],
    "message": "Todos retrieved successfully",
    "timestamp": "2024-01-01T10:00:00.000Z"
  }
  ```
- **Validation**: // TODO: implement query parameter validation
- **// TODO(ST002): implement controller, service, route.**

---

#### POST /api/todos
- **Purpose**: Create a todo
- **Method**: POST
- **Request Body**:
  ```typescript
  {
    title: string;           // Required: Todo title
    description?: string;    // Optional: Todo description
    dueDate?: string;        // Optional: Due date (ISO string)
  }
  ```
- **Response**: `201` → `Todo`
- **Headers**: 
  - `Content-Type: application/json`
- **Example Request**:
  ```json
  {
    "title": "New todo item",
    "description": "This is a new todo",
    "dueDate": "2024-01-20T00:00:00.000Z"
  }
  ```
- **Example Response**:
  ```json
  {
    "success": true,
    "data": {
      "_id": "507f1f77bcf86cd799439012",
      "title": "New todo item",
      "description": "This is a new todo",
      "status": "open",
      "dueDate": "2024-01-20T00:00:00.000Z",
      "createdAt": "2024-01-01T10:00:00.000Z",
      "updatedAt": "2024-01-01T10:00:00.000Z"
    },
    "message": "Todo created successfully",
    "timestamp": "2024-01-01T10:00:00.000Z"
  }
  ```
- **Validation**: // TODO: implement request body validation
- **// TODO(ST003): implement controller, service, route.**

---

#### GET /api/todos/:id
- **Purpose**: Get a specific todo by ID
- **Method**: GET
- **Path Parameters**:
  - `id` - Todo ID (MongoDB ObjectId)
- **Response**: `200` → `Todo`
- **// TODO: implement controller, service, route.**

---

#### PUT /api/todos/:id
- **Purpose**: Update a todo
- **Method**: PUT
- **Path Parameters**:
  - `id` - Todo ID (MongoDB ObjectId)
- **Request Body**: Same as POST (all fields optional)
- **Response**: `200` → `Todo`
- **// TODO: implement controller, service, route.**

---

#### DELETE /api/todos/:id
- **Purpose**: Delete a todo
- **Method**: DELETE
- **Path Parameters**:
  - `id` - Todo ID (MongoDB ObjectId)
- **Response**: `200` → `{ message: string }`
- **// TODO: implement controller, service, route.**

---

#### PATCH /api/todos/:id/status
- **Purpose**: Update todo status
- **Method**: PATCH
- **Path Parameters**:
  - `id` - Todo ID (MongoDB ObjectId)
- **Request Body**:
  ```typescript
  {
    status: "open" | "done";
  }
  ```
- **Response**: `200` → `Todo`
- **// TODO: implement controller, service, route.**

## Data Models

### Todo Model
```typescript
interface Todo {
  _id: string;                    // MongoDB ObjectId
  title: string;                  // Required: Todo title
  description?: string;           // Optional: Todo description
  status: "open" | "done";        // Todo completion status
  dueDate?: Date;                 // Optional: Due date
  createdAt: Date;                // Creation timestamp
  updatedAt: Date;                // Last update timestamp
}
```

### Create Todo Request
```typescript
interface CreateTodoRequest {
  title: string;                  // Required: Todo title
  description?: string;           // Optional: Todo description
  dueDate?: string;               // Optional: Due date (ISO string)
}
```

### Update Todo Request
```typescript
interface UpdateTodoRequest {
  title?: string;                 // Optional: Todo title
  description?: string;           // Optional: Todo description
  status?: "open" | "done";      // Optional: Todo status
  dueDate?: string;               // Optional: Due date (ISO string)
}
```

## Rate Limiting

// TODO: implement rate limiting per IP address
// TODO: add rate limit headers to responses

## CORS Configuration

// TODO: configure CORS for frontend domain
// TODO: add preflight request handling

## Monitoring and Logging

// TODO: implement request/response logging
// TODO: add performance metrics collection
// TODO: implement health check endpoint

## Future Endpoints

// TODO: implement user authentication endpoints
// TODO: add todo categories and tags
// TODO: implement bulk operations
// TODO: add search and filtering endpoints
// TODO: implement todo sharing and collaboration
