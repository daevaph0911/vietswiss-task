import { SmileIcon } from 'lucide-react'
import React from 'react'

export default function Marquee() {
    return (
        <div
            className='flex py-4 gap-4 w-auto justify-center overflow-x-auto'
        >
            {
                [0, 0, 0, 0].map((_, i) => (
                    <span className='flex items-center gap-8' key={i}>
                        <p className='uppercase font-extrabold text-sm'>Phuu! Ab jetzt kommen bildchen!</p>
                        <SmileIcon className={`${i % 2 === 0 ? "rotate-180" : ""}`} />
                    </span>
                ))
            }
        </div>
    )
}
