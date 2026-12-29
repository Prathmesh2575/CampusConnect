import { useState } from "react";
import ReactMarkdown from "react-markdown";
import API from "../services/api";

function AIInterviewPrep({ job }) {

    const [preparation, setPreparation] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [show, setShow] = useState(false);

    const generatePreparation = async () => {

        if (loading) return;

        setShow(true);
        setLoading(true);
        setError("");

        try {

            const response = await API.post(
                `/ai/interview-prep/${job._id}`,
                null,
                {
                    timeout: 90000
                }
            );

            if (
                !response.data.success ||
                typeof response.data.preparation !== "string" ||
                !response.data.preparation.trim()
            ) {
                throw new Error("Invalid AI response");
            }

            setPreparation(response.data.preparation);

        } catch (err) {

            setError(
                err.response?.data?.message ||
                (err.code === "ECONNABORTED"
                    ? "AI is taking too long. Please try again."
                    : "Unable to generate interview preparation.")
            );

        } finally {

            setLoading(false);

        }
    };

    const handleOpen = () => {

        if (preparation) {
            setShow(true);
        } else {
            generatePreparation();
        }
    };

    return (

        <div className="mt-3">

            <button
                type="button"
                className="btn btn-outline-primary w-100 fw-semibold"
                onClick={handleOpen}
                disabled={loading}
            >

                {loading
                    ? "Generating AI Guide..."
                    : preparation
                        ? "✨ View AI Preparation"
                        : "✨ Prepare with AI"}

            </button>

            {show && (

                <div
                    className="modal d-block"
                    style={{
                        backgroundColor: "rgba(0, 0, 0, 0.6)"
                    }}
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby={`ai-title-${job._id}`}
                >

                    <div className="modal-dialog modal-xl modal-dialog-centered modal-dialog-scrollable">

                        <div className="modal-content shadow">

                            <div className="modal-header bg-primary text-white">

                                <div>

                                    <h5
                                        className="modal-title fw-bold"
                                        id={`ai-title-${job._id}`}
                                    >
                                        ✨ AI Interview Preparation
                                    </h5>

                                    <small>
                                        {job.companyName} — {job.jobRole}
                                    </small>

                                </div>

                                <button
                                    type="button"
                                    className="btn-close btn-close-white"
                                    aria-label="Close"
                                    onClick={() => setShow(false)}
                                />

                            </div>

                            <div className="modal-body p-4">

                                {loading && (

                                    <div
                                        className="text-center py-5"
                                        role="status"
                                    >

                                        <div
                                            className="spinner-border text-primary mb-3"
                                            aria-hidden="true"
                                        />

                                        <h5>
                                            Generating your interview guide
                                        </h5>

                                        <p className="text-muted">
                                            AI is analyzing the job role
                                            and required skills.
                                            Please wait...
                                        </p>

                                    </div>

                                )}

                                {error && (

                                    <div className="alert alert-danger">

                                        <p>{error}</p>

                                        <button
                                            type="button"
                                            className="btn btn-danger"
                                            onClick={generatePreparation}
                                            disabled={loading}
                                        >
                                            Try Again
                                        </button>

                                    </div>

                                )}

                                {!loading && !error && preparation && (

                                    <div
                                        className="lh-lg"
                                        style={{
                                            overflowWrap: "anywhere"
                                        }}
                                    >

                                        <ReactMarkdown
                                            skipHtml
                                            disallowedElements={[
                                                "img",
                                                "a"
                                            ]}
                                            unwrapDisallowed
                                        >
                                            {preparation}
                                        </ReactMarkdown>

                                    </div>

                                )}

                            </div>

                            <div className="modal-footer">

                                <small className="text-muted me-auto">

                                    Powered by Gemini AI.
                                    Generated content is for practice
                                    and may contain inaccuracies.

                                </small>

                                <button
                                    type="button"
                                    className="btn btn-secondary"
                                    onClick={() => setShow(false)}
                                >
                                    Close
                                </button>

                            </div>

                        </div>

                    </div>

                </div>

            )}

        </div>

    );
}

export default AIInterviewPrep;