import ToolFrame from "@/components/shared/ToolFrame";
import { getTool } from "@/lib/tools.config";

export default function MemescreenPage() {
  const tool = getTool("memescreen");
  return <ToolFrame tool={tool} />;
}
