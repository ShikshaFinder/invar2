"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Upload,
  History,
  Heart,
  DollarSign,
  Settings,
  Bell,
  LogOut,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  Sidebar,
  SidebarProvider,
  SidebarBody,
  DesktopSidebar,
  MobileSidebar,
  SidebarLink,
} from "@/components/ui/sidebar";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const navigationItems = [
  {
    label: "Dashboard",
    href: "/dashboard/restaurant",
    icon: <LayoutDashboard className="size-5" />,
  },
  {
    label: "Upload Food",
    href: "/dashboard/restaurant/upload",
    icon: <Upload className="size-5" />,
  },
  {
    label: "Donation History",
    href: "/dashboard/restaurant/history",
    icon: <History className="size-5" />,
  },
  {
    label: "Impact Feed",
    href: "/dashboard/restaurant/impact",
    icon: <Heart className="size-5" />,
  },
  {
    label: "Earnings",
    href: "/dashboard/restaurant/earnings",
    icon: <DollarSign className="size-5" />,
  },
  {
    label: "Settings",
    href: "/dashboard/restaurant/settings",
    icon: <Settings className="size-5" />,
  },
];

export default function RestaurantDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const [notifications] = useState(3); // Placeholder notification count

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--bhamasha-primary-soft)] via-white to-[var(--bhamasha-blue-soft)]">
      <SidebarProvider>
        <div className="flex h-screen w-full">
          {/* Desktop Sidebar */}
          <DesktopSidebar className="border-r border-border/40 bg-white/80 backdrop-blur-sm">
            <div className="flex flex-col h-full">
              {/* Logo/Brand Section */}
              <div className="p-6 border-b border-border/40">
                <Link href="/dashboard/restaurant" className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] flex items-center justify-center">
                    <Heart className="size-5 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-lg text-foreground">Bhamasha</span>
                    <span className="text-xs text-muted-foreground">Restaurant Portal</span>
                  </div>
                </Link>
              </div>

              {/* Navigation */}
              <nav className="flex-1 p-4 space-y-2">
                {navigationItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <SidebarLink
                      key={item.href}
                      link={item}
                      className={cn(
                        "rounded-lg transition-all duration-200",
                        isActive
                          ? "bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] text-white shadow-md"
                          : "text-muted-foreground hover:bg-[var(--bhamasha-primary-soft)] hover:text-foreground"
                      )}
                    />
                  );
                })}
              </nav>

              {/* Footer Section */}
              <div className="p-4 border-t border-border/40">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <LogOut className="size-4" />
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          </DesktopSidebar>

          {/* Mobile Sidebar */}
          <MobileSidebar>
            <div className="flex flex-col h-full p-6">
              <div className="mb-8">
                <Link href="/dashboard/restaurant" className="flex items-center gap-2">
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] flex items-center justify-center">
                    <Heart className="size-5 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-lg text-foreground">Bhamasha</span>
                    <span className="text-xs text-muted-foreground">Restaurant Portal</span>
                  </div>
                </Link>
              </div>

              <nav className="flex-1 space-y-2">
                {navigationItems.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={cn(
                        "flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200",
                        isActive
                          ? "bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] text-white shadow-md"
                          : "text-muted-foreground hover:bg-[var(--bhamasha-primary-soft)] hover:text-foreground"
                      )}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </Link>
                  );
                })}
              </nav>

              <div className="mt-8 pt-4 border-t border-border/40">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <LogOut className="size-4" />
                  <span>Back to Home</span>
                </Link>
              </div>
            </div>
          </MobileSidebar>

          {/* Main Content Area */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Top Bar */}
            <header className="h-16 border-b border-border/40 bg-white/80 backdrop-blur-sm flex items-center justify-between px-4 md:px-6 z-10">
              <div className="flex items-center gap-4">
                <h1 className="text-xl font-semibold text-foreground">
                  Restaurant Dashboard
                </h1>
              </div>

              <div className="flex items-center gap-4">
                {/* Notifications */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="relative hover:bg-[var(--bhamasha-primary-soft)]"
                    >
                      <Bell className="size-5" />
                      {notifications > 0 && (
                        <Badge
                          variant="destructive"
                          className="absolute -top-1 -right-1 size-5 flex items-center justify-center p-0 text-xs"
                        >
                          {notifications}
                        </Badge>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-80">
                    <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <div className="p-4 text-sm text-muted-foreground">
                      <p>Your food donation was picked up successfully!</p>
                      <p className="text-xs mt-1">2 hours ago</p>
                    </div>
                    <DropdownMenuSeparator />
                    <div className="p-4 text-sm text-muted-foreground">
                      <p>New impact update: 50 people fed this week</p>
                      <p className="text-xs mt-1">1 day ago</p>
                    </div>
                  </DropdownMenuContent>
                </DropdownMenu>

                {/* User Menu */}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 hover:bg-[var(--bhamasha-primary-soft)]"
                    >
                      <Avatar className="size-8">
                        <AvatarImage src="/images/hero-image.jpg" alt="Restaurant" />
                        <AvatarFallback>R</AvatarFallback>
                      </Avatar>
                      <span className="hidden md:inline-block font-medium">
                        Restaurant Name
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col">
                        <span>Restaurant Name</span>
                        <span className="text-xs text-muted-foreground font-normal">
                          restaurant@example.com
                        </span>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/restaurant/settings" className="flex items-center gap-2">
                        <User className="size-4" />
                        <span>Profile Settings</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/" className="flex items-center gap-2 text-destructive">
                        <LogOut className="size-4" />
                        <span>Sign Out</span>
                      </Link>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>

            {/* Page Content */}
            <main className="flex-1 overflow-y-auto p-4 md:p-6">
              {children}
            </main>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}
