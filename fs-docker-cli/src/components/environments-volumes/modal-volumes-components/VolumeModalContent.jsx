import { RenderModalSection } from "../../general/modal/ModalSection.jsx"

const keyValueFields = [
    { name: "key", title: "Key", element: "input", type: "text", defaultValue: "" },
    { name: "value", title: "Value", element: "input", type: "text", defaultValue: "" }
]

export function RenderVolumeModalContent({ config, form }) {
    return (
        <div className="env-volumes-volume-modal-content-wrapper @container flex h-full w-full flex-col gap-[5px] overflow-y-auto wrap-anywhere">
            {config.map(section => (
                <RenderModalSection key={section.title} section={section} form={form} />
            ))}
        </div>
    )
}

export function RenderVolumeKeyValueContent({ title, name, fieldTitle, form }) {
    const config = [{
        title,
        fields: [{ name, title: fieldTitle, element: "dynamicList", fields: keyValueFields }]
    }]

    return <RenderVolumeModalContent config={config} form={form} />
}
