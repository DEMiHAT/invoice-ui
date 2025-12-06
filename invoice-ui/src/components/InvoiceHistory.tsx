import { useEffect, useState } from "react";

interface HistoryItem {
    id: string;
    filename: string;
    date: string;
}

const InvoiceHistory = () => {
    const [history, setHistory] = useState<HistoryItem[]>([]);

    useEffect(() => {
        const saved = localStorage.getItem("invoice_history");
        if (saved) setHistory(JSON.parse(saved));
    }, []);

    return (
        <div className="card p-4">
            <h3>Invoice History</h3>

            {history.length === 0 ? (
                <p className="text-muted mt-2">No invoices uploaded yet.</p>
            ) : (
                <table className="table mt-3">
                    <thead className="table-dark">
                    <tr>
                        <th>File</th>
                        <th>Date</th>
                    </tr>
                    </thead>

                    <tbody>
                    {history.map((h) => (
                        <tr key={h.id}>
                            <td>{h.filename}</td>
                            <td>{h.date}</td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default InvoiceHistory;
