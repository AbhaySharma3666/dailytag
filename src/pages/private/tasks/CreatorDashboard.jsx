// import { useState, useEffect, useRef } from "react";
// import useMyTasks from "../../../hooks/task-service/useMyTasks";

// import TaskListMy from "../../../components/tasks/mytask/TaskListMy";
// import TaskCardMy from "../../../components/tasks/mytask/TaskCardMy";

// import toast from "react-hot-toast";
// import DeleteConfirmModal from "../../../components/tasks/mytask/DeleteConfirmModal"

// export default function CreatorDashboard() {
//     const {
//         tasks,
//         loading,
//         fetchNextPage,
//         hasNextPage,
//         isFetchingNextPage,
//         deletingId,
//         deleteTask,
//         removeTaskFromCache,
//     } = useMyTasks();

//     const loadMoreRef = useRef(null);

//     const [confirmTaskId, setConfirmTaskId] = useState(null);
//     const [exitingTaskId, setExitingTaskId] = useState(null);


//     /* 🌀 Infinite Scroll Observer */
//     useEffect(() => {
//         if (!hasNextPage || isFetchingNextPage) return;

//         const observer = new IntersectionObserver(
//             ([entry]) => {
//                 if (entry.isIntersecting) fetchNextPage();
//             },
//             { threshold: 0.3 }
//         );

//         const el = loadMoreRef.current;
//         if (el) observer.observe(el);

//         return () => {
//             if (el) observer.unobserve(el);
//             observer.disconnect();
//         };
//     }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

//     const handleDeleteRequest = (taskId) => {
//         setConfirmTaskId(taskId);
//     };

//     const handleConfirmDelete = async () => {
//         const taskId = confirmTaskId;

//         if (!taskId) return;
//         if (!confirmTaskId || deletingId) return;

//         const res = await deleteTask(taskId);

//         if (res.success) {
//             toast.success("Task deleted");

//             // 🔥 trigger exit animation
//             setExitingTaskId(taskId);

//             // 🔥 wait for animation before cache removal
//             setTimeout(() => {
//                 removeTaskFromCache(taskId);
//                 setExitingTaskId(null);
//             }, 250);
//         } else {
//             toast.error(res.message || "Delete failed");
//         }

//         setConfirmTaskId(null);
//     };


//     return (
//         <div className="max-w-3xl mx-auto space-y-2 md:space-y-4 pt-2 pb-16 md:pt-6 md:pb-0">
//             {/* ================= HEADER ================= */}
//             <div className="bg-page border border-borderc rounded-card px-5 py-4 shadow-sm">
//                 <div className="flex items-center justify-between gap-4">
//                     <div className="min-w-0">
//                         <h2 className="text-lg font-semibold text-text">My Posts</h2>
//                         <p className="text-sm text-muted hidden md:block">
//                             Manage your posts, track progress, and communicate with assignees.
//                         </p>
//                     </div>
//                     <div className="shrink-0 px-3 py-1.5 rounded-full bg-surface border border-borderc text-xs font-medium text-muted">
//                         Creator Dashboard
//                     </div>
//                 </div>
//             </div>

//             {/* ================= LIST ================= */}
//             <TaskListMy
//                 items={tasks}
//                 loading={loading}
//                 renderItem={(task) => (
//                     <TaskCardMy
//                         task={task}
//                         deleting={deletingId === task._id}
//                         exiting={exitingTaskId === task._id}
//                         onDelete={() => handleDeleteRequest(task._id)}
//                     />
//                 )}
//             />


//             {/* 👇 Scroll trigger */}
//             <div ref={loadMoreRef} />

//             {/* ⏳ Loading more */}
//             {isFetchingNextPage && (
//                 <div className="pb-3 md:py-4 pt-1 text-center text-sm text-muted">
//                     Loading more tasks…
//                 </div>
//             )}

//             {/* 🚫 No more data */}
//             {!hasNextPage && tasks.length > 0 && (
//                 <div className="pb-3 pt-1 md:py-4 text-center text-xs text-muted">
//                     You’ve reached the end
//                 </div>
//             )}

//             <DeleteConfirmModal
//                 open={!!confirmTaskId}
//                 loading={deletingId === confirmTaskId}
//                 onClose={() => setConfirmTaskId(null)}
//                 onConfirm={handleConfirmDelete}
//                 title="Delete this task?"
//                 description="This task will be permanently removed."
//             />

//         </div>
//     );
// }


import { useState, useEffect, useRef } from "react";
import useMyTasks from "../../../hooks/task-service/useMyTasks";

import TaskListMy from "../../../components/tasks/mytask/TaskListMy";
import TaskCardMy from "../../../components/tasks/mytask/TaskCardMy";

import toast from "react-hot-toast";
import DeleteConfirmModal from "../../../components/tasks/mytask/DeleteConfirmModal";

export default function CreatorDashboard() {
    const {
        tasks,
        loading,
        refreshing,
        loadingMore,
        fetchNextPage,
        hasNextPage,
        deletingId,
        deleteTask,
    } = useMyTasks();

    const loadMoreRef = useRef(null);

    const [confirmTaskId, setConfirmTaskId] = useState(null);
    const [exitingTaskId, setExitingTaskId] = useState(null);

    /* 🌀 Infinite Scroll Observer */
    useEffect(() => {
        if (!hasNextPage || loadingMore) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) fetchNextPage();
            },
            { threshold: 0.3 }
        );

        const el = loadMoreRef.current;
        if (el) observer.observe(el);

        return () => {
            if (el) observer.unobserve(el);
            observer.disconnect();
        };
    }, [hasNextPage, loadingMore, fetchNextPage]);

    const handleDeleteRequest = (taskId) => {
        setConfirmTaskId(taskId);
    };

    const handleConfirmDelete = async () => {
        const taskId = confirmTaskId;

        if (!taskId || deletingId) return;

        const res = await deleteTask(taskId);

        if (res.success) {
            toast.success("Task deleted");

            // 🔥 exit animation only
            setExitingTaskId(taskId);

            setTimeout(() => {
                setExitingTaskId(null);
            }, 250);
        } else {
            toast.error(res.message || "Delete failed");
        }

        setConfirmTaskId(null);
    };

    return (
        <div className="max-w-3xl px-2 mx-auto space-y-2 md:space-y-4 pt-2 pb-32 md:pt-6 md:pb-16">
            {/* ================= HEADER ================= */}
            <div className="bg-page border border-borderc rounded-card px-5 py-4 shadow-sm">
                <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                        <h2 className="text-lg font-semibold text-text">My Posts</h2>
                        <p className="text-sm text-muted hidden md:block">
                            Manage your posts, track progress, and communicate with assignees.
                        </p>
                    </div>
                    <div className="shrink-0 px-3 py-1.5 rounded-full bg-surface border border-borderc text-xs font-medium text-muted">
                        Creator Dashboard
                    </div>
                </div>
            </div>

            {/* ================= LIST ================= */}
            <TaskListMy
                items={tasks}
                loading={loading}
                refreshing={refreshing}
                renderItem={(task) => (
                    <TaskCardMy
                        task={task}
                        deleting={deletingId === task._id}
                        exiting={exitingTaskId === task._id}
                        onDelete={() => handleDeleteRequest(task._id)}
                    />
                )}
            />

            {/* 👇 Scroll trigger */}
            <div ref={loadMoreRef} />

            {/* ⏳ Pagination Loader */}
            {loadingMore && (
                <div className="pb-3 md:py-4 pt-1 text-center text-sm text-muted">
                    Loading more tasks…
                </div>
            )}

            {/* 🚫 No more data */}
            {!hasNextPage && tasks.length > 0 && (
                <div className="pb-3 pt-1 md:py-4 text-center text-xs text-muted">
                    You’ve reached the end
                </div>
            )}

            <DeleteConfirmModal
                open={!!confirmTaskId}
                loading={deletingId === confirmTaskId}
                onClose={() => setConfirmTaskId(null)}
                onConfirm={handleConfirmDelete}
                title="Delete this task?"
                description="This task will be permanently removed."
            />
        </div>
    );
}