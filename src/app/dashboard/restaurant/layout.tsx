"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { motion } from "framer-motion";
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
  SidebarProvider,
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
    icon: <LayoutDashboard className="size-6" />,
  },
  {
    label: "Upload Food",
    href: "/dashboard/restaurant/upload",
    icon: <Upload className="size-6" />,
  },
  {
    label: "Donation History",
    href: "/dashboard/restaurant/history",
    icon: <History className="size-6" />,
  },
  {
    label: "Impact Feed",
    href: "/dashboard/restaurant/impact",
    icon: <Heart className="size-6" />,
  },
  {
    label: "Earnings",
    href: "/dashboard/restaurant/earnings",
    icon: <DollarSign className="size-6" />,
  },
  {
    label: "Settings",
    href: "/dashboard/restaurant/settings",
    icon: <Settings className="size-6" />,
  },
];

export default function RestaurantDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [notifications] = useState(3);
  const [isRedirecting, setIsRedirecting] = useState(false);

  const { data: session, status } = useSession();

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      console.log("[Layout] Unauthenticated, redirecting to signin");
      setIsRedirecting(true);
      router.replace("/signin");
      return;
    }

    const role = session?.user?.role;

    console.log("[Layout] Session data:", {
      role,
      restaurantId: session?.user?.restaurantId,
      pathname,
    });

    // If role is explicitly not RESTAURANT, redirect to admin
    if (role && role !== "RESTAURANT") {
      console.log(
        "[Layout] Non-restaurant role detected, redirecting to admin"
      );
      setIsRedirecting(true);
      router.replace("/dashboard/admin");
      return;
    }

    // If role is undefined (shouldn't happen but be defensive)
    if (!role) {
      console.log("[Layout] Role is undefined, signing out");
      setIsRedirecting(true);
      router.replace("/signin");
      return;
    }

    // Check if restaurant profile exists (except on setup page)
    if (
      role === "RESTAURANT" &&
      !session?.user?.restaurantId &&
      pathname !== "/dashboard/restaurant/setup"
    ) {
      console.log("[Layout] No restaurant profile, redirecting to setup");
      setIsRedirecting(true);
      router.replace("/dashboard/restaurant/setup");
    }
  }, [status, session, router, pathname]);

  if (status === "loading" || isRedirecting) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-sm text-muted-foreground">
          {status === "loading"
            ? "Checking authentication..."
            : "Redirecting..."}
        </p>
      </div>
    );
  }

  // Extra safety check - should never reach here if redirects work
  if (!session || session.user?.role !== "RESTAURANT") {
    console.log("[Layout] Safety check failed, returning null");
    return null;
  }

  const restaurantName = session.user?.name || "Restaurant";
  const restaurantEmail = session.user?.email || "restaurant@example.com";
  const avatarLetter = restaurantName.charAt(0).toUpperCase();

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--bhamasha-primary-soft)] via-white to-[var(--bhamasha-blue-soft)]">
      <SidebarProvider>
        <div className="flex h-screen w-full">
          <DesktopSidebar className="border-r border-border/40 bg-white/80 backdrop-blur-sm">
            {({ open }: { open: boolean }) => (
              <div className="flex flex-col h-full">
                <div
                  className={cn(
                    "p-6 border-b border-border/40 transition-all duration-300 flex items-center",
                    !open && "px-4 py-6 justify-center"
                  )}
                >
                  <Link
                    href="/dashboard/restaurant"
                    className={cn(
                      "flex items-center gap-3 overflow-hidden",
                      !open && "justify-center"
                    )}
                  >
                    <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] flex items-center justify-center flex-shrink-0">
                      <Heart className="size-6 text-white" />
                    </div>
                    <motion.div
                      initial={false}
                      animate={{
                        width: open ? "auto" : 0,
                        opacity: open ? 1 : 0,
                      }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="flex flex-col overflow-hidden whitespace-nowrap"
                    >
                      <span className="font-bold text-lg text-foreground">
                        Bhamasha
                      </span>
                      <span className="text-xs text-muted-foreground">
                        Restaurant Portal
                      </span>
                    </motion.div>
                  </Link>
                </div>

                <nav
                  className={cn(
                    "flex-1 p-4 space-y-2 overflow-y-auto overflow-x-hidden",
                    !open && "px-0 py-4 flex flex-col items-center"
                  )}
                >
                  {navigationItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                      <SidebarLink
                        key={item.href}
                        link={item}
                        className={cn(
                          "rounded-lg transition-all duration-200",
                          !open && "!justify-center !px-3 w-fit",
                          isActive
                            ? "bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] text-white shadow-md"
                            : "text-muted-foreground hover:bg-[var(--bhamasha-primary-soft)] hover:text-foreground"
                        )}
                      />
                    );
                  })}
                </nav>

                <div
                  className={cn(
                    "p-4 border-t border-border/40 transition-all duration-300",
                    !open && "px-0 flex items-center justify-center"
                  )}
                >
                  <Link
                    href="/"
                    className={cn(
                      "flex items-center gap-3 text-sm text-muted-foreground hover:text-foreground transition-colors overflow-hidden py-2",
                      !open && "!justify-center !px-3 w-fit"
                    )}
                    title={!open ? "Back to Home" : undefined}
                  >
                    <LogOut className="size-6 flex-shrink-0" />
                    <motion.span
                      initial={false}
                      animate={{
                        width: open ? "auto" : 0,
                        opacity: open ? 1 : 0,
                      }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="whitespace-nowrap overflow-hidden"
                    >
                      Back to Home
                    </motion.span>
                  </Link>
                </div>
              </div>
            )}
          </DesktopSidebar>

          <MobileSidebar>
            <div className="flex flex-col h-full p-6">
              <div className="mb-8">
                <Link
                  href="/dashboard/restaurant"
                  className="flex items-center gap-2"
                >
                  <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] flex items-center justify-center">
                    <Heart className="size-5 text-white" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-bold text-lg text-foreground">
                      Bhamasha
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Restaurant Portal
                    </span>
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

          <div className="flex-1 flex flex-col overflow-hidden">
            <header className="h-16 border-b border-border/40 bg-white/80 backdrop-blur-sm flex items-center justify-between px-4 md:px-6 z-10">
              <div className="flex items-center gap-4">
                <h1 className="text-xl font-semibold text-foreground">
                  Restaurant Dashboard
                </h1>
              </div>

              <div className="flex items-center gap-4">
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

                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className="flex items-center gap-2 hover:bg-[var(--bhamasha-primary-soft)]"
                    >
                      <Avatar className="size-8">
                        <AvatarImage
                          src="/images/hero-image.jpg"
                          alt={restaurantName}
                        />
                        <AvatarFallback>{avatarLetter}</AvatarFallback>
                      </Avatar>
                      <span className="hidden md:inline-block font-medium">
                        {restaurantName}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>
                      <div className="flex flex-col">
                        <span>{restaurantName}</span>
                        <span className="text-xs text-muted-foreground font-normal">
                          {restaurantEmail}
                        </span>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link
                        href="/dashboard/restaurant/settings"
                        className="flex items-center gap-2"
                      >
                        <User className="size-4" />
                        <span>Profile Settings</span>
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem
                      onClick={() => signOut({ callbackUrl: "/" })}
                      className="text-destructive flex items-center gap-2 cursor-pointer"
                    >
                      <LogOut className="size-4" />
                      <span>Sign Out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </header>

            <main className="flex-1 overflow-y-auto p-4 md:p-6">
              {children}
            </main>
          </div>
        </div>
      </SidebarProvider>
    </div>
  );
}
