function displayValue(value) {
    if (typeof value === "boolean") return value ? "Yes" : "No";
    return value == null || value === "" ? "-" : value;
}

export default function SystemSection({ title, rows }) {
    return (
        <section className="dashboard-system-section-wrapper rounded-[10px] p-[10px]">
            <h3>{title}:</h3>
            <div className="flex flex-col gap-[5px]">
                {rows.map(row => (
                    <dl key={Object.keys(row)[0]} className="list-section-wrapper flex flex-wrap gap-x-[10px] rounded-[5px] px-[5px]">
                        {Object.entries(row).map(([label, value]) => (
                            <div key={label} className="flex min-h-[30px] min-w-0 flex-[1_1_145px] items-center gap-[5px]">
                                <dt>{label}:</dt>
                                <dd className="wrap-anywhere tabular-nums">{displayValue(value)}</dd>
                            </div>
                        ))}
                    </dl>
                ))}
            </div>
        </section>
    );
}
