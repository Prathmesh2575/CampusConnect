
function ApplicationStatus({ status }) {

    const statusColors = {
        Applied: "primary",
        Shortlisted: "warning",
        Rejected: "danger",
        Selected: "success"
    };

    return (
        <span
            className={`badge text-bg-${statusColors[status] || "secondary"} px-3 py-2`}
        >
            {status}
        </span>
    );
}

export default ApplicationStatus;
