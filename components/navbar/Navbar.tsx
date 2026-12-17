import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex flex-row items-center justify-between gap-4 px-4 md:px-16 py-4">
      <Link href="/" className="flex flex-row items-center gap-4">
        <Image
          src="/logo.png"
          alt="Commuter Society logo"
          width={80}
          height={80}
          loading="eager"
        />

        <div className="flex flex-col justify-center">
          <h3 className="font-bold">Commuter Society</h3>
          <p className="hidden md:block">University of Birmingham</p>
        </div>
      </Link>

      <div className="hidden md:flex flex-row items-center md:gap-8 lg:gap-12 font-bold">
        <Link href="/events" className="hover:underline hover:opacity-75">
          Events
        </Link>
        <Link href="/guides" className="hover:underline hover:opacity-75">
          Guides
        </Link>
        <Link href="/travel" className="hover:underline hover:opacity-75">
          Live Transport
        </Link>
      </div>

      <Button className="p-5">
        <Link href="/join" className="flex flex-row items-center gap-2">
          Join Us
          <ArrowRight />
        </Link>
      </Button>
    </nav>
  );
}

export default Navbar;