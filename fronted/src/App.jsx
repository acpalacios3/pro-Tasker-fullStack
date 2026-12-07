import './App.css'

// Import React Router components
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Import pages
import HomePage from "./pages/HomePage";
import Register from "./pages/Register";
import Login from "./pages/Login";
import DashboardProject from "./pages/DashboardProject";
import ProjectTasks from "./pages/ProjectTasks";
import NavBar from './components/NavBar';

import ProtectedRoute from './components/ProtectedRoute';

function App() {
    return (
       
        <BrowserRouter>
        <NavBar/>
            <Routes>
                {/* Home page */}
                <Route path="/" element={<HomePage />} />

                {/* Authentication pages */}
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />

                {/* Project pages */}
                {/* Protected project routes */}
                <Route element={<ProtectedRoute />}>
                    <Route path="/dashboard" element={<DashboardProject />} />
                    <Route path="/projects/:projectId/tasks" element={<ProjectTasks />} />
                </Route>
            </Routes>
        </BrowserRouter>
     
    );
}

export default App;
