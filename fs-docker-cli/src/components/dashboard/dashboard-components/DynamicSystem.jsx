import SystemSection from "./SystemSection.jsx";

function formatMetric(value, unit, digits = 1) {
    return Number.isFinite(value) && value >= 0 ? `${value.toFixed(digits)}${unit}` : null;
}

function formatMemory(bytes) {
    return bytes == null ? null : formatMetric(bytes / 1024 ** 3, " GiB", 2);
}

export default function DynamicSystem({ data }) {
    const { currentLoad, fullLoad, cpuTemperature, mem = {} } = data;

    return (
        <>
            <SystemSection title="CPU" rows={[
                {
                    Load: formatMetric(currentLoad?.currentload, "%"),
                    "Since boot": formatMetric(fullLoad, "%"),
                    Temperature: formatMetric(cpuTemperature?.main, " °C"),
                },
            ]} />
            <SystemSection title="MEMORY" rows={[
                { Total: formatMemory(mem.total), Used: formatMemory(mem.used), Free: formatMemory(mem.free) },
            ]} />
        </>
    );
}
