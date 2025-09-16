import { DashboardLayout } from "@/components/DashboardLayout";
import { SOSMonitoring } from "@/components/safety/SOSMonitoring";

export function SafetyMonitoringPage() {
  return (
    <DashboardLayout>
      <SOSMonitoring />
    </DashboardLayout>
  );
}