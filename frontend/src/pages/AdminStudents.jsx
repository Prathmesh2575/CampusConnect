
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

function AdminStudents() {

    const [students, setStudents] = useState([]);
    const [search, setSearch] = useState("");
    const [branch, setBranch] = useState("");
    const [selectedStudent, setSelectedStudent] = useState(null);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchStudents = async () => {
            try {
                const response = await API.get(
                    "/admin/students"
                );

                setStudents(response.data.students);

            } catch  {
                setError("Unable to fetch students");
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();

    }, []);

    // Search and filter students
    const filteredStudents = students.filter(student => {

        const searchText = search.trim().toLowerCase();

        const matchesSearch =
            student.name.toLowerCase().includes(searchText) ||
            student.email.toLowerCase().includes(searchText);

        const matchesBranch =
            branch === "" ||
            student.profile?.branch === branch;

        return matchesSearch && matchesBranch;
    });

    if (loading) {
        return (
            <div className="container py-5 text-center">
                Loading students...
            </div>
        );
    }

    if (error) {
        return (
            <div className="container py-5">
                <div className="alert alert-danger">
                    {error}
                </div>
            </div>
        );
    }

    return (
        <div className="container py-5">

            <div className="d-flex justify-content-between
                            align-items-center flex-wrap gap-2 mb-4">

                <h2 className="fw-bold">
                    Student Management
                </h2>

                <Link
                    to="/admin/dashboard"
                    className="btn btn-outline-secondary"
                >
                    Back to Dashboard
                </Link>

            </div>

            {/* Search and filter */}
            <div className="card shadow-sm p-3 mb-4">

                <div className="row g-3">

                    <div className="col-md-8">
                        <input
                            type="text"
                            className="form-control"
                            placeholder="Search by name or email"
                            aria-label="Search students"
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                        />
                    </div>

                    <div className="col-md-4">
                        <select
                            className="form-select"
                            aria-label="Filter by branch"
                            value={branch}
                            onChange={e => setBranch(e.target.value)}
                        >
                            <option value="">All Branches</option>
                            <option value="IT">IT</option>
                            <option value="Computer">Computer</option>
                            <option value="ENTC">ENTC</option>
                            <option value="Mechanical">Mechanical</option>
                            <option value="Civil">Civil</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                </div>

            </div>

            {/* Student table */}
            <div className="card shadow-sm p-3">

                <p className="text-muted">
                    Showing {filteredStudents.length} of{" "}
                    {students.length} students
                </p>

                <div className="table-responsive">

                    <table className="table table-hover align-middle">

                        <thead className="table-dark">
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Branch</th>
                                <th>CGPA</th>
                                <th>Backlogs</th>
                                <th>Profile</th>
                                <th>Action</th>
                            </tr>
                        </thead>

                        <tbody>

                            {filteredStudents.map(student => (
                                <tr key={student._id}>

                                    <td>{student.name}</td>

                                    <td>{student.email}</td>

                                    <td>
                                        {student.profile?.branch ?? "-"}
                                    </td>

                                    <td>
                                        {student.profile?.cgpa ?? "-"}
                                    </td>

                                    <td>
                                        {student.profile?.backlogs ?? "-"}
                                    </td>

                                    <td>
                                        <span className={
                                            student.profile
                                                ? "badge bg-success"
                                                : "badge bg-warning text-dark"
                                        }>
                                            {student.profile
                                                ? "Complete"
                                                : "Pending"}
                                        </span>
                                    </td>

                                    <td>
                                        <button
                                            className="btn btn-sm btn-outline-primary"
                                            onClick={() =>
                                                setSelectedStudent(student)
                                            }
                                        >
                                            View
                                        </button>
                                    </td>

                                </tr>
                            ))}

                            {filteredStudents.length === 0 && (
                                <tr>
                                    <td colSpan="7" className="text-center">
                                        No students found
                                    </td>
                                </tr>
                            )}

                        </tbody>

                    </table>

                </div>

            </div>

            {/* Selected student details */}
            {selectedStudent && (

                <div className="card shadow-sm p-4 mt-4">

                    <div className="d-flex justify-content-between mb-3">

                        <h4>Student Details</h4>

                        <button
                            className="btn btn-sm btn-outline-danger"
                            onClick={() => setSelectedStudent(null)}
                        >
                            Close
                        </button>

                    </div>

                    <p>
                        <strong>Name:</strong>{" "}
                        {selectedStudent.name}
                    </p>

                    <p>
                        <strong>Email:</strong>{" "}
                        {selectedStudent.email}
                    </p>

                    {selectedStudent.profile ? (
                        <>
                            <p>
                                <strong>Branch:</strong>{" "}
                                {selectedStudent.profile.branch}
                            </p>

                            <p>
                                <strong>Graduation Year:</strong>{" "}
                                {selectedStudent.profile.graduationYear}
                            </p>

                            <p>
                                <strong>CGPA:</strong>{" "}
                                {selectedStudent.profile.cgpa}
                            </p>

                            <p>
                                <strong>10th Percentage:</strong>{" "}
                                {selectedStudent.profile.tenthPercentage}%
                            </p>

                            <p>
                                <strong>12th Percentage:</strong>{" "}
                                {selectedStudent.profile.twelfthPercentage}%
                            </p>

                            <p>
                                <strong>Active Backlogs:</strong>{" "}
                                {selectedStudent.profile.backlogs}
                            </p>

                            <p>
                                <strong>Skills:</strong>{" "}
                                {selectedStudent.profile.skills.join(", ")
                                    || "Not added"}
                            </p>
                        </>
                    ) : (
                        <div className="alert alert-warning">
                            Student has not completed the academic profile.
                        </div>
                    )}

                </div>

            )}

        </div>
    );
}

export default AdminStudents;
