// src/pages/private/PrivateFeed.jsx
import { useEffect, useRef } from "react";
import { useAuth } from "../../../context/AuthProvider";
import toast from "react-hot-toast";

import useAllTasks from "../../../hooks/task-service/useAllTasks";

import TaskListPublic from "../../../components/tasks/publictask/TaskListPublic";
import TaskCardPublic from "../../../components/tasks/publictask/TaskCardPublic";
import AcceptButtonPublic from "../../../components/tasks/publictask/AcceptButtonPublic";

import TaskSearchBar from "../../../components/ui/TaskSearchbar";
import RadiusFilter from "../../../components/tools/RadiusFilter";

import { useChat } from "../../../context/ChatProvider";
import { useNavigate } from "react-router-dom";


export default function PrivateFeed() {
    const { isAuthenticated } = useAuth();
    const loadMoreRef = useRef(null);

    const {
        tasks,
        loading,
        fetchNextPage,
        hasNextPage,
        isFetchingNextPage,
        acceptTask,
        acceptingId,
        search,
        setSearch,
        radius,
        setRadius,
    } = useAllTasks();

    const { sendFirstMessage } = useChat();
    const navigate = useNavigate();

    useEffect(() => {
        if (!hasNextPage || isFetchingNextPage) return;

        const observer = new IntersectionObserver(
            ([entry]) => entry.isIntersecting && fetchNextPage(),
            { threshold: 0.3 }
        );

        if (loadMoreRef.current) observer.observe(loadMoreRef.current);
        return () => observer.disconnect();
    }, [hasNextPage, isFetchingNextPage, fetchNextPage]);


    const handleAccept = async (task) => {
        try {
            // 1️⃣ Accept task
            await acceptTask(task._id);

            // 2️⃣ Send first message
            const realMessage = await sendFirstMessage({
                task,                      // ← pass full task object
                toUserId: task.creatorId._id,
                message: `Hi, I’ve accepted your task: ${task.title}`,
            });

            // 3️⃣ Validate success
            if (!realMessage?._id) {
                throw new Error("Failed to create first message");
            }

            // 4️⃣ Navigate AFTER message success
            navigate("/messages");

        } catch (err) {
            console.error("Accept flow failed:", err);
            toast.error(err?.message || "Unable to accept task");
        }
    };

    return (
        <>

            {/* Header */}
            <div className="flex items-center gap-2 mb-2">
                <TaskSearchBar value={search} onChange={setSearch} />
            </div>

            {/* Radius-card */}
            <RadiusFilter value={radius} onChange={setRadius} />

            {/* 📋 Task List */}
            <TaskListPublic
                items={tasks}
                loading={loading}
                renderItem={(task) => (
                    <TaskCardPublic
                        task={task}
                        isFading={acceptingId === task._id}
                    >
                        <AcceptButtonPublic
                            onAccept={() => handleAccept(task)}
                            disabled={!isAuthenticated}
                            working={acceptingId === task._id}
                        />
                    </TaskCardPublic>
                )}
            />

            {/* ⏳ Loading more */}
            <div className="py-4 text-center text-sm text-muted h-8">
                {isFetchingNextPage && "Loading more tasks…"}
            </div>

            {/* 👇 Scroll trigger */}
            {hasNextPage && <div ref={loadMoreRef} className="h-10" />}

            {/* 🚫 No more data */}
            {!hasNextPage && tasks.length > 0 && (
                <div className="py-4 -mt-6 mb-6 sm:mb-0 text-center text-xs text-muted">
                    You’ve reached the end
                </div>
            )}
        </>
    );
}