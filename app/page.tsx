import Image from "next/image";

import UpcomingEvents from "@/components/widgets/UpcomingEvent";
import StationDepartures from "@/components/widgets/StationDepartures";

export default function Home() {
  return (
    <>
      <div className="relative isolate overflow-hidden h-80 md:h-96 lg:h-108">
        <Image
          src="/hero-image.jpg"
          alt="People walking near the library"
          fill
          loading="eager"
          sizes="100vw"
          className="object-cover object-center"
        />

        <div className="relative z-10 px-16 pt-16">
          <h1 className="text-background">
            Your{" "}
            <span className="text-primary">
              commuter
              <br /> community
            </span>{" "}
            at UoB
          </h1>
        </div>

        <div className="absolute z-20 -bottom-px left-0 w-full">
          <svg viewBox="0 0 1440 120">
            <defs>
              <linearGradient
                id="orangeGradient"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#F5B544" />
                <stop offset="50%" stopColor="#E68706" />
                <stop offset="100%" stopColor="#F5D18A" />
              </linearGradient>
            </defs>
          </svg>

          <svg
            viewBox="0 0 1440 120"
            preserveAspectRatio="none"
            className="block w-full h-16 md:h-22"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M0 30 C240 115 360 85 560 35 C800 -10 1050 40 1440 20 L1440 120 L0 120 Z"
              fill="var(--background)"
            />
            <path
              d="
              M0 5
              C240 100 360 80 560 30
              C800 -15 1050 35 1440 15
              L1440 25
              C1050 45 800 -5 560 55
              C360 110 240 145 0 35
              Z
            "
              fill="url(#orangeGradient)"
            />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-10 gap-4 px-4 md:px-16 py-4 md:py-12 lg:py-16">
        <UpcomingEvents />
        <StationDepartures />
      </div>
    </>
  );
}
