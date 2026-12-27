import SystemSection from "./SystemSection.jsx";

export default function StaticSystem({ data }) {
    const { system = {}, osInfo = {}, cpu = {} } = data;
    
    return (
        <>
            <SystemSection title="SYSTEM" rows={[
                { Manufacturer: system.manufacturer, Virtual: system.virtual },
                { Model: system.model },
            ]} />
            <SystemSection title="OPERATING SYSTEM" rows={[
                { Hostname: osInfo.hostname },
                { Platform: osInfo.platform, Architecture: osInfo.arch },
                { Distribution: osInfo.distro, Release: osInfo.release },
                { Kernel: osInfo.kernel },
            ]} />
            <SystemSection title="PROCESSOR" rows={[
                { Manufacturer: cpu.manufacturer, Speed: cpu.speed ? `${cpu.speed} GHz` : null },
                { Brand: cpu.brand },
                { "Physical cores": cpu.physicalCores, "Logical cores": cpu.cores },
                ...(cpu.virtualization != null ? [{ Virtualization: cpu.virtualization }] : []),
            ]} />
        </>
    );
}
