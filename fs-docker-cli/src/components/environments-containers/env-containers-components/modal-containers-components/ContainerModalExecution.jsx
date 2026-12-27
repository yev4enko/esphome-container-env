import { RenderContainerModalContent } from "../ContainerModalContent.jsx"

const InputForm = {
    entrypoint: "",
    command: "",
    workingDir: "",
    arguments: [],
    stopSignal: "DEFAULT",
    stopTimeout: "",
    interactive: false,
    tty: false,
    autoRemove: false,
    init: false,
}

const ExecutionContainerConfig = [
    {
        title: "Execution Configuration",

        fields: [
            { name: "entrypoint", title: "Entrypoint", element: "input", type: "text", defaultValue: InputForm.entrypoint },
            { name: "command", title: "Command", element: "input", type: "text", defaultValue: InputForm.command, hint: "Enter the executable here and add each argument below." },
            { name: "workingDir", title: "Working Directory", element: "input", type: "text", defaultValue: InputForm.workingDir }
        ]
    },
    {
        title: "Process Arguments",

        fields: [
            {
                name: "arguments",
                title: "Command Arguments",
                element: "dynamicList",
                defaultValue: InputForm.arguments,

                fields: [
                    { name: "value", title: "Argument", element: "input", type: "text", defaultValue: "" }
                ]
            }
        ]
    },
    {
        title: "Process Termination",

        fields: [
            {
                name: "stopSignal",
                title: "Stop Signal",
                element: "select",
                defaultValue: InputForm.stopSignal,
                options: ["DEFAULT", "SIGTERM", "SIGKILL", "SIGINT", "SIGQUIT"]
            },
            { name: "stopTimeout", title: "Stop Timeout (s)", element: "input", type: "number", defaultValue: InputForm.stopTimeout }
        ]
    },
    {
        title: "Execution Options",

        fields: [
            { name: "detach", title: "Detached Mode", element: "input", type: "checkbox", disabled: true, hint: "Detached mode is only available when running a container. Create leaves it stopped." },
            { name: "interactive", title: "Interactive Mode", element: "input", type: "checkbox", defaultChecked: InputForm.interactive },
            { name: "tty", title: "Allocate TTY", element: "input", type: "checkbox", defaultChecked: InputForm.tty },
            { name: "autoRemove", title: "Automatically Remove", element: "input", type: "checkbox", defaultChecked: InputForm.autoRemove },
            { name: "init", title: "Use Init Process", element: "input", type: "checkbox", defaultChecked: InputForm.init }
        ]
    }
];

export function RenderExecutionContainerModal({ form }) {
    return (
        <RenderContainerModalContent form={form} className="env-containers-container-modal-execution-wrapper" config={ExecutionContainerConfig} />
    )
}

RenderExecutionContainerModal.initialForm = InputForm
RenderExecutionContainerModal.config = ExecutionContainerConfig
