
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import Loader from "../components/Loader";
function StudentProfile() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        branch: "",
        graduationYear: "",
        cgpa: "",
        tenthPercentage: "",
        twelfthPercentage: "",
        backlogs: "0",
        skills: ""
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // Fetch existing student profile
    useEffect(() => {

        const fetchProfile = async () => {
            try {
                const response = await API.get(
                    "/students/profile"
                );

                const student = response.data.student;

                if (student) {
                    setFormData({
                        branch: student.branch,
                        graduationYear: student.graduationYear,
                        cgpa: student.cgpa,
                        tenthPercentage: student.tenthPercentage,
                        twelfthPercentage: student.twelfthPercentage,
                        backlogs: student.backlogs,
                        skills: student.skills.join(", ")
                    });
                }

            } catch (err) {
                if (err.response?.status === 401) {
                    localStorage.removeItem("token");
                    localStorage.removeItem("user");
                    navigate("/login");
                } else if (err.response?.status === 403) {
                    navigate("/dashboard");
                } else {
                    setError("Unable to load profile");
                }
            } finally {
                setLoading(false);
            }
        };

        fetchProfile();

    }, [navigate]);

    // Handle form input
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    // Save student profile
    const handleSubmit = async (e) => {

        e.preventDefault();
        setError("");
        setSuccess("");
        setSaving(true);

        try {
            const profileData = {
                branch: formData.branch,
                graduationYear: Number(formData.graduationYear),
                cgpa: Number(formData.cgpa),
                tenthPercentage: Number(formData.tenthPercentage),
                twelfthPercentage: Number(formData.twelfthPercentage),
                backlogs: Number(formData.backlogs),
                skills: formData.skills
                    .split(",")
                    .map(skill => skill.trim())
                    .filter(Boolean)
            };

            const response = await API.put(
                "/students/profile",
                profileData
            );

            setSuccess(response.data.message);

        } catch (err) {
            if (err.response?.status === 401) {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                navigate("/login");
            } else {
                setError(
                    err.response?.data?.message ||
                    "Unable to save profile"
                );
            }
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
    return <Loader message="Loading student profile..." />;
}

    return (
        <div className="container py-5">

            <div className="row justify-content-center">
                <div className="col-lg-8">

                    <div className="card shadow-sm p-4">

                        <h2 className="mb-2">
                            Academic Profile
                        </h2>

                        <p className="text-muted mb-4">
                            Complete your academic details
                            for placement eligibility.
                        </p>

                        {error && (
                            <div className="alert alert-danger">
                                {error}
                            </div>
                        )}

                        {success && (
                            <div className="alert alert-success">
                                {success}
                            </div>
                        )}

                        <form onSubmit={handleSubmit}>

                            <div className="row g-3">

                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="branch">
                                        Engineering Branch
                                    </label>

                                    <select
                                        id="branch"
                                        name="branch"
                                        className="form-select"
                                        value={formData.branch}
                                        onChange={handleChange}
                                        required
                                    >
                                        <option value="">
                                            Select Branch
                                        </option>
                                        <option value="IT">
                                            Information Technology
                                        </option>
                                        <option value="Computer">
                                            Computer Engineering
                                        </option>
                                        <option value="ENTC">
                                            Electronics and Telecommunication
                                        </option>
                                        <option value="Mechanical">
                                            Mechanical Engineering
                                        </option>
                                        <option value="Civil">
                                            Civil Engineering
                                        </option>
                                        <option value="Other">
                                            Other
                                        </option>
                                    </select>
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="graduationYear">
                                        Graduation Year
                                    </label>

                                    <input
                                        id="graduationYear"
                                        type="number"
                                        name="graduationYear"
                                        className="form-control"
                                        value={formData.graduationYear}
                                        onChange={handleChange}
                                        min="2000"
                                        max="2100"
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="cgpa">
                                        CGPA
                                    </label>

                                    <input
                                        id="cgpa"
                                        type="number"
                                        name="cgpa"
                                        className="form-control"
                                        value={formData.cgpa}
                                        onChange={handleChange}
                                        min="0"
                                        max="10"
                                        step="0.01"
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="backlogs">
                                        Active Backlogs
                                    </label>

                                    <input
                                        id="backlogs"
                                        type="number"
                                        name="backlogs"
                                        className="form-control"
                                        value={formData.backlogs}
                                        onChange={handleChange}
                                        min="0"
                                        step="1"
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="tenthPercentage">
                                        10th Percentage
                                    </label>

                                    <input
                                        id="tenthPercentage"
                                        type="number"
                                        name="tenthPercentage"
                                        className="form-control"
                                        value={formData.tenthPercentage}
                                        onChange={handleChange}
                                        min="0"
                                        max="100"
                                        step="0.01"
                                        required
                                    />
                                </div>

                                <div className="col-md-6">
                                    <label className="form-label" htmlFor="twelfthPercentage">
                                        12th Percentage
                                    </label>

                                    <input
                                        id="twelfthPercentage"
                                        type="number"
                                        name="twelfthPercentage"
                                        className="form-control"
                                        value={formData.twelfthPercentage}
                                        onChange={handleChange}
                                        min="0"
                                        max="100"
                                        step="0.01"
                                        required
                                    />
                                </div>

                                <div className="col-12">
                                    <label className="form-label" htmlFor="skills">
                                        Technical Skills
                                    </label>

                                    <textarea
                                        id="skills"
                                        name="skills"
                                        className="form-control"
                                        rows="3"
                                        value={formData.skills}
                                        onChange={handleChange}
                                        placeholder="Java, JavaScript, React, MongoDB"
                                    />

                                    <small className="text-muted">
                                        Separate skills using commas.
                                    </small>
                                </div>

                            </div>

                            <button
                                type="submit"
                                className="btn btn-primary w-100 mt-4"
                                disabled={saving}
                            >
                                {saving
                                    ? "Saving..."
                                    : "Save Profile"}
                            </button>

                            <Link
                                to="/dashboard"
                                className="btn btn-outline-secondary w-100 mt-2"
                            >
                                Back to Dashboard
                            </Link>

                        </form>

                    </div>

                </div>
            </div>

        </div>
    );
}

export default StudentProfile;
