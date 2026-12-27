import { useEffect, useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import {
    faRotateRight,
} from '@fortawesome/free-solid-svg-icons';

import { RenderContainerActions } from "./Actions.jsx";
import { RenderContainersHeader } from "./ContainersHeader.jsx";
import { RenderContainersSearch } from "./ContainersSearch.jsx"

import { envContainerRenderObj } from "../../general/render-objects/renderObj.js";
import { RenderContentTable } from "../../general/table/Table.jsx";
import { RenderRightNavActions } from "../../general/right-nav-actions/Actions.jsx";

export function RenderContainers(props) {

    const [rightNavObj, setRightNavObj] = useState({})
    const [rightNav, setRightNav] = useState(false)

    const rightNavObjOptions = {
        setObj: (obj) => { setRightNavObj(obj) },
        clear: () => { setRightNavObj({}) }
    }

    const righNavOptions = {
        state: rightNav
    }

    useEffect(() => {
        Object.keys(rightNavObj).length ? setRightNav(true) : setRightNav(false)
    }, [rightNavObj])

    const togleCheckboxedSection = (container) => { setContainerData((prev) => prev.map((contObj) => contObj.ID === container.ID ? { ...contObj, checked: !contObj.checked } : contObj)) }
    return (
        <div className="env-containers-containers-wrapper w-full border-[1px] overflow-hidden rounded-[10px] flex-1 min-h-0 flex flex-col">
            <RenderContentTable rightNavObjOptions={rightNavObjOptions} arr={props.dockerData.container.information} renderObj={envContainerRenderObj} renderName="containers"></RenderContentTable>
            {rightNav && <RenderRightNavActions targetObj={rightNavObj} actions={props.actions} rightNavObjOptions={rightNavObjOptions} renderName="containers"></RenderRightNavActions>}
        </div >
    )
}
