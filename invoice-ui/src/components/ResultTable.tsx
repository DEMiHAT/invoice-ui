interface Props {
    entities: any[];
}

const ResultTable: React.FC<Props> = ({ entities }) => {
    if (!entities || entities.length === 0)
        return <p className="text-muted">No entities found.</p>;

    return (
        <table className="table table-striped table-bordered mt-3">
            <thead className="table-dark">
            <tr>
                <th>Field</th>
                <th>Value</th>
                <th>Confidence</th>
            </tr>
            </thead>
            <tbody>
            {entities.map((ent: any, index: number) => (
                <tr key={index}>
                    <td>{ent.type}</td>
                    <td>{ent.text}</td>
                    <td>{(ent.confidence * 100).toFixed(1)}%</td>
                </tr>
            ))}
            </tbody>
        </table>
    );
};

export default ResultTable;
