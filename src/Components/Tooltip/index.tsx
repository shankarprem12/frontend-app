import { useState } from "react";
import { TooltipDiv } from "./style";

function Tooltip({ content, children }: any) {
    const [show, setShow] = useState<boolean>(false);

    return (
        <TooltipDiv
            onClick={() => setShow(false)}
            onMouseEnter={() => setShow(true)}
            onMouseLeave={() => setShow(false)}
            show={show}
            content={content}
        >
            {children}
        </TooltipDiv>
    );
}

export default Tooltip;
