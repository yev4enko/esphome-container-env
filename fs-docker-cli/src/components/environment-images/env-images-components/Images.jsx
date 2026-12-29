import { useEffect, useState } from "react"
import { RenderContentTable } from "../../general/table/Table.jsx";
import { RenderRightNavActions } from "../../general/right-nav-actions/Actions.jsx";

import { emptyMessages } from "../../general/messages/emptyMessages.js"

import { envImageRenderObj } from "../../general/render-objects/renderObj.js";

export function RenderImages(props) {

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

    return (
        <div className="env-images-images-wrapper flex flex-col">
            <RenderContentTable arr={props.dockerData.image.information} rightNavObjOptions={rightNavObjOptions} renderObj={envImageRenderObj} renderName="images"></RenderContentTable>
            {rightNav && <RenderRightNavActions targetObj={rightNavObj} actions={props.actions} rightNavObjOptions={rightNavObjOptions} renderName="images"></RenderRightNavActions>}
        </div>
    )

}
