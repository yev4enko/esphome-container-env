import { RenderModalSection } from "../../general/modal/ModalSection.jsx"

export function RenderContainerModalContent(props) {
    return (
        <div className={`env-containers-container-modal-content-wrapper ${props.className} @container flex h-full w-full flex-col gap-[5px] overflow-y-auto wrap-anywhere`}>
            {props.config.map(section => (
                <RenderModalSection key={section.title} section={section} form={props.form} />
            ))}
        </div>
    )
}
