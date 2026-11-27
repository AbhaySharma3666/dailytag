// src/pages/public/PublicTaskFeed.jsx
import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import usePublicTasks from "../../hooks/useTasksQuery";

import TaskList from "../../components/guest-feed-UI/home-UI/TaskList";
import TaskSearch from "../../components/guest-feed-UI/home-UI/TaskSearch";
import RadiusFilter from "../../components/guest-feed-UI/sidebar/RadiusFilter";
import { Divider } from "../../components/ui/Divider";
import Invite from "../../components/guest-feed-UI/sidebar/Invite";
import Support from "../../components/guest-feed-UI/sidebar/Support";


export default function HomePage() {
    const [search, setSearch] = useState("");
    const [radius, setRadius] = useState(2);

    const taskListRef = useRef(null);
    const navigate = useNavigate();

    const tasksQuery = usePublicTasks({
        search,
        radius,
        limit: 10,
    });

    const handlepost = () => {
        toast.error("You need to log in first");
        setTimeout(() => navigate("/login"), 800);
    };

    return (
        <>
            <div className="max-w-282 mx-auto flex justify-end gap-6 py-4">
                {/* LEFT RAIL */}
                <section className="w-full lg:max-w-154">

                    {/* HEADER */}
                    <div
                        className="bg-page p-4 mb-2"
                    >
                        <div className="flex items-center gap-2">
                            <TaskSearch value={search} onChange={setSearch} />

                            <button
                                onClick={handlepost}
                                className="px-4 py-2 active:scale-95 transition shrink-0 rounded-lg bg-primary-500 text-white text-sm whitespace-nowrap"
                            >
                                Create Post
                            </button>
                        </div>
                    </div>

                    {/* TASK LIST */}
                    <div ref={taskListRef}>
                        <TaskList query={tasksQuery} />
                    </div>
                </section>

                {/* RIGHT RAIL */}
                <section className="hidden lg:block w-75">
                    <div className="bg-page shadow-xl p-6 mb-4">
                        <RadiusFilter value={radius} onChange={setRadius} />
                        <Divider />
                        <Invite />
                        <Divider />
                        <Support />
                    </div>
                </section>
            </div>
        </>
    );
}
