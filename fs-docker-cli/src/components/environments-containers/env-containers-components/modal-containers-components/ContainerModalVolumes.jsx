import { RenderContainerModalContent } from "../ContainerModalContent.jsx"

const InputForm = {
    mounts: [],
    volumesFrom: [],
    tmpfs: [],
}

const VolumesContainerConfig = [
    {
        title: "Storage Configuration",

        fields: [
            {
                name: "mounts",
                title: "Storage Mounts",
                element: "dynamicList",
                defaultValue: InputForm.mounts,

                fields: [
                    {
                        name: "type",
                        title: "Mount Type",
                        element: "select",
                        defaultValue: "volume",
                        options: ["volume", "bind"]
                    },
                    { name: "source", title: "Source", element: "input", type: "text", defaultValue: "" },
                    { name: "target", title: "Container Path", element: "input", type: "text", defaultValue: "" },
                    { name: "readOnly", title: "Read Only", element: "input", type: "checkbox", defaultChecked: false }
                ]
            },
            {
                name: "volumesFrom",
                title: "Volumes From Containers",
                element: "dynamicList",
                defaultValue: InputForm.volumesFrom,

                fields: [
                    { name: "container", title: "Container Name", element: "input", type: "text", defaultValue: "" },
                    { name: "readOnly", title: "Read Only", element: "input", type: "checkbox", defaultChecked: false }
                ]
            }
        ]
    },
    {
        title: "Temporary Storage",

        fields: [
            {
                name: "tmpfs",
                title: "Temporary Mounts",
                element: "dynamicList",
                defaultValue: InputForm.tmpfs,

                fields: [
                    { name: "target", title: "Container Path", element: "input", type: "text", defaultValue: "" },
                    { name: "size", title: "Size", element: "input", type: "text", defaultValue: "" },
                    { name: "mode", title: "Permissions", element: "input", type: "text", defaultValue: "" }
                ]
            }
        ]
    }
];

export function RenderVolumesContainerModal({ form }) {
    return (
        <RenderContainerModalContent form={form} className="env-containers-container-modal-volumes-wrapper" config={VolumesContainerConfig} />
    )
}

RenderVolumesContainerModal.initialForm = InputForm
RenderVolumesContainerModal.config = VolumesContainerConfig
