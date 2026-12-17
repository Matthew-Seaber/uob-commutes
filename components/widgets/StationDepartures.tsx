"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Maximize2 } from "lucide-react";

function StationDepartures() {
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  return (
    <Card className="md:col-span-4 md:row-span-2 p-8">
      <div className="flex flex-row items-center justify-between">
        <h3 className="font-semibold">Station Departures</h3>

        <div className="flex flex-row items-center gap-4">
          <p className="font-semibold text-muted-foreground">
            Last updated:{" "}
            {lastUpdated ? lastUpdated.toLocaleTimeString() : "N/A"}
          </p>

          <Button variant="outline" onClick={() => window.open("/travel", "_blank")}>
            <Maximize2 />
          </Button>
        </div>
      </div>
    </Card>
  );
}

export default StationDepartures;
