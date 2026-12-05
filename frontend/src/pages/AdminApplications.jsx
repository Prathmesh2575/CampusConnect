
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import API from "../services/api";
import ApplicationStatus from "../components/ApplicationStatus";
import AlertMessage from "../components/AlertMessage";
function AdminApplications() {

    const [applications, setApplications] = useState([]);

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("All");

    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);

    const [error, setError] = useState("");
    const [message, setMessage] = useState("");

    // Fetch all applications
    useEffect(() => {

        const fetchApplications = async () => {
            try {

                const response = await API.get(
                    "/applications"
                );

               const data = Array.isArray(response.data)
    ? response.data
    : response.data.applications;

if (!Array.isArray(data)) {
    throw new Error("Invalid applications response");
}

setApplications(data);

            } catch (error) {

                setError(
                    error.response?.data?.message ||
                    "Unable to fetch applications"
                );

            } finally {
                setLoading(false);
            }
        };

        fetchApplications();

    }, []);

    // Update application status
    const handleStatusUpdate = async (id, status) => {

        if (updatingId) {
            return;
        }

        const confirmed = window.confirm(
            `Change application status to ${status}?`
        );

        if (!confirmed) {
            return;
        }

        try {

            setUpdatingId(id);
            setError("");
            setMessage("");

            const response = await API.patch(
                `/applications/${id}/status`,
                { status }
            );

            const updatedApplication =
                response.data.application;

            setApplications(previousApplications =>

                previousApplications.map(application =>

                    application._id === id
                        ? updatedApplication
                        : application

                )

            );

            setMessage(response.data.message);

        } catch (error) {

            setError(
                error.response?.data?.message ||
                "Unable to update application status"
            );

        } finally {

            setUpdatingId(null);

        }
    };

    // Search and filter
    const filteredApplications = applications.filter(
        application => {

            const searchText = `
                ${application.studentId?.name || ""}
                ${application.studentId?.email || ""}
                ${application.jobId?.companyName || ""}
                ${application.jobId?.jobRole || ""}
            `.toLowerCase();

            const matchesSearch = searchText.includes(
                search.trim().toLowerCase()
            );

            const matchesStatus =
                filter === "All" ||
                application.status === filter;

            return matchesSearch && matchesStatus;
        }
    );

   if (loading) {
    return <Loader message="Loading student applications..." />;

}

    return (
        <div className="container py-5">

            <h2 className="fw-bold">
                Manage Applications
            </h2>

            <p className="text-muted">
                Review student applications and update
                recruitment status.
            </p>

            <AlertMessage type="success" message={message} />

            <AlertMessage type="danger" message={error} />

            {/* Statistics */}

            <div className="row g-3 my-4">

                {[
                    "Applied",
                    "Shortlisted",
                    "Selected",
                    "Rejected"
                ].map(status => (

                    <div
                        className="col-6 col-md-3"
                        key={status}
                    >

                        <div className="card shadow-sm p-3">

                            <ApplicationStatus
                                status={status}
                            />

                            <h2 className="fw-bold mt-3">

                                {applications.filter(
                                    application =>
                                        application.status === status
                                ).length}

                            </h2>

                        </div>

                    </div>

                ))}

            </div>

            {/* Search and filter */}

            <div className="row g-3 mb-4">

                <div className="col-md-8">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search student, email or company"
                        aria-label="Search applications"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                </div>

                <div className="col-md-4">

                    <select
                        className="form-select"
                        aria-label="Filter applications"
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    >

                        <option value="All">All Statuses</option>
                        <option value="Applied">Applied</option>
                        <option value="Shortlisted">Shortlisted</option>
                        <option value="Selected">Selected</option>
                        <option value="Rejected">Rejected</option>

                    </select>

                </div>

            </div>

            <p className="text-muted">
                Showing {filteredApplications.length} of{" "}
                {applications.length} applications
            </p>

            {/* Applications table */}

            <div className="table-responsive">

                <table className="table table-bordered table-hover align-middle">

                    <thead className="table-dark">

                        <tr>
                            <th>Student</th>
                            <th>Company</th>
                            <th>Job Role</th>
                            <th>Applied On</th>
                            <th>Status</th>
                            <th>Update Status</th>
                        </tr>

                    </thead>

                    <tbody>

                        {filteredApplications.map(application => (

                            <tr key={application._id}>

                                <td>

                                    <strong>
                                        {application.studentId?.name ||
                                            "Account unavailable"}
                                    </strong>

                                    <div className="small text-muted">
                                        {application.studentId?.email}
                                    </div>

                                </td>

                                <td>
                                    {application.jobId?.companyName ||
                                        "Drive unavailable"}
                                </td>

                                <td>
                                    {application.jobId?.jobRole || "—"}
                                </td>

                                <td>
                                    {new Date(
                                        application.createdAt
                                    ).toLocaleDateString("en-IN")}
                                </td>

                                <td>
                                    <ApplicationStatus
                                        status={application.status}
                                    />
                                </td>

                                <td>

                                    <select
                                        className="form-select form-select-sm"
                                        aria-label={`Update status for ${application.studentId?.name || "student"}`}
                                        value={application.status}
                                        disabled={updatingId !== null}
                                        onChange={e =>
                                            handleStatusUpdate(
                                                application._id,
                                                e.target.value
                                            )
                                        }
                                    >

                                        <option value="Applied">
                                            Applied
                                        </option>

                                        <option value="Shortlisted">
                                            Shortlisted
                                        </option>

                                        <option value="Selected">
                                            Selected
                                        </option>

                                        <option value="Rejected">
                                            Rejected
                                        </option>

                                    </select>

                                    {updatingId === application._id && (
                                        <small>Updating...</small>
                                    )}

                                </td>

                            </tr>

                        ))}

                    </tbody>

                </table>

            </div>

            {!error && filteredApplications.length === 0 && (

                <div className="alert alert-info">
                    No matching applications found.
                </div>

            )}

            <Link
                to="/admin/dashboard"
                className="btn btn-outline-secondary mt-3"
            >
                Back to Admin Dashboard
            </Link>

        </div>
    );
}

export default AdminApplications;
