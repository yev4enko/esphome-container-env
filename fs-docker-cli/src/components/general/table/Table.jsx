import { RenderContentTableCell } from "./table-components/TableCell.jsx"
import { RenderContentTableHeader } from "./table-components/TableHeader.jsx"


export function RenderContentTable({ arr, oppener, renderObj, renderName, rightNavObjOptions }) {
    //renderObj what ot render?

    //arr = array of cells
    // oppener for right nav section -> oppener : compose, image, volume, container 
    return (
        <div key={renderName} className="flex flex-col h-full border-[1px]">
            <RenderContentTableHeader header={renderObj} ></RenderContentTableHeader>
            {/* header-> renderObj */}
            {arr.map((volumeObj, index) => {
                return (
                    <div kye={index}>
                        <RenderContentTableCell cellData={volumeObj} cellRender={renderObj} rightNavObjOptions={rightNavObjOptions}></RenderContentTableCell>
                    </div>
                )
            })}
        </div>
    )
}