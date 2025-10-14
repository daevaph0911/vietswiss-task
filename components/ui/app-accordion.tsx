import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import arrowLogo from '@/public/arrow.svg'
import Image from "next/image";

import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

const panels = [
    {
        id: 1,
        title: "Brand Capital",
        color: "rgba(246,58,247,.6)",
        content: "Quick overview of analytics and performance.",
    },
    {
        id: 2,
        title: "Market Readyness",
        color: "rgba(57,247,58,.6)",
        content: "Manage your profile settings and privacy preferences.",
    },
    {
        id: 3,
        title: "New Game",
        color: "rgba(246,247,58,.6)",
        content: "Adjust application behavior and notifications.",
    },
];

export default function SlidingAccordion() {
    const [activeId, setActiveId] = useState(1);
    const ref = useRef<HTMLDivElement | null>(null)
    const isInView = useInView(ref, { once: true });

    return (
        <>
            <div ref={ref} className="lg:flex hidden w-full h-screen divide-x divide-wirz-line border-t border-wirz-line overflow-hidden ">
                {panels.map((panel) => {
                    const isActive = panel.id === activeId;
                    return (
                        <motion.div
                            key={panel.id}

                            onClick={() => setActiveId(panel.id)}
                            layout
                            className={`${panel.color} relative cursor-pointer flex items-center justify-center overflow-hidden`}
                            style={{
                                flex: isActive ? 10 : 1,
                            }}
                        >
                            <motion.div
                                className={`absolute top-0 left-0 w-full h-1/4`}
                                style={{ background: `linear-gradient(to bottom, ${panel.color}, transparent)` }}
                                initial={{ opacity: 0 }}
                                animate={isInView ? { opacity: 1 } : {}}
                                transition={{ duration: 1, ease: "easeOut" }}
                            />

                            <div className={`absolute left-0 top-0 h-full border-r border-wirz-line ${isActive ? "w-[11%]" : "w-full"}`} >
                                <h4 className="absolute w-full rotate-270 bottom-0 text-[50px]">
                                    {panel.title}
                                </h4>
                            </div>
                            <motion.div
                                layout
                                className="absolute inset-0 flex flex-col items-end justify-center p-4 "
                            >

                                {isActive && (
                                    <div className='w-[90%] px-16 flex flex-col justify-center  text-[19px] gap-[30px] '>
                                        <span className='flex items-center gap-2 font-extrabold'><span>&bull;</span>{panel.title}</span>
                                        <div className='flex flex-col gap-24 '>
                                            <h3 className='font-extrabold text-[40px] md:text-[80px] leading-none'>Deine Brand aufs nächste Level bringen</h3>
                                            <span className="w-1/2 ml-auto space-y-[30px]">
                                                <p className=''>Lorem ipsum dolor sit amet consectetur. Id risus ut ut sed tortor. Eget viverra vitae ultrices vulputate adipiscing sagittis mi phasellus. Eu nibh odio in pellentesque. Sit pretium elementum tellus ante non.</p>
                                                <p className="font-extrabold flex items-center gap-2 ">Zum passenden Case <Image src={arrowLogo} alt="logo" className="pointer-events-none -rotate-90" /> </p>
                                            </span>
                                        </div>
                                    </div>
                                )
                                }
                            </motion.div>
                        </motion.div >
                    );
                })}
            </div >

            {/*Tablet */}
            <Accordion
                orientation="vertical"
                type="single"
                collapsible
                className="w-full lg:hidden border-y border-wirz-line divide-y divide-wirz-line"
                defaultValue="item-1 "
            >
                {
                    panels.map(panel => (
                        <AccordionItem key={panel.title} value={panel.title} className="relative " >
                            <div className={`h-full w-1/4 right-0 absolute  bg-black -z-10`}
                                style={{ background: `linear-gradient(to left, ${panel.color}, transparent)` }}

                            />
                            <AccordionTrigger className="text-[25px] py-8 px-5">{panel.title}</AccordionTrigger>
                            <AccordionContent className="flex flex-col gap-4 text-balance border-t border-wirz-line">
                                <div className='py-16 px-5 flex flex-col justify-center text-[19px] gap-[30px] '>
                                    <span className='flex items-center gap-2 font-extrabold'><span>&bull;</span>{panel.title}</span>
                                    <div className='flex flex-col gap-10 '>
                                        <h3 className='font-extrabold text-[40px] md:text-[80px] leading-none'>Deine Brand aufs nächste Level bringen</h3>
                                        <span className=" space-y-[30px]">
                                            <p className='text-[15px]'>Lorem ipsum dolor sit amet consectetur. Id risus ut ut sed tortor. Eget viverra vitae ultrices vulputate adipiscing sagittis mi phasellus. Eu nibh odio in pellentesque. Sit pretium elementum tellus ante non.</p>
                                            <p className="font-extrabold flex items-center gap-2 text-sm ">Zum passenden Case <Image src={arrowLogo} alt="logo" className="pointer-events-none -rotate-90" /> </p>
                                        </span>
                                    </div>
                                </div>
                            </AccordionContent>
                        </AccordionItem>
                    ))
                }


            </Accordion>

        </>
    );
}
