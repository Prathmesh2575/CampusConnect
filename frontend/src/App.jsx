
import {
    Routes,
    Route,
    useLocation
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";
import Footer from "./components/Footer";

// Public pages
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import NotFound from "./pages/NotFound";

// Student pages
import Dashboard from "./pages/Dashboard";
import StudentProfile from "./pages/StudentProfile";
import PlacementDrives from "./pages/PlacementDrives";
import MyApplications from "./pages/MyApplications";

// Admin pages
import AdminDashboard from "./pages/AdminDashboard";
import AdminStudents from "./pages/AdminStudents";
import AdminJobs from "./pages/AdminJobs";
import JobForm from "./pages/JobForm";
import AdminApplications from "./pages/AdminApplications";

function App() {

    const location = useLocation();

    return (
        <>

            {/* Navigation Bar */}

            <Navbar key={location.key} />

            {/* Main Page Content */}

            <main className="flex-grow-1">

                <Routes>

                    {/* =========================
                        PUBLIC ROUTES
                    ========================= */}

                    <Route
                        path="/"
                        element={<Home />}
                    />

                    <Route
                        path="/register"
                        element={<Register />}
                    />

                    <Route
                        path="/login"
                        element={<Login />}
                    />

                    {/* =========================
                        STUDENT ROUTES
                    ========================= */}

                    <Route
                        path="/dashboard"
                        element={
                            <ProtectedRoute
                                key="student-dashboard"
                                role="student"
                            >
                                <Dashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/profile"
                        element={
                            <ProtectedRoute
                                key="student-profile"
                                role="student"
                            >
                                <StudentProfile />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/placements"
                        element={
                            <ProtectedRoute
                                key="student-placements"
                                role="student"
                            >
                                <PlacementDrives />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/my-applications"
                        element={
                            <ProtectedRoute
                                key="student-applications"
                                role="student"
                            >
                                <MyApplications />
                            </ProtectedRoute>
                        }
                    />

                    {/* =========================
                        ADMIN ROUTES
                    ========================= */}

                    <Route
                        path="/admin/dashboard"
                        element={
                            <ProtectedRoute
                                key="admin-dashboard"
                                role="admin"
                            >
                                <AdminDashboard />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/students"
                        element={
                            <ProtectedRoute
                                key="admin-students"
                                role="admin"
                            >
                                <AdminStudents />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/jobs"
                        element={
                            <ProtectedRoute
                                key="admin-jobs"
                                role="admin"
                            >
                                <AdminJobs />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/jobs/create"
                        element={
                            <ProtectedRoute
                                key="create-job"
                                role="admin"
                            >
                                <JobForm />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/jobs/edit/:id"
                        element={
                            <ProtectedRoute
                                key="edit-job"
                                role="admin"
                            >
                                <JobForm />
                            </ProtectedRoute>
                        }
                    />

                    <Route
                        path="/admin/applications"
                        element={
                            <ProtectedRoute
                                key="admin-applications"
                                role="admin"
                            >
                                <AdminApplications />
                            </ProtectedRoute>
                        }
                    />

                    {/* =========================
                        PAGE NOT FOUND
                    ========================= */}

                    <Route
                        path="*"
                        element={<NotFound />}
                    />

                </Routes>

            </main>

            {/* Footer */}

            <Footer />

        </>
    );
}

export default App;
