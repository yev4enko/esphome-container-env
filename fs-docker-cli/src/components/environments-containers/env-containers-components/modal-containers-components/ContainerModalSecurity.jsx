import { RenderContainerModalContent } from "../ContainerModalContent.jsx"

const InputForm = {
    user: "",
    groups: [],
    capAdd: [],
    capDrop: [],
    pid: "DEFAULT",
    ipc: "DEFAULT",
    uts: "DEFAULT",
    userns: "DEFAULT",
    securityOptions: [],
    sysctls: [],
    ulimits: [],
    privileged: false,
    readOnly: false,
    noNewPrivileges: false,
}

const SecurityContainerConfig = [
    {
        title: "User Configuration",

        fields: [
            { name: "user", title: "User / UID", element: "input", type: "text", defaultValue: InputForm.user },
            {
                name: "groups",
                title: "Additional Groups",
                element: "dynamicList",
                defaultValue: InputForm.groups,

                fields: [
                    { name: "group", title: "Group / GID", element: "input", type: "text", defaultValue: "" }
                ]
            }
        ]
    },
    {
        title: "Linux Capabilities",

        fields: [
            {
                name: "capAdd",
                title: "Add Capabilities",
                element: "dynamicList",
                defaultValue: InputForm.capAdd,

                fields: [
                    { name: "capability", title: "Capability", element: "input", type: "text", defaultValue: "" }
                ]
            },
            {
                name: "capDrop",
                title: "Drop Capabilities",
                element: "dynamicList",
                defaultValue: InputForm.capDrop,

                fields: [
                    { name: "capability", title: "Capability", element: "input", type: "text", defaultValue: "" }
                ]
            }
        ]
    },
    {
        title: "Namespace Configuration",

        fields: [
            {
                name: "pid",
                title: "PID Namespace",
                element: "select",
                defaultValue: InputForm.pid,
                options: ["DEFAULT", "host"]
            },
            {
                name: "ipc",
                title: "IPC Namespace",
                element: "select",
                defaultValue: InputForm.ipc,
                options: ["DEFAULT", "private", "shareable", "host", "none"]
            },
            {
                name: "uts",
                title: "UTS Namespace",
                element: "select",
                defaultValue: InputForm.uts,
                options: ["DEFAULT", "host"]
            },
            {
                name: "userns",
                title: "User Namespace",
                element: "select",
                defaultValue: InputForm.userns,
                options: ["DEFAULT", "host"]
            }
        ]
    },
    {
        title: "Security Parameters",

        fields: [
            {
                name: "securityOptions",
                title: "Security Options",
                element: "dynamicList",
                defaultValue: InputForm.securityOptions,

                fields: [
                    { name: "option", title: "Security Option", element: "input", type: "text", defaultValue: "" }
                ]
            },
            {
                name: "sysctls",
                title: "System Parameters",
                element: "dynamicList",
                defaultValue: InputForm.sysctls,

                fields: [
                    { name: "key", title: "Parameter", element: "input", type: "text", defaultValue: "" },
                    { name: "value", title: "Value", element: "input", type: "text", defaultValue: "" }
                ]
            },
            {
                name: "ulimits",
                title: "User Limits",
                element: "dynamicList",
                defaultValue: InputForm.ulimits,

                fields: [
                    { name: "name", title: "Limit Name", element: "input", type: "text", defaultValue: "" },
                    { name: "soft", title: "Soft Limit", element: "input", type: "number", defaultValue: "" },
                    { name: "hard", title: "Hard Limit", element: "input", type: "number", defaultValue: "" }
                ]
            }
        ]
    },
    {
        title: "Security Options",

        fields: [
            { name: "privileged", title: "Privileged Mode", element: "input", type: "checkbox", defaultChecked: InputForm.privileged },
            { name: "readOnly", title: "Read Only Filesystem", element: "input", type: "checkbox", defaultChecked: InputForm.readOnly },
            { name: "noNewPrivileges", title: "No New Privileges", element: "input", type: "checkbox", defaultChecked: InputForm.noNewPrivileges }
        ]
    }
];

export function RenderSecurityContainerModal({ form }) {
    return (
        <RenderContainerModalContent form={form} className="env-containers-container-modal-security-wrapper" config={SecurityContainerConfig} />
    )
}

RenderSecurityContainerModal.initialForm = InputForm
RenderSecurityContainerModal.config = SecurityContainerConfig
