import Image from 'next/image'
import React from 'react'
import wirzGlassLogo from '@/public/wirz-logo-glass.png'
export default function Footer() {
    return (
        <footer className='divide-y divide-wirz-line'>
            <div className='flex flex-col md:flex-row items-center justify-between px-[30px] gap-12 py-24'>
                <Image src={wirzGlassLogo} alt='wirz-glass-logo' className='pointer-events-none' />
                <div className='text-center md:text-right  flex flex-col gap-3'>
                    <span>
                        <p className='font-extrabold'>Wirz Group AG</p>
                        <p>Uetlibergstrasse 134b 8045 Zürich</p>
                    </span>
                    <span className='space-y-3'>
                        <p>+41 44 457 57 57</p>
                        <p>info@wirz.ch</p>
                    </span>
                </div>
            </div>
            <div className='p-[30px] flex items-center justify-between font-extrabold'>
                <p className=''>©Wirz 2024</p>
                <span className='flex items-center gap-4'>
                    <p>Datenschutz</p>
                    <p>Impressum</p>
                </span>
            </div>
        </footer>
    )
}
