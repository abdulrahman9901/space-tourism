"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="pl-6 md:pl-10 pr-0 pt-6 pr-0 flex items-center justify-between">
    <div className="flex items-center gap-10 flex-1">
      <Image
        src="/assets/shared/logo.svg"
        alt="Space tourism"
        width={48}
        height={48}
      />
      <div className="hidden lg:block h-px bg-white/25 flex-1 ml-10 mr-[-4rem]" />
    </div>
    <nav className="backdrop-blur bg-white/5 px-10 py-6 relative z-10">
      <ul className="flex gap-10 text-sm tracking-[2.7px] uppercase">
        <li>
          <Link href="/" className="hover:border-b hover:border-white/60 pb-6">
            <span className="font-bold mr-2">00</span> Home
          </Link>
        </li>
        <li>
          <Link
            href="/destination"
            className="hover:border-b hover:border-white/60 pb-6"
          >
            <span className="font-bold mr-2">01</span> Destination
          </Link>
        </li>
        <li>
          <Link href="/crew" className="hover:border-b hover:border-white/60 pb-6">
            <span className="font-bold mr-2">02</span> Crew
          </Link>
        </li>
        <li>
          <Link
            href="/technology"
            className="hover:border-b hover:border-white/60 pb-6"
          >
            <span className="font-bold mr-2">03</span> Technology
          </Link>
        </li>
      </ul>
    </nav>
  </header>
  );
}
