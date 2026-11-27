import { useState } from "react";
import { Uploadbutton } from "../UploadButton";
import UploadPostModal from "../UploadPostModal";

export default function BottomPlus() {
    const [open, setOpen] = useState(false);
    return (
        <>
            <Uploadbutton onOpen={() => setOpen(true)} />
            <UploadPostModal open={open} onClose={() => setOpen(false)} />
        </>
    );
}