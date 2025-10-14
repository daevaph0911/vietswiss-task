'use client'
import React from 'react'
import SlidingAccordion from '@/components/ui/app-accordion'

export default function Section1() {
    return (
        <div>
            <div className='py-24 w-full px-6'>
                <h1 className='text-[clamp(50px,10vw,130px)] uppercase leading-none relative w-fit'>
                    3 Wege zum Wachstum
                    <span className='text-[50px] font-extrabold absolute top-0 translate-x-full'>(3)</span>
                </h1>
            </div>
            <div>
                <SlidingAccordion />
            </div>
        </div>
    )
}
