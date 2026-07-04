import ToolFrame from "@/components/shared/ToolFrame";
import { getTool } from "@/lib/tools.config";

export default function IdxPage() {
  const tool = getTool("idx-scanner");
  return <ToolFrame tool={tool} />;
}
