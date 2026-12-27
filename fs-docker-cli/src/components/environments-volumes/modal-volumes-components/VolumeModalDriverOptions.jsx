import { RenderVolumeKeyValueContent } from "./VolumeModalContent.jsx"

export function RenderDriverOptionsVolumeModal({ form }) {
    return (
        <RenderVolumeKeyValueContent form={form} title="Driver Options" name="options" fieldTitle="Driver Option" />
    )
}

RenderDriverOptionsVolumeModal.initialForm = { options: [] }
