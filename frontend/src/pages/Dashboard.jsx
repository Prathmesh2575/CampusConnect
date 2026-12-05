
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import Loader from "../components/Loader";
function Dashboard() {

    const navigate = useNavigate();

    // User and profile states
    const [user, setUser] = useState(null);
    const [profile, setProfile] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Placement statistics states
    const [placementStats, setPlacementStats] = useState(null);
    const [placementError, setPlacementError] = useState("");

    // Application states
    const [applicationCount, setApplicationCount] = useState(null);
    const [applicationError, setApplicationError] = useState("");

    // ========================================
    // 1. FETCH USER AND ACADEMIC PROFILE
    // ========================================

    useEffect(() => {

        const fetchDashboard = async () => {
            try {

                const userResponse = await API.get(
                    "/auth/me"
                );

                const currentUser = userResponse.data.user;

                setUser(currentUser);

                // Redirect admin to admin dashboard
                if (currentUser.role === "admin") {
                    navigate("/admin/dashboard", {
                        replace: true
                    });
                    return;
                }

                // Fetch student academic profile
                if (currentUser.role === "student") {

                    try {

                        const profileResponse = await API.get(
                            "/students/profile"
                        );

                        setProfile(
                            profileResponse.data.student
                        );

                    } catch (err) {

                        if (err.response?.status === 404) {
                            setProfile(null);
                        } else {
                            throw err;
                        }

                    }
                }

            } catch (err) {

                if (err.response?.status === 401) {

                    localStorage.removeItem("token");
                    localStorage.removeItem("user");

                    navigate("/login");

                } else {

                    setError(
                        err.response?.data?.message ||
                        "Unable to load dashboard"
                    );

                }

            } finally {

                setLoading(false);

            }
        };

        fetchDashboard();

    }, [navigate]);

    // ========================================
    // 2. FETCH PLACEMENT STATISTICS
    // ========================================

    useEffect(() => {

        if (user?.role !== "student") {
            return;
        }

        const fetchPlacementStats = async () => {
            try {

                const response = await API.get(
                    "/eligibility/jobs"
                );

                setPlacementStats({
                    totalJobs: response.data.totalJobs,
                    eligibleJobs: response.data.eligibleJobs,
                    notEligibleJobs: response.data.notEligibleJobs
                });

            } catch (err) {

                setPlacementError(
                    err.response?.data?.message ||
                    "Unable to load placement statistics"
                );

            }
        };

        fetchPlacementStats();

    }, [user]);

    // ========================================
    // 3. FETCH APPLICATION COUNT
    // ========================================

    useEffect(() => {

        if (user?.role !== "student") {
            return;
        }

        const fetchApplications = async () => {
            try {

                const response = await API.get(
                    "/applications/my"
                );

                const applications = Array.isArray(response.data)
                    ? response.data
                    : response.data.applications;

                if (!Array.isArray(applications)) {
                    throw new Error("Invalid applications response");
                }

                setApplicationCount(
                    applications.length
                );

            } catch (err) {

                setApplicationError(
                    err.response?.data?.message ||
                    "Unable to load applications"
                );

            }
        };

        fetchApplications();

    }, [user]);

    // ========================================
    // 4. LOADING STATE
    // ========================================
if (loading) {
    return <Loader message="Loading dashboard..." />;
}

    // ========================================
    // 5. ERROR STATE
    // ========================================

    if (error || !user) {
        return (
            <div className="container py-5">

                <div className="alert alert-danger">
                    {error || "User not found"}
                </div>

            </div>
        );
    }

    if (user.role === "admin") {
        return null;
    }

    // ========================================
    // 6. STUDENT DASHBOARD UI
    // ========================================

    return (
        <div className="container py-5">

            <h2 className="fw-bold">
                Welcome, {user.name}!
            </h2>

            <p className="text-muted">
                Manage your placement journey.
            </p>

            {/* Incomplete profile warning */}

            {!profile && (

                <div className="alert alert-warning">

                    <h5 className="fw-bold">
                        Complete Your Academic Profile
                    </h5>

                    <p>
                        Complete your profile to check placement
                        eligibility and apply for jobs.
                    </p>

                    <Link
                        to="/profile"
                        className="btn btn-warning"
                    >
                        Complete Profile
                    </Link>

                </div>

            )}

            {/* Main Dashboard Cards */}

            <div className="row g-3 my-4">

                {/* Profile Status Card */}

                <div className="col-12 col-md-4">

                    <div className="card shadow-sm p-4 h-100">

                        <h6 className="text-muted">
                            Profile Status
                        </h6>

                        <h4 className={
                            profile
                                ? "text-success fw-bold"
                                : "text-warning fw-bold"
                        }>
                            {profile ? "Complete" : "Incomplete"}
                        </h4>

                        <p className="text-muted">
                            Manage your academic information
                        </p>

                        <Link
                            to="/profile"
                            className="btn btn-outline-primary mt-auto"
                        >
                            {profile
                                ? "Edit Profile"
                                : "Complete Profile"}
                        </Link>

                    </div>

                </div>

                {/* Eligible Drives Card */}

                <div className="col-12 col-md-4">

                    <div className="card shadow-sm p-4 h-100">

                        <h6 className="text-muted">
                            Eligible Drives
                        </h6>

                        <h2 className="text-success fw-bold">

                            {placementStats?.eligibleJobs ?? "—"}

                        </h2>

                        <p className="text-muted">
                            Placement opportunities you qualify for
                        </p>

                        <Link
                            to="/placements"
                            className="btn btn-success mt-auto"
                        >
                            View Placement Drives
                        </Link>

                    </div>

                </div>

                {/* My Applications Card */}

                <div className="col-12 col-md-4">

                    <div className="card shadow-sm p-4 h-100">

                        <h6 className="text-muted">
                            My Applications
                        </h6>

                        <h2 className="text-primary fw-bold">

                            {applicationCount ?? "—"}

                        </h2>

                        <p className="text-muted">
                            Total placement applications submitted
                        </p>

                        {applicationError && (

                            <small className="text-danger mb-2">
                                {applicationError}
                            </small>

                        )}

                        <Link
                            to="/my-applications"
                            className="btn btn-primary mt-auto"
                        >
                            Track Applications
                        </Link>

                    </div>

                </div>

            </div>

            {/* ========================================
                PLACEMENT OVERVIEW
            ======================================== */}

            <h4 className="fw-bold mt-5 mb-3">
                Placement Overview
            </h4>

            {placementError && (

                <div className="alert alert-danger">
                    {placementError}
                </div>

            )}

            {!placementStats && !placementError && (

                <p className="text-muted">
                    Loading placement statistics...
                </p>

            )}

            {placementStats && (

                <div className="row g-3">

                    {/* Available Drives */}

                    <div className="col-12 col-md-4">

                        <div className="card shadow-sm p-4 h-100">

                            <h6 className="text-muted">
                                Available Drives
                            </h6>

                            <h2 className="text-primary fw-bold">

                                {placementStats.totalJobs}

                            </h2>

                        </div>

                    </div>

                    {/* Eligible Drives */}

                    <div className="col-12 col-md-4">

                        <div className="card shadow-sm p-4 h-100">

                            <h6 className="text-muted">
                                Eligible Drives
                            </h6>

                            <h2 className="text-success fw-bold">

                                {placementStats.eligibleJobs}

                            </h2>

                        </div>

                    </div>

                    {/* Not Eligible Drives */}

                    <div className="col-12 col-md-4">

                        <div className="card shadow-sm p-4 h-100">

                            <h6 className="text-muted">
                                Not Eligible
                            </h6>

                            <h2 className="text-danger fw-bold">

                                {placementStats.notEligibleJobs}

                            </h2>

                        </div>

                    </div>

                </div>

            )}

            <Link
                to="/placements"
                className="btn btn-primary mt-4 mb-5"
            >
                View Placement Opportunities
            </Link>

            {/* ========================================
                ACCOUNT INFORMATION
            ======================================== */}

            <div className="card shadow-sm p-4 mb-4">

                <h4 className="fw-bold mb-3">
                    Account Information
                </h4>

                <p className="mb-2">

                    <strong>Name:</strong> {user.name}

                </p>

                <p className="mb-2">

                    <strong>Email:</strong> {user.email}

                </p>

                <p className="mb-0">

                    <strong>Role:</strong> Student

                </p>

            </div>

            {/* ========================================
                ACADEMIC PROFILE
            ======================================== */}

            <div className="card shadow-sm p-4">

                <div className="d-flex flex-wrap gap-3 justify-content-between align-items-center mb-4">

                    <h4 className="fw-bold mb-0">
                        Academic Profile
                    </h4>

                    <Link
                        to="/profile"
                        className="btn btn-primary"
                    >
                        {profile
                            ? "Edit Profile"
                            : "Complete Profile"}
                    </Link>

                </div>

                {profile ? (

                    <>

                        <div className="row g-3">

                            <div className="col-md-6">

                                <strong>Branch:</strong>

                                <p>{profile.branch}</p>

                            </div>

                            <div className="col-md-6">

                                <strong>Graduation Year:</strong>

                                <p>{profile.graduationYear}</p>

                            </div>

                            <div className="col-md-6">

                                <strong>CGPA:</strong>

                                <p>{profile.cgpa}</p>

                            </div>

                            <div className="col-md-6">

                                <strong>Active Backlogs:</strong>

                                <p>{profile.backlogs}</p>

                            </div>

                            <div className="col-md-6">

                                <strong>10th Percentage:</strong>

                                <p>{profile.tenthPercentage}%</p>

                            </div>

                            <div className="col-md-6">

                                <strong>12th Percentage:</strong>

                                <p>{profile.twelfthPercentage}%</p>

                            </div>

                        </div>

                        <hr />

                        <h5 className="fw-bold">
                            Technical Skills
                        </h5>

                        <div className="d-flex flex-wrap gap-2">

                            {profile.skills?.length > 0 ? (

                                profile.skills.map((skill, index) => (

                                    <span
                                        key={index}
                                        className="badge bg-primary p-2"
                                    >
                                        {skill}
                                    </span>

                                ))

                            ) : (

                                <p className="text-muted">
                                    No skills added yet.
                                </p>

                            )}

                        </div>

                    </>

                ) : (

                    <div className="alert alert-warning mb-0">

                        Please complete your academic profile
                        to check placement eligibility.

                    </div>

                )}

            </div>

        </div>
    );
}

export default Dashboard;
