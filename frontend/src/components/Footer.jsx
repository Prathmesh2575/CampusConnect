function Footer() {

    return (
        <footer className="text-center py-4">

            <div className="container">

                <h5 className="fw-bold">
                    CampusConnect
                </h5>

                <p className="small mb-2">
                    Connecting Students with Career Opportunities
                </p>

                <p className="small mb-0">
                    © {new Date().getFullYear()} CampusConnect.
                    Academic Project.
                </p>

            </div>

        </footer>
    );
}

export default Footer;