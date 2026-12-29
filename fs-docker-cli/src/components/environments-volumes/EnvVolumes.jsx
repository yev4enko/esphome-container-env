import { useState, useRef } from "react"
import { RenderCreationMenu } from "../general/creation-menu/CreationMenu.jsx"
import { RenderVolumeCreationModal } from "./VolumeCreationModal.jsx"
import { RenderContentTable } from "../general/table/Table.jsx"

import { envVolumeRenderObj } from "../general/render-objects/renderObj.js"
import { RenderVolumes } from "./modal-volumes-components/Volumes.jsx"

export function RenderEnvVolumes({ refresher, dockerData , actions }) {
    const modal = useRef(null)
    const [volumeModal, setVolumeModal] = useState(false)
    const [message, setMessage] = useState("")

    const modalOperation = {
        modalState: volumeModal,
        closeModal: () => setVolumeModal(false),
        openModal: () => setVolumeModal(true),
        toggleState: () => setVolumeModal(prev => !prev),
        toggleModal: modalEl => volumeModal ? modalEl.current.showModal() : modalEl.current.close()
    }
    
    async function reloadVolumes(createdName) {
        const success = createdName ? `Volume "${createdName}" created.` : ""
        setMessage(success)
        try {
            await refresher.volume()
        } catch (error) {
            setMessage(`${success} Could not refresh volumes. ${error.message || error}`)
        }
    }

    return (
        <div className="env-volumes-wrapper flex flex-col w-full h-full">
            <RenderCreationMenu name="volume" modal={modalOperation.openModal} refresher={() => reloadVolumes()} />
            {message && <p role="status">{message}</p>}
            {volumeModal && <RenderVolumeCreationModal ref={modal} modalOperation={modalOperation} onCreated={reloadVolumes} />}
            <RenderVolumes actions={actions} arr={dockerData.volume.information} renderObj={envVolumeRenderObj} renderName="volumes"></RenderVolumes>
        </div>
    )
}
