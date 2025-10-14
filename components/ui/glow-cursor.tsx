"use client";

import { motion, useMotionValue, useSpring, useAnimation } from "framer-motion"
import { useEffect, useState } from "react";

export default function GlowCursor() {
    const [isMoving, setIsMoving] = useState(false);
    const [isMobile, setIsMobile] = useState(false);
    const controls = useAnimation();

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const springX = useSpring(x, { stiffness: 50, damping: 12 });
    const springY = useSpring(y, { stiffness: 50, damping: 12 });

    const defaultX = 240;
    const defaultY = typeof window !== "undefined" ? (window.innerHeight / 2 - 120) : 0;
    useEffect(() => {
        function checkMobile() {
            setIsMobile(window.matchMedia("(max-width: 768px)").matches);
        }
        checkMobile();
        window.addEventListener("resize", checkMobile);
        return () => window.removeEventListener("resize", checkMobile);
    }, []);



    useEffect(() => {
        if (!isMoving) {
            controls.start({
                rotate: [0, 2, -2, 0],
                transition: { duration: 2, repeat: Infinity, ease: "easeInOut" },
            });
        } else {
            controls.stop();
            controls.set({ rotate: 0 });
        }
    }, [isMoving, controls]);

    useEffect(() => {
        if (isMobile) {
            x.set(defaultX);
            y.set(defaultY);
            return;
        }

        let timeout: number | null = null;

        function onPointerMove(e: PointerEvent) {
            x.set(e.clientX);
            y.set(e.clientY);
            setIsMoving(true);

            if (timeout) clearTimeout(timeout);
            timeout = window.setTimeout(() => setIsMoving(false), 450);
        }

        window.addEventListener("pointermove", onPointerMove, { passive: true });
        return () => {
            window.removeEventListener("pointermove", onPointerMove);
            if (timeout) clearTimeout(timeout);
        };
    }, [x, y, defaultY, isMobile]);

    return (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">

            <motion.div
                className="absolute size-[240px] rounded-full blur-[110px] opacity-70"
                style={{
                    x: springX,
                    y: springY,
                    translateX: "-100%",
                    translateY: "-50%",
                }}
                animate={{
                    background: [
                        "radial-gradient(circle at 50% 50%, #facc15 0%, transparent 100%)",
                        "radial-gradient(circle at 50% 50%, #ec4899 0%, transparent 100%)",
                        "radial-gradient(circle at 50% 50%, #22c55e 0%, transparent 100%)",
                    ],
                }}
                transition={{
                    duration: 6,
                    ease: "easeInOut",
                    repeat: Infinity,
                }}
            />
            <motion.img
                src="/cursor.svg"
                alt="glass-cursor"
                animate={controls}
                style={{
                    x: springX,
                    y: springY,
                    translateX: "-100%",
                    translateY: "-50%",
                }}
                className="size-[240px] select-none"
            />
        </div>
    );
}
