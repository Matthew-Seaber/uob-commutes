import Image from "next/image";
import Link from "next/link";

function Footer() {
  return (
    <footer className="flex flex-col gap-8 px-4 md:px-16 py-8 bg-foreground text-background">
      <div className="flex flex-col md:flex-row items-center justify-between gap-12">
        <Link href="/" className="flex flex-row items-center gap-4">
          <Image
            src="/logo.png"
            alt="Commuter Society logo"
            width={80}
            height={80}
          />
        
          <div className="flex flex-col justify-center">
            <h4 className="font-bold">Commuter Society</h4>
            <p className="text-xs">University of Birmingham</p>
          </div>
        </Link>

        <div className="flex flex-row gap-16 lg:gap-32">
          <div className="flex flex-col gap-3">
            <p className="font-bold">Explore</p>

            <div className="flex flex-col gap-1 text-xs">
              <Link href="/" className="hover:underline">Home</Link>
              <Link href="/events" className="hover:underline">Events</Link>
              <Link href="/guides" className="hover:underline">Guides</Link>
              <Link href="/travel" className="hover:underline">Live Transport</Link>
            </div>
          </div>

          <div className="flex flex-col gap-3">
            <p className="font-bold">Get Involved</p>

            <div className="flex flex-col gap-1 text-xs">
              <Link href="/join" className="hover:underline">Join the Society</Link>
              <Link href="/whatsapp" className="hover:underline">Join the WhatsApp Community</Link>
              <Link href="/committee" className="hover:underline">Contact the Committee</Link>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3">
          <p className="hidden md:block font-bold">Our Socials</p>

          <div className="flex flex-row gap-4">
            <Link href="/instagram" className="shrink-0">
              <Image
                src="/social-icons/instagram.svg"
                alt="Instagram"
                width={32}
                height={32}
                className="size-6 md:size-7 lg:size-8 md:hover:scale-110 md:hover:opacity-90 transition-all duration-200"
              />
            </Link>

            <Link href="tiktok" className="shrink-0">
              <Image
                src="/social-icons/tiktok.svg"
                alt="TikTok"
                width={32}
                height={32}
                className="size-6 md:size-7 lg:size-8 md:hover:scale-110 md:hover:opacity-90 transition-all duration-200"
              />
            </Link>

            <Link href="spotify" className="shrink-0">
              <Image
                src="/social-icons/spotify.svg"
                alt="Spotify"
                width={32}
                height={32}
                className="size-6 md:size-7 lg:size-8 md:hover:scale-110 md:hover:opacity-90 transition-all duration-200"
              />
            </Link>

            <Link href="/discord" className="shrink-0">
              <Image
                src="/social-icons/discord.svg"
                alt="Discord"
                width={32}
                height={32}
                className="size-6 md:size-7 lg:size-8 md:hover:scale-110 md:hover:opacity-90 transition-all duration-200"
              />
            </Link>
          </div>
        </div>
      </div>

      <p className="text-muted/80 text-xs text-center">
        © 2026 Commuter Society, University of Birmingham
      </p>
    </footer>
  );
}

export default Footer;