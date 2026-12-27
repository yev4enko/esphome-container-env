import { RenderVolumeKeyValueContent } from "./VolumeModalContent.jsx"

export function RenderLabelsVolumeModal({ form }) {
    return (
        <RenderVolumeKeyValueContent form={form} title="Labels" name="labels" fieldTitle="Label" />
    )
}

RenderLabelsVolumeModal.initialForm = { labels: [] }
