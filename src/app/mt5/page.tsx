import ToolFrame from "@/components/shared/ToolFrame";
import { getTool } from "@/lib/tools.config";

export default function Mt5Page() {
  const tool = getTool("mt5-dashboard");
  return <ToolFrame tool={tool} />;
}
