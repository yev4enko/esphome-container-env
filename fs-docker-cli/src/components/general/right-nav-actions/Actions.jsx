import { RenderRightNavAction } from "./right-nav-actions-components/Action.jsx";
import { RenderRightNavActionsNavigation } from "./right-nav-actions-components/ActionNav.jsx";


export function RenderRightNavActions({ actions, targetObj, renderName, rightNavObjOptions }) {
    return (
        <div className="right-nav-actions-wrapper flex flex-col p-[10px] h-full fixed top-0 right-0">
            <div>
                {console.log(targetObj)}
                <RenderRightNavActionsNavigation rightNavObjOptions={rightNavObjOptions} targetObj={targetObj} renderName={renderName}></RenderRightNavActionsNavigation>
                {actions.map(([sectionName, actionsArr]) =>
                    <div className="">
                        <div className="right-nav-actions-section-name-wrapper">
                            <div className="underline pl-[10px] mt-[10px] mb-[5px]">{sectionName}</div>
                        </div>
                        <div className="flex flex-col gap-[10px] w-[300px]">
                            {actionsArr.map((actionObj) => {
                                return <RenderRightNavAction actionObj={actionObj}></RenderRightNavAction>
                            })}
                        </div>
                    </div>
                )}
            </div>

        </div>
    )

}