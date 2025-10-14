'use client'
import Image from 'next/image'
import React from 'react'
import arrowLogo from '@/public/arrow.svg'
import Marquee from '../ui/marquee';

export default function Product() {
    return (
        <div className='overflow-hidden'>
            <div className='py-24 w-full px-6'>
                <h1 className='text-[clamp(50px,10vw,130px)] uppercase leading-none relative w-fit'>
                    produkte
                    <span className='text-[50px] font-extrabold absolute top-0 translate-x-full'>(3)</span>
                </h1>
            </div>
            <div className='flex md:flex-row flex-col border-y border-wirz-line divide-x divide-wirz-line'>
                <div className='flex-1  flex flex-col px-[30px] pt-6 pb-[80px] relative'>
                    <div className='absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-[rgba(246,58,247,.6)] -z-10 to-transparent' />
                    <Image src="/glass-1.png" width={77} height={111} alt="1-logo" className='pointer-event-none ml-auto' />
                    <div className='flex flex-col gap-10 '>
                        <div className='rounded-lg border-2 border-[#151515] w-fit p-2 font-extrabold'>Brand Capital</div>
                        <h4 className='text-[50px]'>The Shark Hunter</h4>
                        <p>Der Experience Gap Pilot erkennt die Lücke zwischen ​der erwünschten Wirkung und dem tatsächlichen Erlebnis ​der Marke im Markt.​ So identifiziert er mögliche Faktoren, die das Wachstum der Marke beschleunigen.</p>
                        <p className="font-extrabold flex items-center gap-2 ">Zum passenden Case <Image src={arrowLogo} alt="logo" className="pointer-events-none -rotate-90" /> </p>

                    </div>
                </div>
                <div className='flex-1  flex flex-col px-[30px] pt-6 pb-[80px] relative'>
                    <div className='absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-[rgba(57,247,58,.6)] -z-10 to-transparent' />
                    <Image src="/glass-2.png" width={77} height={111} alt="1-logo" className='pointer-event-none ml-auto' />
                    <div className='flex flex-col gap-10 '>
                        <div className='rounded-lg border-2 border-[#151515] w-fit p-2 font-extrabold'>Brand Capital</div>
                        <h4 className='text-[50px]'>The Shark Hunter</h4>
                        <p>Der Experience Gap Pilot erkennt die Lücke zwischen ​der erwünschten Wirkung und dem tatsächlichen Erlebnis ​der Marke im Markt.​ So identifiziert er mögliche Faktoren, die das Wachstum der Marke beschleunigen.</p>
                        <p className="font-extrabold flex items-center gap-2 ">Zum passenden Case <Image src={arrowLogo} alt="logo" className="pointer-events-none -rotate-90" /> </p>

                    </div>
                </div>
                <div className='flex-1  flex flex-col px-[30px] pt-6 pb-[80px] relative'>
                    <div className='absolute top-0 left-0 w-full h-1/3 bg-gradient-to-b from-[rgba(246,247,58,.6)] -z-10 to-transparent' />
                    <Image src="/glass-3.png" width={77} height={111} alt="1-logo" className='pointer-event-none ml-auto' />
                    <div className='flex flex-col gap-10 '>
                        <div className='rounded-lg border-2 border-[#151515] w-fit p-2 font-extrabold'>Brand Capital</div>
                        <h4 className='text-[50px]'>The Shark Hunter</h4>
                        <p>Der Experience Gap Pilot erkennt die Lücke zwischen ​der erwünschten Wirkung und dem tatsächlichen Erlebnis ​der Marke im Markt.​ So identifiziert er mögliche Faktoren, die das Wachstum der Marke beschleunigen.</p>
                        <p className="font-extrabold flex items-center gap-2 ">Zum passenden Case <Image src={arrowLogo} alt="logo" className="pointer-events-none -rotate-90" /> </p>

                    </div>
                </div>
            </div>
            <Marquee />
        </div >
    )
}
