import ToolFrame from "@/components/shared/ToolFrame";
import { getTool } from "@/lib/tools.config";

export default function WeatherPage() {
  const tool = getTool("weatherbot");
  return <ToolFrame tool={tool} />;
}
