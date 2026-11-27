// src/components/TaskListPublic.jsx

import { AnimatePresence, motion } from "framer-motion";
import SkeletonPublicTask from "./SkeletonPublicTask";

export default function TaskListPublic({ items = [], loading, renderItem }) {
    if (loading) {
        return (
            <div className="space-y-2">
                <SkeletonPublicTask />
                <SkeletonPublicTask />
                <SkeletonPublicTask />
            </div>
        );
    }

    if (!items || items.length === 0) {
        return (
            <div className="bg-page border border-borderc rounded-card px-6 py-12 text-center">
                <div className="w-14 h-14 mx-auto rounded-full bg-surface border border-borderc flex items-center justify-center text-primary-500 mb-4">
                    🌐
                </div>
                <h3 className="text-base font-semibold text-text mb-1">
                    No tasks available right now
                </h3>
                <p className="text-sm text-muted max-w-sm mx-auto">
                    We couldn’t load tasks at the moment. Please try again shortly.
                </p>
            </div>
        );
    }

    return (
        <motion.div layout className="space-y-2">
            <AnimatePresence mode="popLayout">
                {items.map((item) => (
                    <motion.div
                        key={item._id}
                        layout
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                    >
                        {renderItem(item)}
                    </motion.div>
                ))}
            </AnimatePresence>
        </motion.div>
    );
}