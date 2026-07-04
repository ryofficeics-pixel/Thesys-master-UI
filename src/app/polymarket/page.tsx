import ToolFrame from "@/components/shared/ToolFrame";
import { getTool } from "@/lib/tools.config";

export default function PolymarketPage() {
  const tool = getTool("poly-trading");
  return <ToolFrame tool={tool} />;
}
