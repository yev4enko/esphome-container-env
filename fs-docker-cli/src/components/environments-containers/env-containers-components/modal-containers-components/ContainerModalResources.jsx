import { RenderContainerModalContent } from "../ContainerModalContent.jsx"

const InputForm = {
    cpus: "",
    cpuShares: "",
    cpuSet: "",
    cpuPeriod: "",
    cpuQuota: "",
    memory: "",
    memoryReservation: "",
    memorySwap: "",
    shmSize: "",
    pidsLimit: "",
    gpus: "",
    devices: [],
    oomKillDisable: false,
}

const ResourcesContainerConfig = [
    {
        title: "CPU Configuration",

        fields: [
            { name: "cpus", title: "CPU Limit", element: "input", type: "number", step: 0.1, defaultValue: InputForm.cpus },
            { name: "cpuShares", title: "CPU Shares", element: "input", type: "number", defaultValue: InputForm.cpuShares },
            { name: "cpuSet", title: "CPU Set", element: "input", type: "text", defaultValue: InputForm.cpuSet },
            { name: "cpuPeriod", title: "CPU Period", element: "input", type: "number", defaultValue: InputForm.cpuPeriod },
            { name: "cpuQuota", title: "CPU Quota", element: "input", type: "number", defaultValue: InputForm.cpuQuota }
        ]
    },
    {
        title: "Memory Configuration",

        fields: [
            { name: "memory", title: "Memory Limit", element: "input", type: "text", defaultValue: InputForm.memory },
            { name: "memoryReservation", title: "Memory Reservation", element: "input", type: "text", defaultValue: InputForm.memoryReservation },
            { name: "memorySwap", title: "Memory + Swap Limit", element: "input", type: "text", defaultValue: InputForm.memorySwap },
            { name: "shmSize", title: "Shared Memory Size", element: "input", type: "text", defaultValue: InputForm.shmSize },
            { name: "pidsLimit", title: "Process Limit", element: "input", type: "number", defaultValue: InputForm.pidsLimit }
        ]
    },
    {
        title: "Hardware Configuration",

        fields: [
            { name: "gpus", title: "GPU Allocation", element: "input", type: "text", defaultValue: InputForm.gpus },

            {
                name: "devices",
                title: "Host Devices",
                element: "dynamicList",
                defaultValue: InputForm.devices,

                fields: [
                    { name: "source", title: "Host Device", element: "input", type: "text", defaultValue: "" },
                    { name: "target", title: "Container Device", element: "input", type: "text", defaultValue: "" },
                    {
                        name: "permissions",
                        title: "Permissions",
                        element: "select",
                        defaultValue: "rwm",
                        options: ["rwm", "rw", "r", "w", "m"]
                    }
                ]
            }
        ]
    },
    {
        title: "Resource Options",

        fields: [
            { name: "oomKillDisable", title: "Disable OOM Killer", element: "input", type: "checkbox", defaultChecked: InputForm.oomKillDisable }
        ]
    }
];

export function RenderResourcesContainerModal({ form }) {
    return (
        <RenderContainerModalContent form={form} className="env-containers-container-modal-resources-wrapper" config={ResourcesContainerConfig} />
    )
}

RenderResourcesContainerModal.initialForm = InputForm
RenderResourcesContainerModal.config = ResourcesContainerConfig
