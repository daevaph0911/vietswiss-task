'use client'
import React, { useEffect, useRef, useState } from 'react'
import GlowCursor from "@/components/ui/glow-cursor";
import Image from 'next/image';
import { motion, transform } from "framer-motion"

export default function Hero() {
    const sectionRef = useRef<HTMLElement | null>(null)
    const [width, setWidth] = useState(0);

    useEffect(() => {
        if (sectionRef.current) {
            setWidth(sectionRef.current.offsetWidth);
        }
    }, [sectionRef]);
    console.log(width)
    return (
        <section ref={sectionRef} className='h-auto relative w-full flex items-end flex-wrap divide-y-[1px] border-t border-t-wirz-line divide-wirz-line overflow-hidden'>
            <div className='w-full flex items-center px-[30px] bg-wirz-background'>
                <motion.h1
                    className='uppercase text-[clamp(80px,10vw,220px)] font-extrabold'
                    initial={{ transform: "translate(90%,100%)" }}
                    animate={{
                        transform: [
                            "translate(90%, 100%)",
                            "translate(90%, 0%)",
                            "translate(90%, 0%)",
                            "translate(0%, 0%)",
                        ]
                    }}
                    transition={{
                        transform: {
                            duration: 1.6,
                            ease: "easeOut",
                            times: [0, 0.3, 0.5, 1],
                            repeat: 0
                        }
                    }}
                >
                    What's
                </motion.h1>
            </div>
            <div className='w-full flex items-center justify-end  bg-wirz-background relative'>
                <motion.h1
                    key={width}
                    className='uppercase text-[clamp(80px,10vw,220px)] font-extrabold translate-x-full px-8'
                    initial={{ transform: `translate(-${width}px,100%)` }}
                    animate={{
                        transform: [
                            `translate(-${width}px,100%)`,
                            `translate(-${width}px,0%)`,
                            `translate(-${width}px,0%)`,
                            "translate(-100%, 0%)",
                        ]
                    }}
                    transition={{
                        transform: {
                            duration: 1.6,
                            ease: "easeOut",
                            times: [0, 0.35, 0.55, 1],
                            repeat: 0
                        }
                    }}

                >Your</motion.h1>
            </div>
            <div className='w-full max-h-1/4  flex items-center bg-wirz-background relative'>
                <motion.h1
                    key={width}
                    className='uppercase text-[clamp(80px,10vw,220px)] font-extrabold -translate-x-full px-8'
                    initial={{ transform: `translate(${width}px,0%)` }}
                    animate={{
                        transform: [
                            `translate(${width}px,100%)`,
                            `translate(${width}px,0%)`,
                            `translate(${width}px,0%)`,
                            "translate(100%, 0%)",
                        ]
                    }}
                    transition={{
                        transform: {
                            duration: 1.6,
                            ease: "easeOut",
                            times: [0, 0.4, 0.6, 1],
                            repeat: 0
                        }
                    }}
                >Problem?</motion.h1>
            </div>
            <div className='w-full gap-5 py-10  flex md:items-center md:flex-row flex-col justify-between px-[30px] text-[19px] bg-wirz-background relative'>
                <div className='max-w-[476px] py-5 '>
                    <p className='font-bold'>Wirx geht neue Wege. Seit 1936</p>
                    <p>Und neu mit einem Business-Modell, das den veränderten Ansprüchen des zeitgemässen Marketings Rechnung trägt.</p>
                </div>
                <button className='flex font-bold items-center gap-1.5'>Scroll <Image src={'/arrow.svg'} height={20} width={20} alt="arrow" className="pointer-events-none" /></button>
            </div>
            <div className='w-full gap-5 py-10 flex md:items-start md:flex-row flex-col md:justify-between px-[30px] text-[19px] bg-wirz-background'>
                <span className='flex items-center gap-2 font-extrabold'><span>&bull;</span>New game</span>
                <div className='flex flex-col gap-10 md:gap-40 max-w-[636px] '>
                    <h3 className='font-extrabold text-[40px] md:text-[80px]'>What's up in the Hood?</h3>
                    <p className='md:pl-20 md:font-extrabold'>Lorem ipsum dolor sit amet consectetur. Id risus ut ut sed tortor. Eget viverra vitae ultrices vulputate adipiscing sagittis mi phasellus. Eu nibh odio in pellentesque. Sit pretium elementum tellus ante non.</p>
                </div>
            </div>
            <GlowCursor />
        </section >
    )
} 
