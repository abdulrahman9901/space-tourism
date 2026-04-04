import "@/styles/pages/technology.css";
import { TechnologyPanel } from "@/components/content/TechnologyPanel";
import { technology } from "@/lib/site-data";

export default function TechnologyPage() {
  return (
    <div className="page-technology">
      <TechnologyPanel items={technology} />
    </div>
  );
}
