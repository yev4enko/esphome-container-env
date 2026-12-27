import { useEffect, useState } from "react"
import { RenderModalLeftNav } from "../../general/modal/ModalLeftNav.jsx"
import { RenderPullImageModal } from "./modal-images-components/ImageModalPull.jsx"
import { RenderBuildImageModal } from "./modal-images-components/ImageModalBuild.jsx"
import { RenderLoadImageModal } from "./modal-images-components/ImageModalLoad.jsx"

const sections = [
    { name: "Pull Image", component: RenderPullImageModal },
    { name: "Build Image", component: RenderBuildImageModal },
    { name: "Load Image", component: RenderLoadImageModal }
]

export function RenderImageCreationModal({ ref, modalOperation, refresh }) {
    const [name, setName] = useState(sections[0].name)
    const ActiveSection = sections.find(section => section.name === name).component

    useEffect(() => {
        if (ref.current.open !== modalOperation.modalState) {
            modalOperation.toggleModal(ref)
        }
    }, [ref, modalOperation])

    return (
        <dialog ref={ref} aria-label="Create image" onCancel={modalOperation.closeModal}
            className="env-images-image-creation-modal-wrapper fixed top-1/2 left-1/2 h-[80vh] w-[60vw] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[10px] backdrop:bg-black/40 backdrop:backdrop-blur-sm">
            <div className="flex flex-row h-full gap-[10px] p-[10px]">
                <RenderModalLeftNav sections={sections} name={name} setName={setName} />
                <div className="flex h-full min-w-0 flex-1 flex-col gap-[10px]">
                    <div className="flex shrink-0 flex-wrap items-center justify-between gap-[5px]">
                        <h2>CREATE IMAGE:</h2>
                        <button className="min-h-[30px] rounded-[5px] px-[10px]" onClick={modalOperation.closeModal}>
                            CLOSE MODAL
                        </button>
                    </div>
                    <ActiveSection refresh={refresh} />
                </div>
            </div>
        </dialog>
    )
}
