import { RenderVolumeModalContent } from "./VolumeModalContent.jsx"

const InputForm = {
    name: "",
    driver: "local"
}

const generalConfig = [
    {
        title: "Volume Configuration",
        fields: [
            { name: "name", title: "Volume Name", element: "input", type: "text", defaultValue: InputForm.name, placeholder: "app-data" },
            { name: "driver", title: "Driver", element: "input", type: "text", defaultValue: InputForm.driver }
        ]
    }
]

export function RenderGeneralVolumeModal({ form }) {
    return <RenderVolumeModalContent config={generalConfig} form={form} />
}

RenderGeneralVolumeModal.initialForm = InputForm
