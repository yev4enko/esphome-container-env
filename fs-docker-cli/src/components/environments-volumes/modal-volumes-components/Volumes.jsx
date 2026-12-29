import { useState, useEffect } from "react"
import { RenderContentTable } from "../../general/table/Table.jsx"
import { RenderRightNavActions } from "../../general/right-nav-actions/Actions.jsx"
import { emptyMessages } from "../../general/messages/emptyMessages.js"

export function RenderVolumes({ arr, renderObj, renderName , actions}) {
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
        <div>
            <RenderContentTable arr={arr} renderObj={renderObj} renderName={renderName} rightNavObjOptions={rightNavObjOptions} ></RenderContentTable>
            {rightNav && (
                <RenderRightNavActions actions={actions} rightNavObjOptions={rightNavObjOptions} targetObj={rightNavObj} renderName={renderName} ></RenderRightNavActions>
            )}
        </div>
    )
}