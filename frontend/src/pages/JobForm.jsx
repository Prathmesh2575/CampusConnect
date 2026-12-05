
import { useEffect, useState } from "react";
import {
    Link,
    useNavigate,
    useParams
} from "react-router-dom";

import API from "../services/api";

const branches = [
    "IT",
    "Computer",
    "ENTC",
    "Mechanical",
    "Civil",
    "Other"
];

// Convert stored date to local datetime input
const toLocalDateTime = (value) => {
    const date = new Date(value);

    const localDate = new Date(
        date.getTime() -
        date.getTimezoneOffset() * 60000
    );

    return localDate.toISOString().slice(0, 16);
};

function JobForm() {

    const navigate = useNavigate();
    const { id } = useParams();

    const isEdit = Boolean(id);

    const [formData, setFormData] = useState({
        companyName: "",
        jobRole: "",
        description: "",
        package: "",
        location: "",
        deadline: "",
        minCGPA: "",
        minTenthPercentage: "60",
        minTwelfthPercentage: "60",
        maxBacklogs: "0",
        allowedBranches: [],
        graduationYear: "",
        requiredSkills: "",
        status: "Open"
    });

    const [loading, setLoading] = useState(isEdit);
    const [loadFailed, setLoadFailed] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Fetch existing job when editing
    useEffect(() => {

        if (!id) return;

        const fetchJob = async () => {
            try {
                const response = await API.get(`/jobs/${id}`);
                const job = response.data.job;

                setFormData({
                    companyName: job.companyName,
                    jobRole: job.jobRole,
                    description: job.description,
                    package: job.package,
                    location: job.location,
                    deadline: toLocalDateTime(job.deadline),
                    minCGPA: job.minCGPA,
                    minTenthPercentage: job.minTenthPercentage,
                    minTwelfthPercentage: job.minTwelfthPercentage,
                    maxBacklogs: job.maxBacklogs,
                    allowedBranches: job.allowedBranches,
                    graduationYear: job.graduationYear,
                    requiredSkills: job.requiredSkills.join(", "),
                    status: job.status
                });

            } catch {
                setError("Unable to load placement drive");
                setLoadFailed(true);
            } finally {
                setLoading(false);
            }
        };

        fetchJob();

    }, [id]);

    // Handle normal input fields
    const handleChange = (e) => {
        setFormData(previous => ({
            ...previous,
            [e.target.name]: e.target.value
        }));
    };

    // Handle branch checkboxes
    const handleBranchChange = (branch) => {
        setFormData(previous => ({
            ...previous,

            allowedBranches:
                previous.allowedBranches.includes(branch)
                    ? previous.allowedBranches.filter(
                        item => item !== branch
                    )
                    : [...previous.allowedBranches, branch]
        }));
    };

    // Create or update placement drive
    const handleSubmit = async (e) => {

        e.preventDefault();
        setError("");

        if (formData.allowedBranches.length === 0) {
            setError("Select at least one eligible branch");
            return;
        }

        setSaving(true);

        try {
            const jobData = {
                ...formData,
                package: Number(formData.package),
                minCGPA: Number(formData.minCGPA),

                minTenthPercentage:
                    Number(formData.minTenthPercentage),

                minTwelfthPercentage:
                    Number(formData.minTwelfthPercentage),

                maxBacklogs: Number(formData.maxBacklogs),

                graduationYear:
                    Number(formData.graduationYear),

                deadline:
                    new Date(formData.deadline).toISOString(),

                requiredSkills: formData.requiredSkills
                    .split(",")
                    .map(skill => skill.trim())
                    .filter(Boolean)
            };

            if (isEdit) {
                await API.put(`/jobs/${id}`, jobData);
            } else {
                await API.post("/jobs", jobData);
            }

            navigate("/admin/jobs");

        } catch (err) {
            setError(
                err.response?.data?.message ||
                "Unable to save placement drive"
            );
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="container py-5 text-center">
                Loading placement drive...
            </div>
        );
    }

    if (loadFailed) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">{error}</div>
                <Link to="/admin/jobs">Back to Placement Drives</Link>
            </div>
        );
    }

    // Reusable input field configuration
    const fields = [
        {
            name: "companyName",
            label: "Company Name",
            type: "text"
        },
        {
            name: "jobRole",
            label: "Job Role",
            type: "text"
        },
        {
            name: "package",
            label: "Package (LPA)",
            type: "number",
            min: 0,
            step: "0.01"
        },
        {
            name: "location",
            label: "Job Location",
            type: "text"
        },
        {
            name: "deadline",
            label: "Application Deadline (Local Time)",
            type: "datetime-local"
        },
        {
            name: "graduationYear",
            label: "Graduation Year",
            type: "number",
            min: 2000,
            max: 2100
        },
        {
            name: "minCGPA",
            label: "Minimum CGPA",
            type: "number",
            min: 0,
            max: 10,
            step: "0.01"
        },
        {
            name: "maxBacklogs",
            label: "Maximum Backlogs",
            type: "number",
            min: 0
        },
        {
            name: "minTenthPercentage",
            label: "Minimum 10th Percentage",
            type: "number",
            min: 0,
            max: 100,
            step: "0.01"
        },
        {
            name: "minTwelfthPercentage",
            label: "Minimum 12th Percentage",
            type: "number",
            min: 0,
            max: 100,
            step: "0.01"
        }
    ];

    return (
        <div className="container py-5">

            <div className="card shadow-sm p-4 mx-auto"
                 style={{ maxWidth: "900px" }}>

                <h2 className="fw-bold mb-4">
                    {isEdit
                        ? "Edit Placement Drive"
                        : "Create Placement Drive"}
                </h2>

                {error && (
                    <div className="alert alert-danger">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit}>

                    <div className="row g-3">

                        {fields.map(field => (
                            <div
                                className="col-md-6"
                                key={field.name}
                            >
                                <label
                                    className="form-label"
                                    htmlFor={field.name}
                                >
                                    {field.label}
                                </label>

                                <input
                                    id={field.name}
                                    name={field.name}
                                    type={field.type}
                                    min={field.min}
                                    max={field.max}
                                    step={field.step}
                                    className="form-control"
                                    value={formData[field.name]}
                                    onChange={handleChange}
                                    required
                                />
                            </div>
                        ))}

                        <div className="col-12">

                            <label className="form-label fw-bold">
                                Eligible Branches
                            </label>

                            <div className="d-flex flex-wrap gap-3">

                                {branches.map(branch => (
                                    <div
                                        className="form-check"
                                        key={branch}
                                    >
                                        <input
                                            type="checkbox"
                                            className="form-check-input"
                                            id={`branch-${branch}`}
                                            checked={
                                                formData.allowedBranches
                                                    .includes(branch)
                                            }
                                            onChange={() =>
                                                handleBranchChange(branch)
                                            }
                                        />

                                        <label
                                            className="form-check-label"
                                            htmlFor={`branch-${branch}`}
                                        >
                                            {branch}
                                        </label>
                                    </div>
                                ))}

                            </div>

                        </div>

                        <div className="col-12">

                            <label
                                className="form-label"
                                htmlFor="requiredSkills"
                            >
                                Required Skills
                            </label>

                            <input
                                id="requiredSkills"
                                name="requiredSkills"
                                className="form-control"
                                value={formData.requiredSkills}
                                onChange={handleChange}
                                placeholder="Java, SQL, JavaScript"
                            />

                            <small className="text-muted">
                                Separate skills using commas.
                            </small>

                        </div>

                        <div className="col-12">

                            <label
                                className="form-label"
                                htmlFor="description"
                            >
                                Job Description
                            </label>

                            <textarea
                                id="description"
                                name="description"
                                rows="4"
                                className="form-control"
                                value={formData.description}
                                onChange={handleChange}
                                required
                            />

                        </div>

                        <div className="col-md-6">

                            <label
                                className="form-label"
                                htmlFor="status"
                            >
                                Drive Status
                            </label>

                            <select
                                id="status"
                                name="status"
                                className="form-select"
                                value={formData.status}
                                onChange={handleChange}
                            >
                                <option value="Open">Open</option>
                                <option value="Closed">Closed</option>
                            </select>

                        </div>

                    </div>

                    <button
                        type="submit"
                        className="btn btn-primary w-100 mt-4"
                        disabled={saving}
                    >
                        {saving
                            ? "Saving..."
                            : isEdit
                                ? "Update Drive"
                                : "Create Drive"}
                    </button>

                    <Link
                        to="/admin/jobs"
                        className="btn btn-outline-secondary w-100 mt-2"
                    >
                        Cancel
                    </Link>

                </form>

            </div>

        </div>
    );
}

export default JobForm;
