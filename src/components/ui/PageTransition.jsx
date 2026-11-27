// components/animations/PageTransition.jsx
import { motion } from "framer-motion";
import { useEffect } from "react";

const variants = {
    initial: {
        opacity: 0,
        y: 12,
        scale: 0.985,
    },
    animate: {
        opacity: 1,
        y: 0,
        scale: 1,
    },
    exit: {
        opacity: 0,
        y: -12,
        scale: 0.985,
    },
};

export default function PageTransition({ children }) {
    useEffect(() => {
        window.scrollTo({ top: 0, behavior: "instant" });
    }, []);

    return (
        <motion.div
            variants={variants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{
                duration: 0.28,
                ease: [0.22, 1, 0.36, 1], // pro cubic-bezier
            }}
            className="will-change-transform"
        >
            {children}
        </motion.div>
    );
}
