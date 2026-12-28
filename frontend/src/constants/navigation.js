import { Bell, Camera, Command, LayoutDashboard, MessageSquare, Settings, Users } from "lucide-react";
export const NAV_ITEMS = [
  { label: "Overview", path: "/", icon: LayoutDashboard },
  { label: "Live alerts", path: "/alerts", icon: Bell },
  { label: "Case intelligence", path: "/case-statistics", icon: Users },
  { label: "Notify centre", path: "/notify", icon: MessageSquare },
  { label: "Camera network", path: "/nearest-cctvs", icon: Camera },
  { label: "AI assistant", path: "/chatbot", icon: Command },
  { label: "Settings", path: "/settings", icon: Settings },
];
