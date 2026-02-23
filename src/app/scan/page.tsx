import ScannerHeader from "@/components/scan/ScannerHeader";
import ScannerFrame from "@/components/scan/ScannerFrame";
import ScannerActions from "@/components/scan/ScannerActions";

export default function ScanPage() {
  return (
    <div className="flex flex-col min-h-screen max-w-md mx-auto bg-[#f0f2f5] dark:bg-[#0f172a] transition-colors duration-300">
      <ScannerHeader />
      <ScannerFrame />
      <ScannerActions />
    </div>
  );
}
