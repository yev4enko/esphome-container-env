import { useState, useEffect } from "react"
import { RenderContentTable } from "../../general/table/Table.jsx"
import { RenderRightNavActions } from "../../general/right-nav-actions/Actions.jsx"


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

    const message = `There is no instances of "IMMAGE's" on your PC, if you CREATED one using CLI or any othe methods please use refresh button up the menu! `
    return (
        <div>
            <RenderContentTable arr={arr} renderObj={renderObj} renderName={renderName} rightNavObjOptions={rightNavObjOptions} ></RenderContentTable>
            {rightNav && (
                <RenderRightNavActions actions={actions} rightNavObjOptions={rightNavObjOptions} targetObj={rightNavObj} renderName={renderName} ></RenderRightNavActions>
            )}
        </div>
    )
}