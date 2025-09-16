import { useState } from "react";
import { 
  BarChart3, 
  DollarSign, 
  Shield, 
  Home, 
  MapPin, 
  Bus, 
  MessageSquare, 
  Calendar,
  Settings,
  TrendingUp,
  Users,
  ShoppingBag
} from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  { title: "Dashboard", url: "/", icon: Home, category: "Overview" },
  { title: "Tourist Analytics", url: "/analytics", icon: BarChart3, category: "Analytics" },
  { title: "Revenue Tracking", url: "/revenue", icon: DollarSign, category: "Analytics" },
  { title: "Local Economy", url: "/economy", icon: TrendingUp, category: "Analytics" },
  { title: "Emergency & Safety", url: "/safety", icon: Shield, category: "Safety" },
  { title: "Homestay Management", url: "/homestay", icon: Home, category: "Services" },
  { title: "Marketplace", url: "/marketplace", icon: ShoppingBag, category: "Services" },
  { title: "Transport Analytics", url: "/transport", icon: Bus, category: "Services" },
  { title: "Sentiment Analysis", url: "/sentiment", icon: MessageSquare, category: "Insights" },
  { title: "Events & Festivals", url: "/events", icon: Calendar, category: "Insights" },
  { title: "Admin Tools", url: "/admin", icon: Settings, category: "Management" },
];

const groupedItems = navigationItems.reduce((acc, item) => {
  if (!acc[item.category]) acc[item.category] = [];
  acc[item.category].push(item);
  return acc;
}, {} as Record<string, typeof navigationItems>);

export function DashboardSidebar() {
  const { state } = useSidebar();
  const isCollapsed = state === "collapsed";
  const location = useLocation();

  const getNavClasses = (isActive: boolean) => {
    const baseClasses = "flex items-center w-full text-left px-3 py-2 rounded-md transition-colors";
    return isActive 
      ? `${baseClasses} bg-sidebar-primary text-sidebar-primary-foreground font-medium hover:bg-sidebar-primary/90` 
      : `${baseClasses} text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground`;
  };

  return (
    <Sidebar className={isCollapsed ? "w-16" : "w-64"} collapsible="icon">
      <div className="flex items-center justify-between p-4 border-b border-sidebar-border bg-govSaffron">
        <div className="flex items-center space-x-3">
          {!isCollapsed && (
            <>
              <div className="w-8 h-8 bg-govNavy rounded-full flex items-center justify-center">
                <MapPin className="w-4 h-4 text-white" />
              </div>
              <div className="text-govNavy font-bold text-sm">
                <div>Jharkhand Tourism</div>
                <div className="text-xs font-normal opacity-80">Smart Digital Platform</div>
              </div>
            </>
          )}
        </div>
        <SidebarTrigger className="text-govNavy hover:bg-govNavy/10" />
      </div>

      <SidebarContent className="bg-sidebar-background">
        {Object.entries(groupedItems).map(([category, items]) => (
          <SidebarGroup key={category}>
            <SidebarGroupLabel className="text-sidebar-foreground/70 font-medium text-xs uppercase tracking-wider">
              {category}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {items.map((item) => {
                  const isActive = location.pathname === item.url;
                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton asChild>
                        <Link to={item.url} className={getNavClasses(isActive)}>
                          <item.icon className="w-4 h-4" />
                          {!isCollapsed && <span className="text-sm ml-2">{item.title}</span>}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  );
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}