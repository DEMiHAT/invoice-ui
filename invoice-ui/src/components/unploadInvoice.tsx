import { useState } from "react";
import axios from "axios";

interface OCRResult {
    file_id: string;
    ocr_text: string;
    entities: { type: string; text: string; confidence: number }[];
}

const UploadInvoice = () => {
    const [file, setFile] = useState<File | null>(null);
    const [loading, setLoading] = useState(false);
    const [result, setResult] = useState<OCRResult | null>(null);
    const [viewMode, setViewMode] = useState<"json" | "table">("table");

    // -----------------------------
    // File selection
    // -----------------------------
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setFile(e.target.files?.[0] || null);
    };

    // -----------------------------
    // Upload to backend
    // -----------------------------
    const handleUpload = async () => {
        if (!file) {
            alert("Please upload a PDF or image file first.");
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        setLoading(true);
        setResult(null);

        try {
            const res = await axios.post(
                "http://127.0.0.1:8000/api/invoice/extract",
                formData,
                { headers: { "Content-Type": "multipart/form-data" } }
            );

            setResult(res.data);
        } catch (err) {
            console.error(err);
            alert("Error processing the invoice.");
        } finally {
            setLoading(false);
        }
    };

    // -----------------------------
    // Download JSON
    // -----------------------------
    const downloadJSON = () => {
        if (!result) return;

        const blob = new Blob([JSON.stringify(result, null, 2)], {
            type: "application/json",
        });

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.href = url;
        a.download = `${result.file_id}.json`;
        a.click();
        URL.revokeObjectURL(url);
    };

    // -----------------------------
    // Download CSV
    // -----------------------------
    const downloadCSV = () => {
        if (!result) return;

        const rows = [["type", "text", "confidence"]];

        result.entities.forEach((e) => {
            rows.push([e.type, `"${e.text.replace(/"/g, '""')}"`, String(e.confidence)]);
        });

        const csvContent = rows.map((r) => r.join(",")).join("\n");

        const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });

        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");

        a.href = url;
        a.download = `${result.file_id}.csv`;
        a.click();
        URL.revokeObjectURL(url);
    };

    return (
        <div className="container py-4">
            <h2 className="mb-4">Upload Invoice</h2>

            {/* Upload Box */}
            <div className="card p-4 shadow-sm">
                <input
                    type="file"
                    className="form-control mb-3"
                    accept="application/pdf,image/*"
                    onChange={handleFileChange}
                />

                <button
                    className="btn btn-primary"
                    onClick={handleUpload}
                    disabled={loading}
                >
                    {loading ? "Processing..." : "Upload & Extract"}
                </button>
            </div>

            {/* Loading Spinner */}
            {loading && (
                <div className="text-center mt-4">
                    <div className="spinner-border text-primary"></div>
                    <p className="mt-2">Extracting invoice data...</p>
                </div>
            )}

            {/* Results Section */}
            {result && (
                <div className="mt-5">
                    <h4>OCR Extraction Result</h4>

                    {/* View toggle */}
                    <div className="d-flex gap-2 mt-2">
                        <button
                            className={`btn btn-sm ${
                                viewMode === "table" ? "btn-dark" : "btn-outline-dark"
                            }`}
                            onClick={() => setViewMode("table")}
                        >
                            Table View
                        </button>

                        <button
                            className={`btn btn-sm ${
                                viewMode === "json" ? "btn-dark" : "btn-outline-dark"
                            }`}
                            onClick={() => setViewMode("json")}
                        >
                            JSON View
                        </button>
                    </div>

                    {/* Download Buttons */}
                    <div className="mt-3 d-flex gap-2">
                        <button className="btn btn-secondary btn-sm" onClick={downloadJSON}>
                            Download JSON
                        </button>
                        <button className="btn btn-secondary btn-sm" onClick={downloadCSV}>
                            Download CSV
                        </button>
                    </div>

                    {/* TABLE VIEW */}
                    {viewMode === "table" && (
                        <div className="table-responsive mt-4">
                            <table className="table table-bordered table-striped">
                                <thead className="table-dark">
                                <tr>
                                    <th>Type</th>
                                    <th>Extracted Text</th>
                                    <th>Confidence</th>
                                </tr>
                                </thead>
                                <tbody>
                                {result.entities.map((e, i) => (
                                    <tr key={i}>
                                        <td>{e.type}</td>
                                        <td>{e.text}</td>
                                        <td>{(e.confidence * 100).toFixed(1)}%</td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    )}

                    {/* JSON VIEW */}
                    {viewMode === "json" && (
                        <pre className="bg-light p-3 mt-4 border rounded">
              {JSON.stringify(result, null, 2)}
            </pre>
                    )}
                </div>
            )}
        </div>
    );
};

export default UploadInvoice;
