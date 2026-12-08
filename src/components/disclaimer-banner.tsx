import { AlertTriangle } from "lucide-react";

export function DisclaimerBanner({ children }: { children: React.ReactNode }) {
  return (
    <div className="my-4 flex gap-2.5 rounded-[10px] border border-warning/40 bg-warning/15 px-3.5 py-3 text-[13px] leading-5">
      <AlertTriangle className="mt-0.5 h-4 w-4 flex-none text-warning" />
      <div>{children}</div>
    </div>
  );
}
