import { useState, useEffect, useRef } from "react";
import toast from "react-hot-toast";

import { Wallet } from "lucide-react"
import { Divider } from "../../components/ui/Divider";
import { useWallet } from '../../hooks/wallet/useWallet';

import useAllTasks from "../../hooks/task-service/useAllTasks"

import { ProfilePost } from "../../components/profile/ProfilePost";
// import PrivateFeed from "./tasks/PrivateFeed"

import TaskSearchBar from "../../components/ui/TaskSearchbar";
import TaskListPublic from "../../components/tasks/publictask/TaskListPublic";
import TaskCardPublic from "../../components/tasks/publictask/TaskCardPublic";
import AcceptButtonPublic from "../../components/tasks/publictask/AcceptButtonPublic";

import Invite from "../../components/tools/Invite";
import Support from "../../components/tools/Support";
import UploadPostPage from "../../components/post/pg/UploadPostPage";
import RadiusFilter from "../../components/tools/RadiusFilter";

import RadiusIcon from '../../assets/image/LOGO/Icon/radius.png'
import RadiusBottomModal from "../../components/ui/RadiusBottomModal";

import { useChat } from "../../context/ChatProvider";
import { useAuth } from "../../context/AuthProvider";
import { useNavigate } from "react-router-dom";



const HomeFeed = () => {
    const { balance, loading2 } = useWallet();
    const [openRadius, setOpenRadius] = useState(false);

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
            <div className="max-w-286 mx-auto flex justify-between gap-4">
                {/* Left RAIL — SIDEBAR */}
                <section className="hidden lg:flex flex-col gap-2.5 w-56 sticky top-6 self-start">
                    {/* Profile Section */}
                    <ProfilePost />

                    {/* Wallet Section */}
                    <div className="w-full bg-page shadow-lg border border-borderc rounded-lg overflow-hidden">
                        <div className="px-3 py-3 space-y-1">
                            {/* Header */}
                            <div className="flex items-center gap-2 text-[11px] text-muted uppercase tracking-wide">
                                <Wallet size={12} className="text-primary-500 shrink-0" />
                                Wallet Balance
                            </div>

                            {loading2 ? (
                                <p className="text-money text-lg">loading</p>
                            ) : (
                                <div className="text-lg font-semibold text-money">
                                    ₹ {balance}
                                </div>
                            )}

                            {/* Optional subtle info line */}
                            <div className="text-[10px] text-muted truncate">
                                Available for earning & withdrawals
                            </div>
                        </div>
                    </div>
                </section>


                {/* Center RAIL — MAIN CONTENT */}
                <section className="w-full px-2 lg:px-0 mt-2 lg:mt-6 lg:max-w-150 mb-10 sm:mb-0 pb-14">
                    <UploadPostPage />

                    {/* Header */}
                    <div className="flex items-center gap-2 mb-2">
                        <TaskSearchBar value={search} onChange={setSearch} />

                        <button
                            onClick={() => setOpenRadius(true)}
                            className="mr-2 sm:hidden active:scale-95 transition-all duration-150"
                        >
                            <img src={RadiusIcon} alt="Radius" className="w-8 h-auto" />
                        </button>
                    </div>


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

                    {/* <PrivateFeed /> */}
                </section>


                {/* RIGHT RAIL — SIDEBAR */}
                <section className="hidden lg:block w-68 sticky mt-6 top-6 self-start">
                    <div className="bg-page rounded-lg shadow-xl p-6 mb-4">
                        {/* Radius-card */}
                        <RadiusFilter value={radius} onChange={setRadius} />
                        <Divider />

                        {/* Invite-card */}
                        <Invite />
                        <Divider />

                        {/* Support-card */}
                        <Support />
                    </div>
                </section>
            </div>

            {/* Mobile bottom modal */}
            <RadiusBottomModal
                open={openRadius}
                onClose={() => setOpenRadius(false)}
            >
                <RadiusFilter value={radius} onChange={setRadius} />
            </RadiusBottomModal>
        </>
    );
}

export default HomeFeed