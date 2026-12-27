import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faAngleDown, faAngleRight } from "@fortawesome/free-solid-svg-icons";

export default function DashboardDockerSection({
    title, summary, open, onToggle, rows, columns, rowKey, emptyMessage,
}) {
    const listId = `dashboard-docker-${title.toLowerCase()}-list`;

    return (
        <section className="dashboard-docker-section-wrapper flex min-w-0 flex-col rounded-[10px] p-[10px]">
            <button
                type="button"
                className="flex w-full cursor-pointer items-center"
                aria-expanded={open}
                aria-controls={listId}
                onClick={onToggle}
            >
                {title}:
                <FontAwesomeIcon className="ml-auto" icon={open ? faAngleDown : faAngleRight} />
            </button>
            {summary}
            <div
                id={listId}
                aria-hidden={!open}
                className={`dashboard-docker-list grid grid-cols-1 ${open ? "mt-[5px] overflow-y-scroll" : "invisible h-0 overflow-hidden"}`}
            >
                {rows.length === 0
                    ? <div>{emptyMessage}</div>
                    : rows.map(row => (
                        <div key={rowKey(row)} className="list-section-wrapper flex items-center rounded-[5px] px-[5px]">
                            {columns.map(({ dataKey, width }) => (
                                <div key={dataKey} className={`${width} truncate pr-[5px]`} title={row[dataKey]}>
                                    {row[dataKey]}
                                </div>
                            ))}
                        </div>
                    ))}
            </div>
        </section>
    );
}
