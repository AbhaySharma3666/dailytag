import { useState } from "react";
import UploadPostCard from "../UploadPostCard";
import UploadPostModal from "../UploadPostModal";


export default function UploadPostPage() {
    const [open, setOpen] = useState(false);

    return (
        <>
            <UploadPostCard onOpen={() => setOpen(true)} />
            <UploadPostModal open={open} onClose={() => setOpen(false)} />
        </>
    );
}
