import { RenderContainerModalContent } from "../ContainerModalContent.jsx"

const InputForm = {
    ports: [],
    expose: [],
    publishAll: false,
}

const PortsContainerConfig = [
    {
        title: "Port Mapping",

        fields: [
            {
                name: "ports",
                title: "Published Ports",
                element: "dynamicList",
                defaultValue: InputForm.ports,

                fields: [
                    { name: "hostIP", title: "Host IP", element: "input", type: "text", defaultValue: "" },
                    { name: "hostPort", title: "Host Port", element: "input", type: "number", defaultValue: "" },
                    { name: "containerPort", title: "Container Port", element: "input", type: "number", defaultValue: "" },
                    {
                        name: "protocol",
                        title: "Protocol",
                        element: "select",
                        defaultValue: "tcp",
                        options: ["tcp", "udp", "sctp"]
                    }
                ]
            }
        ]
    },
    {
        title: "Exposed Ports",

        fields: [
            {
                name: "expose",
                title: "Exposed Ports",
                element: "dynamicList",
                defaultValue: InputForm.expose,

                fields: [
                    { name: "port", title: "Port", element: "input", type: "number", defaultValue: "" },
                    {
                        name: "protocol",
                        title: "Protocol",
                        element: "select",
                        defaultValue: "tcp",
                        options: ["tcp", "udp", "sctp"]
                    }
                ]
            }
        ]
    },
    {
        title: "Port Options",

        fields: [
            { name: "publishAll", title: "Publish All Exposed Ports", element: "input", type: "checkbox", defaultChecked: InputForm.publishAll }
        ]
    }
];

export function RenderPortsContainerModal({ form }) {
    return (
        <RenderContainerModalContent form={form} className="env-containers-container-modal-ports-wrapper" config={PortsContainerConfig} />
    )
}

RenderPortsContainerModal.initialForm = InputForm
RenderPortsContainerModal.config = PortsContainerConfig
