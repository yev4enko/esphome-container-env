import { useState, useRef } from "react"
import { RenderImageCreationModal } from "./env-images-components/ImageCreationModal.jsx"
import { RenderCreationMenu } from "../general/creation-menu/CreationMenu.jsx"
import { RenderImages } from "./env-images-components/Images.jsx"

export function RenderEnvImages(props) {

    const [imageName, setImageName] = useState("")
    const [imagesModal, setImagesModal] = useState(false)

    const modal = useRef(null)

    const imageAction = {
        name: imageName,
        toggle: (name = "") => setImageName(prev => prev === name ? "" : name)
    }

    const modalOperation = {
        modalState: imagesModal,
        closeModal: () => { setImagesModal(false) },
        openModal: () => { setImagesModal(true) },
        toggleModal: (modalEl) => { imagesModal ? modalEl.current.showModal() : modalEl.current.close() }
    }

    const refreshImages = async () => {
        try {
            await props.refresher.image()
        }
        catch (error) {
            throw new Error(error)
        }
    }

    return (
        <div className="env-images-wrapper flex flex-col w-full">
            <RenderImageCreationModal ref={modal} refresh={props.refresher.image} modalOperation={modalOperation}></RenderImageCreationModal>
            <RenderCreationMenu name="image" modal={modalOperation.openModal} refresher={refreshImages}></RenderCreationMenu>
            <RenderImages actions={props.actions} dockerData={props.dockerData} imageAction={imageAction} />
        </div>
    )
}
