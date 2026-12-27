import { RenderContainerModalContent } from "../ContainerModalContent.jsx"

const InputForm = {
    logDriver: "DEFAULT",
    logOptions: [],
}

const LoggingContainerConfig = [
    {
        title: "Logging Configuration",

        fields: [
            {
                name: "logDriver",
                title: "Logging Driver",
                element: "select",
                defaultValue: InputForm.logDriver,
                options: [
                    "DEFAULT",
                    "json-file",
                    "local",
                    "journald",
                    "syslog",
                    "gelf",
                    "fluentd",
                    "awslogs",
                    "splunk",
                    "gcplogs",
                    "none"
                ]
            }
        ]
    },
    {
        title: "Logging Parameters",

        fields: [
            {
                name: "logOptions",
                title: "Logging Options",
                element: "dynamicList",
                defaultValue: InputForm.logOptions,

                fields: [
                    { name: "key", title: "Option", element: "input", type: "text", defaultValue: "" },
                    { name: "value", title: "Value", element: "input", type: "text", defaultValue: "" }
                ]
            }
        ]
    }
];

export function RenderLoggingContainerModal({ form }) {
    return (
        <RenderContainerModalContent form={form} className="env-containers-container-modal-logging-wrapper" config={LoggingContainerConfig} />
    )
}

RenderLoggingContainerModal.initialForm = InputForm
RenderLoggingContainerModal.config = LoggingContainerConfig
