import Image from "next/image";
import wirzLogo from "@/public/wirz-logo.png"
import { Menu } from "lucide-react";
export default function Header() {
    return (
        <header className=" w-full relative z-50">
            <nav className="flex justify-between mx-auto py-10 px-[30px]">
                <Image src={wirzLogo} alt="wirx-logo" className="" />
                <ul className="hidden lg:flex gap-12 items-center justify-between font-bold">
                    <li>Navigationspunkt</li>
                    <li>Navigationspunkt</li>
                    <li>Navigationspunkt</li>
                    <li><button className="rounded-xl px-6 py-3 border border-black">Kontakt</button></li>
                </ul>
                <button className="flex items-center gap-2 font-extrabold lg:hidden"> Menu<Menu /></button>
            </nav>
        </header>
    )
}
