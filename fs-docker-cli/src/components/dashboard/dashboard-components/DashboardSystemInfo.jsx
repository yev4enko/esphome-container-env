import StaticSystem from "./StaticSystem.jsx";
import DynamicSystem from "./DynamicSystem.jsx";

function SystemPanel({ title, children }) {
    return (
        <section className="dashboard-system-info-wrapper flex flex-col p-[10px]">
            <h2 className="flex h-[30px] items-center">{title}:</h2>
            <div className="flex flex-col gap-[5px]">{children}</div>
        </section>
    );
}

export default function RenderDashboardSystemInfo({ pc }) {
    return (
        <div className="flex h-full w-29/60 min-w-0 flex-col gap-[10px] overflow-y-auto">
            <SystemPanel title="SYSTEM ACTIVITY">
                <DynamicSystem data={pc.dynamic} />
            </SystemPanel>
            <SystemPanel title="SYSTEM INFORMATION">
                <StaticSystem data={pc.static} />
            </SystemPanel>
        </div>
    );
}
