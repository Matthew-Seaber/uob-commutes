import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

function Navbar() {
  return (
    <nav className="flex flex-row items-center justify-between gap-4 px-4 md:px-16 py-4">
      <div className="flex flex-row items-center gap-4">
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
      </div>

      <div>
        <Button>
          <Link
            href="/join"
            className="flex flex-row items-center gap-2"
          >
            Join Us
            <ArrowRight />
          </Link>
        </Button>
      </div>
    </nav>
  );
}

export default Navbar;