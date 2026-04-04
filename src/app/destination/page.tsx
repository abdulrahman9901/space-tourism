import "@/styles/pages/destination.css";
import { DestinationPanel } from "@/components/content/DestinationPanel";
import { destinations } from "@/lib/site-data";

export default function DestinationPage() {
  return (
    <div className="page-destination">
      <DestinationPanel items={destinations} />
    </div>
  );
}
