import { Link } from "react-router-dom";

const Sidebar = () => {
    return (
        <div
            className="bg-light border-end vh-100 p-3"
            style={{ width: "220px" }}
        >
            <h5 className="mb-4">Invoice NLP</h5>

            <nav className="nav flex-column gap-2">
                <Link to="/" className="nav-link">
                    Upload Invoice
                </Link>

                <Link to="/history" className="nav-link">
                    Invoice History
                </Link>
            </nav>
        </div>
    );
};

export default Sidebar;
