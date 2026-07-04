import ToolFrame from "@/components/shared/ToolFrame";
import { getTool } from "@/lib/tools.config";

export default function ScannerPage() {
  const tool = getTool("crypto-scanner");
  return <ToolFrame tool={tool} />;
}
