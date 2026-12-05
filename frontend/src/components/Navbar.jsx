
import { useEffect, useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import API from "../services/api";

function Navbar() {

    const navigate = useNavigate();
    const location = useLocation();

    const [user, setUser] = useState(null);

    // Fetch logged-in user
    useEffect(() => {

        let active = true;

        const fetchUser = async () => {

            if (!localStorage.getItem("token")) {
                setUser(null);
                return;
            }

            try {

                const response = await API.get("/auth/me");

                if (active) {
                    setUser(response.data.user);
                }

            } catch (err) {

                if (active && err.response?.status === 401) {

                    localStorage.removeItem("token");
                    localStorage.removeItem("user");

                    setUser(null);
                }
            }
        };

        fetchUser();

        return () => {
            active = false;
        };

    }, [location.pathname]);

    // Logout
    const handleLogout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);

        navigate("/login");
    };

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">

            <div className="container">

                {/* Website Logo */}

                <Link className="navbar-brand fw-bold" to="/">
                    CampusConnect
                </Link>

                {/* Mobile Menu Button */}

                <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navbarMenu"
                    aria-controls="navbarMenu"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div
                    className="collapse navbar-collapse"
                    id="navbarMenu"
                >

                    <div className="navbar-nav ms-auto">

                        <Link className="nav-link" to="/">
                            Home
                        </Link>

                        {user ? (
                            <>

                                {user.role === "admin" ? (

                                    <>
                                        {/* Admin Navigation */}

                                        <Link
                                            className="nav-link"
                                            to="/admin/dashboard"
                                        >
                                            Admin Dashboard
                                        </Link>

                                        <Link
                                            className="nav-link"
                                            to="/admin/students"
                                        >
                                            Students
                                        </Link>

                                        <Link
                                            className="nav-link"
                                            to="/admin/jobs"
                                        >
                                            Placement Drives
                                        </Link>

                                        <Link
                                            className="nav-link"
                                            to="/admin/applications"
                                        >
                                            Manage Applications
                                        </Link>
                                    </>

                                ) : (

                                    <>
                                        {/* Student Navigation */}

                                        <Link
                                            className="nav-link"
                                            to="/dashboard"
                                        >
                                            Dashboard
                                        </Link>

                                        <Link
                                            className="nav-link"
                                            to="/profile"
                                        >
                                            My Profile
                                        </Link>

                                        <Link
                                            className="nav-link"
                                            to="/placements"
                                        >
                                            Placement Drives
                                        </Link>

                                        <Link
                                            className="nav-link"
                                            to="/my-applications"
                                        >
                                            My Applications
                                        </Link>
                                    </>

                                )}

                                {/* Logout Button */}

                                <button
                                    className="btn btn-outline-light ms-lg-3"
                                    onClick={handleLogout}
                                >
                                    Logout
                                </button>

                            </>
                        ) : (

                            <>
                                {/* Guest Navigation */}

                                <Link
                                    className="nav-link"
                                    to="/login"
                                >
                                    Login
                                </Link>

                                <Link
                                    className="btn btn-primary ms-lg-3"
                                    to="/register"
                                >
                                    Register
                                </Link>
                            </>

                        )}

                    </div>

                </div>

            </div>

        </nav>
    );
}

export default Navbar;
