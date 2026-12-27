import { RenderContainerModalContent } from "../ContainerModalContent.jsx"

const InputForm = {
    healthCmd: "",
    healthInterval: "",
    healthTimeout: "",
    healthRetries: "",
    healthStartPeriod: "",
    healthStartInterval: "",
    noHealthcheck: false,
}

const HealthCheckContainerConfig = [
    {
        title: "Health Check Configuration",

        fields: [
            { name: "healthCmd", title: "Health Check Command", element: "input", type: "text", defaultValue: InputForm.healthCmd },
            { name: "healthInterval", title: "Check Interval", element: "input", type: "text", defaultValue: InputForm.healthInterval },
            { name: "healthTimeout", title: "Check Timeout", element: "input", type: "text", defaultValue: InputForm.healthTimeout },
            { name: "healthRetries", title: "Retry Attempts", element: "input", type: "number", defaultValue: InputForm.healthRetries },
            { name: "healthStartPeriod", title: "Start Period", element: "input", type: "text", defaultValue: InputForm.healthStartPeriod },
            { name: "healthStartInterval", title: "Start Interval", element: "input", type: "text", defaultValue: InputForm.healthStartInterval }
        ]
    },
    {
        title: "Health Check Options",

        fields: [
            { name: "noHealthcheck", title: "Disable Health Check", element: "input", type: "checkbox", defaultChecked: InputForm.noHealthcheck }
        ]
    }
];

export function RenderHealthCheckContainerModal({ form }) {
    return (
        <RenderContainerModalContent form={form} className="env-containers-container-modal-health-check-wrapper" config={HealthCheckContainerConfig} />
    )
}

RenderHealthCheckContainerModal.initialForm = InputForm
RenderHealthCheckContainerModal.config = HealthCheckContainerConfig
