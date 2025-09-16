import { DashboardLayout } from "@/components/DashboardLayout";
import { RevenueTracking } from "@/components/analytics/RevenueTracking";

export function RevenueTrackingPage() {
  return (
    <DashboardLayout>
      <RevenueTracking />
    </DashboardLayout>
  );
}