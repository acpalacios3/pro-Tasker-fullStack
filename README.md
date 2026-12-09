# PROJECT - Full-Stack MERN Application

## Overview

Development of the "Pro-Tasker" product. The objective is to create a project management tool. The application must utilize the MERN stack, incorporating a secure, feature-rich backend API, a dynamic and responsive React frontend, and an efficient deployment workflow.

## Planning:


1. Backend
2. Frontend
3. Project documentation in the README file
3. Frontend Configuration and Integration with Backend.
4. Deploying Backend and Frontend with Render
5. Final test

| Feature | Description | 
|---------|-------------|
| Register | User registration | 
| Login | User authentication | 
| Projects | Project management | 
| Tasks | Task management | 
| Collaborators | Invite collaborators | 


******************************************************************
## 1. BACKEND
******************************************************************

### Configuration and structure

1. Backend (Node.js + Express) - Database (MongoDB Atlas + Mongoose)

#### Structure:[x]
```

* config /connection.js
* controllers:
    - userController.js
    - projectController.js
    - taskController.js
* images-tester-postman
* middleware/auth.js
* models:
    - User.js
    - Project.js
    - Task.js
* routes:
    - userRoutes.js 
    - projectRoutes.js  
    - taskRoutes.js
* utils
* files:
  - .env
  - .env.example
* package.json  (Dependencies)
* create server.js file
* create .env file and and add the necessary environmment variables, for example:
    
    - MONGO_URI = Replace with your MongoDB Atlas connection string
    - JWT_SECRET = Choose a long, random string for your JWT secret
    - CLIENT_ORIGIN = Add our frontend origin url

- create .gitgnore file (add the directories or files that should be ignored so they are not uploaded to the GitHub repository)
```

#### Configuration [x]
* Installation:
- npm init -y
- Change type in package.json to "module"
- create server.js file
- Install dependencies:
    - npm install express
    - npm install dotenv
    - npm install mongodb
    - npm install mongoose
    - npm install -D nodemon
    - npm install bcrypt   (Implementing Hashing)
    - npm install jsonwebtoken (Jason Web Token)

- The server runs at:
http://localhost:3001

### Backend Development Plan

#### Data Models [x]

* User:
    - username
    - email
    - password

* Project:
    - name
    - description
    - owner
    - collaborators
    - createdAt (date)

* Task:
    - title
    - description
    - status ("To Do", "In Progress", "Done")
    - dueDate
    - project 
    - createdBy
    - createdAt (date)

#### Authentication and Authorization [x]

- User registration.
- Password hashing with bcrypt.
- Login.
- JWT generation.
- Authentication middleware.
- Protection of private routes.
- Ownership-based authorization.
- Implement ar Endpoint:

    - POST /api/users/register
    - POST /api/users/login

### CRUD 

#### Projects: [x]

* POST /api/projects  
    - Create a new project. The owner’s ID must be taken from the req.user object (provided by the auth middleware)
    and saved with the new project .

* GET-all /api/projects 
    - Get all projects owned by the currently logged-in user

* GET /api/projects/:id 
    - Get a single project by its ID. This must be protected by an ownership check—a user can only get a project they own.
    
* PUT /api/projects/:id 
    - Update a project. Also protected by an ownership check.

* DELETE /api/projects/:id
    - Delete a project. Also protected by an ownership check.

#### Tasks: [x]

* POST /api/projects/:projectId/tasks
    - Create a new task for a specific project. Before creating the task, you must verify that the logged-in user owns the project specified by :projectId.

* GET-all /api/projects/:projectId/tasks
  - Get all the tasks of a project

* GET /api/projects/:projectId/tasks/:taskId 
    - Get a specific task from a project  

* PUT /api/tasks/:id 
    - Update a task
    
* DELETE /api/tasks/:id 
    - Delete a task

### Testing [x]

- API endpoints can be tested using Postman.
- Testing screens are located in the 'images-tester-postman' folder.

*******************************************************
## 2. FRONTEND
*******************************************************

### Configuration and structure

Frontend (React + Vite)

#### Structure: [x]

```
* src/
        * componenets:
            
            - Project:
                - Project.tsx
                - ProjectForm.tsx
                - ProjectList.tsx

            - Task:
                - Task.tsx
                - TaskForm.tsx
                - TaskList.tsx
            - NavBar
            - ProtectedRoutes.jsx
            - Spinner.jsx

        * context/AuthContext
        * pages:
            - HomePage.jsx	       Pro-Tasker welcome page.
            - Register.jsx	       Registration form.
            - Login.jsx	            Login form.
            - DashboardProject.jsx	Display and manage projects.
            - ProjectTasks.jsx	    Display and manage a project's tasks.

        * services:
            - authService.js (Use `authService.js` to make calls—or `fetch` requests—to the APIs.)
            - services/projectService (communicate with the backend.)
            - services/taskService.js (communicate with the backend.)

        * styles/ index.css
        * .env (VITE_BASE_URL=http://localhost:3001)
        * config.js  (export const BASE_URL = import.meta.env.VITE_BASE_URL)
```

* App.jsx
* main.jsx


#### Configuration [x]
* Installation:
* npm create vite@latest 
    - react-app
    - Javascript
    - Oxlint
* files created by Vite :
    - App.jsx Organize the routes
    - main.jsx start React
    - index.css
    - App.css

- npm install   (install the dependencies required to run React)  

- npm run dev (Start the development server) 
- The server runs at:
    http://localhost:5173

- npm install react-router-dom 
(It allows for navigating between different pages of an application via routes, without reloading the entire page.)
- install npm install cors (control which origins are permitted)

- Dependencies can be found in the `package.json` file.

### Frontend Development [x]

* implement navigation between pages and create basic code in pages 
* Configure (App.jsx) and tester the routes for pages 
   
   - http://localhost:5173/	                    Welcome to Pro-Tasker Project!
   - http://localhost:5173/register 	        Register
   - http://localhost:5173/login	            Login
   - http://localhost:5173/dashboard	        My Projects
   - http://localhost:5173/projects/1234/tasks	Project Tasks


* Create context for user and token data in React to share information between different components of an application without having to pass that information manually via props. 
    - create context (src/context/AuthContext) 
        - Import React tools : import { createContext, useState } from "react";
        - managing token storage in the browser using localStorage

    - In main.jsx or App.jsx use (import { AuthProvider } from .....)  
      AuthProvider wraps App; therefore, the pages in our application can access the context.

* configure `VITE_BASE_URL` in the `.env` file. 

* Create service/authService.js with functions:
    - registerUser() , register a new user 
    - loginUser() , login an existing user 

* Backend - (server.js - import cors from "cors"; )Implement Express CORS middleware to control which origins are permitted to communicate with our backend. (install: npm install cors, import cors from "cors";) 
 
#### Registration: [x]

   - create HTML code for form 
   - Field validation
   - send off our form data to our register route (in our backend) using service "../services/authService" function registerUser. 
   - Verify functionality for register with Page http://localhost:5173/register  

#### Login: [x]

   - create HTML code for form 
   - Field validation
   - Use useContext to access data and functions from the context
        - import {useContext } from "react"
        - import { AuthContext } from "../context/AuthContext";
        - const { login } = useContext(AuthContext);

   - send off our form data to our login route (in our backend) using service "../services/authService" function loginUser.
   - Verify functionality for login with Page  http://localhost:5173/login 

#### logout: [x]
    - handle user logout which is found in the AuthContext context

#### NavBar [x]
    - Use useContext to access data and functions from the context.
    - Implement calls to Login, Logout, Dashboard ,and Register based on the authentication status.   
    - call the NavBar component from App.jsx

#### Projects (Implement frontend functionality for project creation, retrieval, updating, deletion, and filtering.) [x]

    - ProjectForm.jsx	        Inputs for creating and editing projects.
    - Project.jsx	            Display an individual project.
    - ProjectList.jsx     	Display all projects.
    - DashboardProject.jsx	Organize and display the form and the list.
    - projectService.js	    Communicate with the backend.   services/projectService

##### Create Project: [x]

    - ProjectForm.jsx	        Inputs for creating and editing projects.
    - projectService.js	    Communicate with the backend. (fetch API POST in services/projectService function createProject)
    - DashboardProject.jsx    Projects are created: data is received from the form, sent to the backend, and success or error messages are displayed to the user.
    - App.jsx (<Route path="/dashboard" element={<DashboardProject />} />) The /dashboard route is defined, and it displays the DashboardProject component when the user accesses the URL.

##### Retrieve Projects [x]

    - projectService.js (src/services/projectService.js):
        - getProjects(): sends a GET request to the backend to fetch all projects (/api/projects, method: "GET").

    - DashboardProject.jsx:
        - Calls getProjects(), receives the projects from the backend, and stores them in the projects state.
        - Spinner Loading State (DashboardProject)
            - Created reusable Spinner.jsx component to display a loading indicator.
            - Added Spinner CSS with rotation animation.
            - Implemented loading state using useState(true).
            - Updated useEffect with setLoading(true) and finally { setLoading(false) }.
            - Displayed <Spinner /> while waiting for the API response.

    - ProjectList.jsx:
        - Iterates through the projects array using map() and renders a Project component for each project.
        - Passes the onEdit and onDelete functions to the Project component.

    - Project.jsx:
        - Displays the data for each project.
        - Renders the Edit and Delete buttons.


##### Update Project: [x]
    
    - updateProject(): sends a PUT request to the backend to update an existing project (/api/projects/:id endpoint).

    - ProjectForm.jsx:
        - handleChange: updates the form fields as the user types.
        - handleSubmit: sends the form data and selected project to the parent component, DashboardProject.jsx.

    - DashboardProject.jsx:
        - useState: stores the project selected for editing.
        - updateProject(): calls the service to update the project in the backend.
        - getProjects(): fetches the updated project list from the backend.
        

##### Delete Project [x]

    - projectService.js:
    - deleteProject(): sends a DELETE request to the backend to remove an existing project (/api/projects/:id endpoint).

    - Project.jsx:
    - onDelete: sends the selected project's ID to the parent component through the Delete button.

    - ProjectList.jsx:
        - Passes the onDelete function to each Project component.

    - DashboardProject.jsx:
        - handleDeleteProject(): asks for user confirmation before deleting the project.
        - deleteProject(): calls the service to delete the project from the backend.
        - getProjects(): fetches the updated project list from the backend.
        - Displays a success or error message after the operation.

  
#### Implement Task from frontend: 

##### Create Task:  [x] 
    - taskService.js (src/services/taskService.js):
        - createTask(): sends a POST request to the backend to create a task inside a specific project (/api/projects/:projectId/tasks endpoint).

    - TaskForm.jsx:
        - useState: stores the task form data (title, description, status, and dueDate).
        - handleChange: updates the form fields as the user types.
        - handleSubmit: sends the form data to the parent component, ProjectTasks.jsx.
    - ProjectTasks.jsx:
        - useParams(): retrieves the project ID from the URL.
        - useContext(): retrieves the authentication token from AuthContext.
        - handleAddTask(): receives the form data and calls createTask() to send the new task to the backend.
        - Displays success or error messages after the operation.

##### Retrieve Task [x]
    - taskService.js: getTasks() sends a GET request to the backend to retrieve tasks belonging to a project.
    - TaskList.jsx: iterates through the tasks array using map() and renders each Task component.
    - Task.jsx: displays task information (title, description, status, and due date).
    - ProjectTasks.jsx: calls getTasks(), stores the tasks in state, and refreshes the list after creating a new task.
    - App.css: adds basic styling to organize each task.


##### Update Task:  [x]
    - updateTask(): sends a PUT request to the backend to update an existing task (/api/projects/:projectId/tasks/:taskId endpoint).

    - TaskForm.jsx:
        - handleChange: updates the form fields as the user types.
        - useEffect: loads the selected task data into the form.
        - handleSubmit: sends the form data and selected task to the parent component, ProjectTasks.jsx.

    - TaskList.jsx and Task.jsx:
        - Pass the onEdit function and allow users to select a task for editing.

    - ProjectTasks.jsx:
        - useState: stores the task selected for editing.
        - handleEditTask(): selects the task to edit.
        - updateTask(): calls the service to update the task in the backend.
        - getTasks(): fetches the updated task list from the backend.

##### Delete Task: [x]
    - ( /projects/:projectId/tasks/:taskId endpoint)
    - deleteTask(): sends a DELETE request to the backend to remove an existing task.
    - handleDeleteTask(): handles the deletion from ProjectTasks.jsx and updates the task list.
    - TaskList.jsx: calls onDelete(task._id) to pass the task ID to the parent component.
    - ProjectTasks.jsx: receives the task ID and executes the deletion through deleteTask().

##### Filter Tasks by title and status [x]
    - ProjectTasks:
        - Added search input to find tasks by title.
        - Added status dropdown to filter tasks.

#### Verify User Session: [x]

    - Backend:
        - authMiddleware(): verifies the JWT token, checking its validity and expiration.
        - getCurrentUser() (userController.js): returns the authenticated user's information decoded from the JWT (req.user).
        - GET /api/users/current: protected route that uses authMiddleware before executing getCurrentUser().
    - Frontend:
        - getCurrentUser() (authService.js): sends a GET request to /api/users/current, including the JWT token in the Authorization header, to retrieve the authenticated user's information.
        - verifySession() (AuthContext.jsx): checks whether a token exists and calls the frontend getCurrentUser() to verify the user's session.
        - useEffect(): calls verifySession() whenever the token changes.
        - loading: tracks whether the session verification is in progress.


#### Protected Routes: [x]
    - Frontend: ProtectedRoute.jsx: checks the user's authentication status through AuthContext and redirects unauthenticated users to /login.     
    - App.jsx: groups private routes (/dashboard and /projects/:projectId/tasks) inside ProtectedRoute.
    - Outlet: renders the requested private page when the user is authenticated.

#### Manage Project Collaborators: [x]
    - Create Collaborators by email: 

        - Backend:
            - addCollaborator() (projectController.js): validates and adds registered users to a project.
            - POST /api/projects/:id/collaborators: protected route using authMiddleware.

        - Frontend:
            - addCollaborator() (projectService.js): sends the collaborator's email and JWT token to the backend.
            - handleAddCollaborator() (DashboardProject.jsx): handles the request and refreshes the project list.
            - ProjectList.jsx and Project.jsx: provide the email form, button, and success/error messages.
            - index.css: styles the collaborator form and messages.

    - As a collaborator, I can view and update tasks within a project I’ve been invited to.

       - Backend:
            - getTask(), updateTask() -  (taskController.js) : Allows the project owner and authorized collaborators to retrieve or update project tasks.
            - createTask(), deleteTask()-(taskController.js): Validates project access before allowing task creation or task deletion.
            
        - Frontend:
            - Project.jsx: Integrated AuthContext to identify the authenticated user and distinguish project owners from collaborators.
            - ProjectList.jsx: Prepared project listing to support projects owned by the user and projects shared with them.
            - ProjectTasks.jsx: Updated task access logic to support both project owners and invited collaborators.
            - Task.jsx: Adjusted task actions to allow collaborators to edit tasks while restricting task deletion to project owners.
            - TaskList.jsx: Maintained task rendering while passing edit and delete actions according to user permissions.


#### Styles Project: Styles CSS [x]

   - NavBar	Navigation and layout (logo)
   - HomePage	Welcome page (image)
   - Register	Registration form
   - Login	Login form
   - DashboardProject	Projects and project creation
   - ProjectTasks	Tasks and potential collaborators
   - Responsive Design


#### Custom error handling [x]

- useState: stores error messages.
- handleSubmit: validates that required fields are not empty.
- handleChange: clears the error when the user begins typing.
- noValidate: prevents default browser validation messages from appearing.   


#### Final tests

#### Deployment:

##### deployed backend web service on Render:
    https://pro-tasker-fullstack-wloc.onrender.com

* Render settings:
    - Name Web Service: pro-Tasker-fullStack 
    - Root Directory: backend
    - Build Command:npm install
    - Start Command: node server.js
    - Environment Variables
        - JWT_SECRET
        - MONGO_URI
        - PORT
        - CLIENT_ORIGIN = Add our frontend origin url

##### deployed frontend static site on Render:
    https://pro-tasker-fullstack-1-z86b.onrender.com

* Render settings:
    - Name Static Site: pro-Tasker-fullStack-1 
    - Root Directory: fronted/
    - Build Command: npm run build
    - Publish Directory: dist
    - Environment Variables:
        - VITE_BASE_URL : Add our backend origin url

