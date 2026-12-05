
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import Loader from "../components/Loader";
function AdminDashboard() {

    const [stats, setStats] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchStats = async () => {
            try {
                const response = await API.get("/admin/stats");
                setStats(response.data);

            } catch  {
                setError("Unable to load dashboard statistics");
            } finally {
                setLoading(false);
            }
        };

        fetchStats();

    }, []);
if (loading) {
    return <Loader message="Loading admin dashboard..." />;
}

    if (error || !stats) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">
                    {error || "Statistics unavailable"}
                </div>
            </div>
        );
    }

    return (
        <div className="container py-5">

            <h2 className="fw-bold">
                Admin Dashboard
            </h2>

            <p className="text-muted">
                Manage students and campus placement activities.
            </p>

            {/* Dashboard Statistics */}

            <div className="row g-4 my-4">

                {/* Total Students */}

                <div className="col-12 col-sm-6 col-lg-4">
                    <div className="card shadow-sm p-4 h-100">
                        <h6 className="text-muted">
                            Total Students
                        </h6>

                        <h2 className="text-primary fw-bold">
                            {stats.totalStudents}
                        </h2>
                    </div>
                </div>

                {/* Completed Profiles */}

                <div className="col-12 col-sm-6 col-lg-4">
                    <div className="card shadow-sm p-4 h-100">
                        <h6 className="text-muted">
                            Completed Profiles
                        </h6>

                        <h2 className="text-success fw-bold">
                            {stats.completedProfiles}
                        </h2>
                    </div>
                </div>

                {/* Pending Profiles */}

                <div className="col-12 col-sm-6 col-lg-4">
                    <div className="card shadow-sm p-4 h-100">
                        <h6 className="text-muted">
                            Pending Profiles
                        </h6>

                        <h2 className="text-warning fw-bold">
                            {stats.pendingProfiles}
                        </h2>
                    </div>
                </div>

                {/* Total Placement Drives */}

                <div className="col-12 col-sm-6 col-lg-4">
                    <div className="card shadow-sm p-4 h-100">
                        <h6 className="text-muted">
                            Total Placement Drives
                        </h6>

                        <h2 className="text-primary fw-bold">
                            {stats.totalJobs}
                        </h2>
                    </div>
                </div>

                {/* Active Placement Drives */}

                <div className="col-12 col-sm-6 col-lg-4">
                    <div className="card shadow-sm p-4 h-100">
                        <h6 className="text-muted">
                            Active Placement Drives
                        </h6>

                        <h2 className="text-success fw-bold">
                            {stats.activeJobs}
                        </h2>
                    </div>
                </div>

            </div>

            {/* Management Panel */}

            <h4 className="fw-bold mb-3">
                Management Panel
            </h4>

            <div className="row g-4">

                {/* Student Management */}

                <div className="col-12 col-md-4">
                    <div className="card shadow-sm p-4 h-100">

                        <h5>Student Management</h5>

                        <p className="text-muted">
                            View registered students and
                            their academic profiles.
                        </p>

                        <Link
                            to="/admin/students"
                            className="btn btn-primary mt-auto"
                        >
                            View Students
                        </Link>

                    </div>
                </div>

                {/* Placement Drives */}

                <div className="col-12 col-md-4">
                    <div className="card shadow-sm p-4 h-100">

                        <h5>Placement Drives</h5>

                        <p className="text-muted">
                            Create and manage company
                            recruitment drives.
                        </p>

                        <Link
                            to="/admin/jobs"
                            className="btn btn-primary mt-auto"
                        >
                            Manage Drives
                        </Link>

                    </div>
                </div>
                <div className="card shadow-sm p-4 mt-4">

    <h5 className="fw-bold">
        Manage Applications
    </h5>

    <p className="text-muted">
        Review student applications, shortlist candidates
        and update recruitment results.
    </p>

    <Link
        to="/admin/applications"
        className="btn btn-primary"
    >
        View All Applications
    </Link>

</div>

                {/* Applications */}

                <div className="col-12 col-md-4">
                    <div className="card shadow-sm p-4 h-100">

                        <h5>Applications</h5>

                        <p className="text-muted">
                            Manage student applications
                            and recruitment status.
                        </p>

                        <button
                            className="btn btn-secondary mt-auto"
                            disabled
                        >
                            Coming Soon
                        </button>

                    </div>
                </div>

            </div>

        </div>
    );
}

export default AdminDashboard;
