import { useEffect, useState } from "react";
import { RenderModalLeftNav } from "../ModalLeftNav";
import { RenderModalContent } from "./modal-components/ModalContent";



export function RenderModal({ modalLeftNavRenderObj }) {

    const [lastUsed, setLastUsed] = useState(modalLeftNavRenderObj?.[0])

    return (
        <div>
            <RenderModalLeftNav render={modalLeftNavRenderObj}></RenderModalLeftNav>
            <RenderModalContent ></RenderModalContent>
        </div>
    )
}