import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Loader from "../components/Loader";
import API from "../services/api";
import JobCard from "../components/JobCard";
import EligibilityStatus from "../components/EligibilityStatus";
import AIInterviewPrep from "../components/AIInterviewPrep";

function PlacementDrives() {

    const [jobs, setJobs] = useState([]);

    const [stats, setStats] = useState({
        totalJobs: 0,
        eligibleJobs: 0,
        notEligibleJobs: 0
    });

    const [profileCompleted, setProfileCompleted] = useState(false);

    const [search, setSearch] = useState("");
    const [filter, setFilter] = useState("all");

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // Application state variables

    const [appliedJobIds, setAppliedJobIds] = useState([]);
    const [applyingJobId, setApplyingJobId] = useState(null);
    const [applicationsLoading, setApplicationsLoading] = useState(true);

    const [applicationMessage, setApplicationMessage] = useState("");
    const [applicationError, setApplicationError] = useState("");

    // ========================================
    // 1. FETCH JOBS WITH ELIGIBILITY
    // ========================================

    useEffect(() => {

        const fetchJobs = async () => {

            try {

                const response = await API.get(
                    "/eligibility/jobs"
                );

                const data = response.data;

                setJobs(data.jobs);

                setProfileCompleted(
                    data.profileCompleted
                );

                setStats({
                    totalJobs: data.totalJobs,
                    eligibleJobs: data.eligibleJobs,
                    notEligibleJobs: data.notEligibleJobs
                });

            } catch (err) {

                setError(
                    err.response?.data?.message ||
                    "Unable to fetch placement opportunities"
                );

            } finally {

                setLoading(false);

            }
        };

        fetchJobs();

    }, []);

    // ========================================
    // 2. FETCH EXISTING APPLICATIONS
    // ========================================

    useEffect(() => {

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

                const ids = applications
                    .map(application =>
                        application.jobId?._id ||
                        application.jobId
                    )
                    .filter(Boolean)
                    .map(String);

                setAppliedJobIds(ids);

            } catch (err) {

                setApplicationError(
                    err.response?.data?.message ||
                    "Unable to load existing applications"
                );

            } finally {

                setApplicationsLoading(false);

            }
        };

        fetchApplications();

    }, []);

    // ========================================
    // 3. APPLY FOR PLACEMENT DRIVE
    // ========================================

    const handleApply = async (jobId) => {

        if (
            applicationsLoading ||
            applyingJobId !== null ||
            appliedJobIds.includes(String(jobId))
        ) {
            return;
        }

        setApplyingJobId(jobId);

        setApplicationMessage("");
        setApplicationError("");

        try {

            const response = await API.post(
                "/applications/apply",
                {
                    jobId: jobId
                }
            );

            setApplicationMessage(
                response.data.message ||
                "Application submitted successfully"
            );

            // Update applied jobs immediately

            setAppliedJobIds(previousIds => [
                ...new Set([...previousIds, String(jobId)])
            ]);

        } catch (err) {

            // Handle duplicate applications

            if (err.response?.status === 409) {

                setAppliedJobIds(previousIds => [
                    ...new Set([...previousIds, String(jobId)])
                ]);

            }

            setApplicationError(
                err.response?.data?.message ||
                "Unable to submit application"
            );

        } finally {

            setApplyingJobId(null);

        }
    };

    // ========================================
    // 4. SEARCH AND ELIGIBILITY FILTER
    // ========================================

    const filteredJobs = jobs.filter(job => {

        const matchesSearch =
            `${job.companyName} ${job.jobRole}`
                .toLowerCase()
                .includes(search.trim().toLowerCase());

        const matchesEligibility =
            filter === "all" ||
            (
                filter === "eligible" &&
                job.eligibility.eligible
            ) ||
            (
                filter === "notEligible" &&
                !job.eligibility.eligible
            );

        return matchesSearch && matchesEligibility;

    });

    // ========================================
    // 5. LOADING STATE
    // ========================================

    if (loading) {

        return (
            <Loader message="Checking placement eligibility..." />
        );

    }

    // ========================================
    // 6. ERROR STATE
    // ========================================

    if (error) {

        return (

            <div className="container py-5">

                <div className="alert alert-danger">

                    {error}

                </div>

            </div>

        );
    }

    // ========================================
    // 7. PAGE UI
    // ========================================

    return (

        <div className="container py-5">

            <h2 className="fw-bold">
                Available Placement Drives
            </h2>

            <p className="text-muted">
                Explore opportunities based on your
                academic profile.
            </p>

            {/* Application success message */}

            {applicationMessage && (

                <div className="alert alert-success">

                    {applicationMessage}

                    <button
                        type="button"
                        className="btn-close float-end"
                        aria-label="Close"
                        onClick={() => setApplicationMessage("")}
                    />

                </div>

            )}

            {/* Application error message */}

            {applicationError && (

                <div className="alert alert-danger">

                    {applicationError}

                    <button
                        type="button"
                        className="btn-close float-end"
                        aria-label="Close"
                        onClick={() => setApplicationError("")}
                    />

                </div>

            )}

            {/* Incomplete profile warning */}

            {!profileCompleted && (

                <div className="alert alert-warning">

                    <h5>
                        Complete Your Academic Profile
                    </h5>

                    <p>
                        Complete your academic profile to check
                        your placement eligibility.
                    </p>

                    <Link
                        to="/profile"
                        className="btn btn-warning"
                    >
                        Complete Profile
                    </Link>

                </div>

            )}

            {/* Eligibility statistics */}

            <div className="row g-3 my-4">

                <div className="col-md-4">

                    <div className="card shadow-sm p-3 h-100">

                        <h6 className="text-muted">
                            Available Drives
                        </h6>

                        <h2 className="text-primary fw-bold">
                            {stats.totalJobs}
                        </h2>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow-sm p-3 h-100">

                        <h6 className="text-muted">
                            Eligible Drives
                        </h6>

                        <h2 className="text-success fw-bold">
                            {stats.eligibleJobs}
                        </h2>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card shadow-sm p-3 h-100">

                        <h6 className="text-muted">
                            Not Eligible
                        </h6>

                        <h2 className="text-danger fw-bold">
                            {stats.notEligibleJobs}
                        </h2>

                    </div>

                </div>

            </div>

            {/* Search and filter */}

            <div className="row g-3 mb-4">

                <div className="col-md-8">

                    <input
                        type="text"
                        className="form-control"
                        placeholder="Search company or job role"
                        aria-label="Search placement drives"
                        value={search}
                        onChange={e => setSearch(e.target.value)}
                    />

                </div>

                <div className="col-md-4">

                    <select
                        className="form-select"
                        aria-label="Filter by eligibility"
                        value={filter}
                        onChange={e => setFilter(e.target.value)}
                    >

                        <option value="all">
                            All Drives
                        </option>

                        <option value="eligible">
                            Eligible Only
                        </option>

                        <option value="notEligible">
                            Not Eligible Only
                        </option>

                    </select>

                </div>

            </div>

            <p className="text-muted">

                Showing {filteredJobs.length} of{" "}
                {jobs.length} placement drives

            </p>

            {/* Placement drive cards */}

            <div className="row g-4">

                {filteredJobs.map(job => {

                    const alreadyApplied =
                        appliedJobIds.includes(String(job._id));

                    const isApplying =
                        applyingJobId === job._id;

                    return (

                        <div
                            className="col-md-6 col-lg-4"
                            key={job._id}
                        >

                            <JobCard job={job}>

                                <EligibilityStatus
                                    eligibility={job.eligibility}
                                />

                                {alreadyApplied ? (

                                    <button
                                        className="btn btn-outline-success w-100"
                                        disabled
                                    >
                                        Already Applied
                                    </button>

                                ) : job.eligibility.eligible &&
                                    profileCompleted ? (

                                    <button
                                        className="btn btn-success w-100"
                                        disabled={
                                            applicationsLoading ||
                                            applyingJobId !== null
                                        }
                                        onClick={() => handleApply(job._id)}
                                    >

                                        {isApplying
                                            ? "Applying..."
                                            : applicationsLoading
                                                ? "Checking..."
                                                : "Apply Now"}

                                    </button>

                                ) : (

                                    <button
                                        className="btn btn-secondary w-100"
                                        disabled
                                    >
                                        Cannot Apply
                                    </button>

                                )}

                                {/* AI Interview Preparation */}

                                <AIInterviewPrep job={job} />

                            </JobCard>

                        </div>

                    );

                })}

            </div>

            {/* No matching jobs */}

            {filteredJobs.length === 0 && (

                <div className="alert alert-info">

                    No matching placement drives found.

                </div>

            )}

            {/* Back button */}

            <Link
                to="/dashboard"
                className="btn btn-outline-secondary mt-4"
            >
                Back to Dashboard
            </Link>

        </div>

    );
}

export default PlacementDrives;