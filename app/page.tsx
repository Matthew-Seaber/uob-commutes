import Image from "next/image";

export default function Home() {
  return (
    <div className="relative overflow-hidden h-80 md:h-96 lg:h-108">
      <Image
        src="/hero-image.jpg"
        alt="People walking near the library"
        fill
        loading="eager"
        sizes="100vw"
        className="object-cover object-center"
      />

      <div className="relative z-10 px-6 pt-16">
        <h1 className="text-background">
          Your{" "}
          <span className="text-primary">
            commuter
            <br /> community
          </span>{" "}
          at UoB
        </h1>
      </div>

      <div>
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="block w-full h-16 md:h-22" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M0 30 C240 115 360 85 560 35 C800 -10 1050 40 1440 20"
            fill="none"
            stroke="#E68706"
            strokeWidth="9"
          />
        </svg>
      </div>
    </div>
  );
}
