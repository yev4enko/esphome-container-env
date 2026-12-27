import { useRef, useState } from "react"
import { RenderContainers } from "./env-containers-components/Containers.jsx"
import { RenderContainersActions } from "./env-containers-components/ContainersActions.jsx"
import { RenderContainerActions } from "./env-containers-components/Actions.jsx"
import { RenderContainersSearch } from "./env-containers-components/ContainersSearch.jsx"
import { RenderContainerCreationModal } from "./env-containers-components/ContainerCreationModal.jsx"

import { RenderCreationMenu } from "../general/creation-menu/CreationMenu.jsx"

export function RenderEnvContainers(props) {

    const [checkedContainers, setCheckedContainers] = useState([])
    const [checkboxAll, setCheckboxAll] = useState(false)
    const [containerActionObj, setContainerActionObj] = useState([])

    const [searchOutputArr, setSearchOutputArr] = useState([])
    const [containerModal, setContainerModal] = useState(false)

    const [message, setMessage] = useState("")
    const modal = useRef(null)

    const modalOperation = {
        // для упраления 
        modalState: containerModal,
        //фикса шобi было
        closeModal: () => { setContainerModal(false) },
        openModal: () => { setContainerModal(true) },
        toggleState: () => { setContainerModal((prev) => !prev) },
        // тоглер для самого элемента
        toggleModal: modalEl => containerModal ? modalEl.current.showModal() : modalEl.current.close()
    }

    const checkbox = {
        toggleAll: (state) => { setCheckboxAll(state) },
        toggleAllState: checkboxAll,

        toggleOne: (containerInput) => { setCheckedContainers((prev) => prev.some((contObj) => contObj.ID === containerInput.ID) ? prev.filter((contObj) => contObj.ID !== containerInput.ID) : [...prev, containerInput]) },
        toggledArray: checkedContainers
    }

    const containerAction = {
        arr: containerActionObj,
        toggle: (containerObj) => { setContainerActionObj((prev) => containerObj === undefined ? [] : prev.some((contObj) => contObj.ID === containerObj.ID) ? [] : [containerObj]) }
    }

    async function reloadContainers(id) {
        const success = id ? `Container ${id.slice(0, 12)} created.` : ""
        setMessage(success)
        try {
            await props.refresher.container()
        } catch (error) {
            setMessage(`${success} Could not refresh containers. ${error.message || error}`)
        }
    }

    return (
        <div className="env-containers-wrapper flex flex-col w-full min-h-0 overflow-hidden">
            {/* <RenderContainerCreationMenu modalOperation={modalOperation} refresher={props.refresher} ></RenderContainerCreationMenu> */}
            <RenderCreationMenu name="containers" modal={modalOperation.openModal} refresher={() => reloadContainers()} />
            {message && <p role="status">{message}</p>}
            <RenderContainersActions container={props.container} checkbox={checkbox}></RenderContainersActions>
            {/* <RenderContainersSearch dockerData={props.dockerData} seachOuput={seachOuput}></RenderContainersSearch> */}
            <RenderContainers actions={props.actions} containerAction={containerAction} checkbox={checkbox} dockerData={props.dockerData} refresher={props.refresher} ></RenderContainers>
            <RenderContainerActions container={props.container} containerAction={containerAction} refresher={props.refresher} ></RenderContainerActions>
            {containerModal && <RenderContainerCreationModal ref={modal} modalOperation={modalOperation} onCreated={reloadContainers} />}
        </div>
    )
}