import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { ArrowRight } from "lucide-react";

function UpcomingEvents() {
  return (
    <Card className="md:col-span-6 md:row-span-2 p-8">
      <div className="flex flex-row items-center justify-between">
        <h3 className="font-semibold">Upcoming Event</h3>

        <Link
          href="/events"
          className="flex flex-row items-center gap-1 font-semibold hover:underline"
        >
          View all
          <ArrowRight size={14} />
        </Link>
      </div>

      <div className="flex flex-row items-center justify-between gap-4">
        <Image
          src="/event-images/students-around-table.jpg"
          alt="Students around a table"
          width={500}
          height={300}
          className="w-[50%] h-auto rounded-4xl"
        />

        <div className="w-[50%]">
          <h4></h4>
        </div>
      </div>
    </Card>
  );
}

export default UpcomingEvents;
