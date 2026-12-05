
function EligibilityStatus({ eligibility }) {

    if (!eligibility) {
        return null;
    }

    const { eligible, reasons } = eligibility;

    return (
        <div className="mt-3">

            {eligible ? (

                <div className="alert alert-success mb-3">

                    <h6 className="fw-bold mb-2">
                        ✓ Eligible
                    </h6>

                    <small>
                        You satisfy all the eligibility criteria
                        for this placement drive.
                    </small>

                </div>

            ) : (

                <div className="alert alert-danger mb-3">

                    <h6 className="fw-bold mb-2">
                        ✗ Not Eligible
                    </h6>

                    <small>
                        You do not satisfy the following criteria:
                    </small>

                    <ul className="mb-0 mt-2">

                        {reasons.map((reason, index) => (

                            <li key={index} className="small">
                                {reason}
                            </li>

                        ))}

                    </ul>

                </div>

            )}

        </div>
    );
}

export default EligibilityStatus;
