
import { Component } from "react";

class ErrorBoundary extends Component {

    constructor(props) {

        super(props);

        this.state = {
            hasError: false
        };
    }

    static getDerivedStateFromError() {

        return {
            hasError: true
        };
    }

    componentDidCatch(error, errorInfo) {

        if (import.meta.env.DEV) {
            console.error(error, errorInfo);
        }
    }

    render() {

        if (this.state.hasError) {

            return (
                <div className="container text-center py-5">

                    <h2>Something went wrong</h2>

                    <p className="text-muted">
                        Please reload the page and try again.
                    </p>

                    <button
                        className="btn btn-primary"
                        onClick={() => window.location.reload()}
                    >
                        Reload Page
                    </button>

                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
