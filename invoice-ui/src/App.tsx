import { BrowserRouter, Routes, Route } from "react-router-dom";
import UploadInvoice from "./components/unploadInvoice.tsx";
import InvoiceHistory from "./components/InvoiceHistory";
import Sidebar from "./components/Sidebar";

export default function App() {
    return (
        <BrowserRouter>
            <div className="d-flex">
                <Sidebar />

                <div className="flex-grow-1">
                    <Routes>
                        <Route path="/" element={<UploadInvoice />} />
                        <Route path="/history" element={<InvoiceHistory />} />
                    </Routes>
                </div>
            </div>
        </BrowserRouter>
    );
}
