import Link from "next/link";

import Logo from "./Logo";


export default function Navbar() {
    return (
        <nav className="border-b py-4 md:py-5">
            <div className="container mx-auto flex items-center justify-between gap-4">

                <Logo />

            </div>

        </nav>

    );
}