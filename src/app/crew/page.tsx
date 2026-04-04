import "@/styles/pages/crew.css";
import { CrewPanel } from "@/components/content/CrewPanel";
import { crew } from "@/lib/site-data";

export default function CrewPage() {
  return (
    <div className="page-crew">
      <CrewPanel members={crew} />
    </div>
  );
}
