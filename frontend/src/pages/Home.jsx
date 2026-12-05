
import { Link } from "react-router-dom";

function Home() {
    return (
        <>
            <section className="bg-primary text-white text-center py-5">
                <div className="container py-5">

                    <h1 className="display-4 fw-bold">
                        CampusConnect
                    </h1>

                    <h3 className="mt-3">
                        Your Gateway to Career Opportunities
                    </h3>

                    <p className="lead mt-3">
                        Discover placement drives, check eligibility
                        and track your job applications in one place.
                    </p>

                    <Link
                        to="/register"
                        className="btn btn-light btn-lg mt-3"
                    >
                        Get Started
                    </Link>

                </div>
            </section>

            <section className="container py-5">

                <h2 className="text-center mb-5">
                    Platform Features
                </h2>

                <div className="row g-4">

                    <div className="col-md-4">
                        <div className="card shadow-sm h-100 p-4">
                            <h4>Placement Drives</h4>
                            <p>
                                Explore upcoming recruitment
                                opportunities from companies.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm h-100 p-4">
                            <h4>Eligibility Check</h4>
                            <p>
                                Automatically check eligibility
                                based on academic performance.
                            </p>
                        </div>
                    </div>

                    <div className="col-md-4">
                        <div className="card shadow-sm h-100 p-4">
                            <h4>Application Tracking</h4>
                            <p>
                                Monitor your applications
                                and recruitment status.
                            </p>
                        </div>
                    </div>

                </div>
            </section>
        </>
    );
}

export default Home;
