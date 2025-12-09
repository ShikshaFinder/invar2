"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useSession, signOut } from "next-auth/react";
import { motion } from "framer-motion";
import {
  LayoutDashboard,
  DollarSign,
  Bell,
  LogOut,
  User,
  Heart,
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
    label: "Overview",
    href: "/dashboard/csr",
    icon: <LayoutDashboard className="size-5" />,
  },
  {
    label: "My Contributions",
    href: "/dashboard/csr/contributions",
    icon: <DollarSign className="size-5" />,
  },
  {
    label: "Impact Videos",
    href: "/dashboard/csr/impact",
    icon: <Heart className="size-5" />,
  },
  {
    label: "Profile",
    href: "/dashboard/csr/settings",
    icon: <User className="size-5" />,
  },
];

export default function CSRDashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, status } = useSession();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (status === "loading") return;

    if (status === "unauthenticated") {
      router.replace("/signin");
      return;
    }

    // Check if user has CSR role
    if (session?.user?.role !== "CSR") {
      router.replace("/dashboard");
      return;
    }

    // Redirect to setup if no CSR partner profile (unless already on setup page)
    if (!session?.user?.csrPartnerId && !pathname.includes("/setup")) {
      router.replace("/dashboard/csr/setup");
      return;
    }

    // Don't allow access to setup page if profile already exists
    if (session?.user?.csrPartnerId && pathname.includes("/setup")) {
      router.replace("/dashboard/csr");
      return;
    }

    // Set profile status
    setHasProfile(!!session?.user?.csrPartnerId);
    setLoading(false);
  }, [status, session, router]);

  const handleSignOut = async () => {
    await signOut({ callbackUrl: "/signin" });
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[var(--bhamasha-primary-vibrant)]"></div>
      </div>
    );
  }

  const userInitials =
    session?.user?.name
      ?.split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase() || "CS";

  return (
    <SidebarProvider open={sidebarOpen} setOpen={setSidebarOpen} animate={true}>
      <div className="flex h-screen w-full overflow-hidden">
        {/* Desktop Sidebar */}
        <DesktopSidebar className="hidden lg:flex">
          {({ open }: { open: boolean }) => (
            <div className="flex h-full flex-col">
              {/* Logo */}
              <div
                className={cn(
                  "flex h-16 items-center border-b px-6 transition-all duration-300",
                  !open && "px-4 justify-center"
                )}
              >
                <Link
                  href="/"
                  className={cn(
                    "flex items-center gap-3 overflow-hidden",
                    !open && "justify-center"
                  )}
                >
                  <Heart className="size-6 text-[var(--bhamasha-primary-vibrant)] flex-shrink-0" />
                  <motion.div
                    initial={false}
                    animate={{
                      width: open ? "auto" : 0,
                      opacity: open ? 1 : 0,
                    }}
                    transition={{ duration: 0.3, ease: "easeInOut" }}
                    className="flex items-center gap-2 overflow-hidden whitespace-nowrap"
                  >
                    <span className="text-xl font-bold">Bhamasha</span>
                    <Badge variant="secondary">CSR</Badge>
                  </motion.div>
                </Link>
              </div>

              {/* Navigation */}
              <nav
                className={cn(
                  "flex-1 space-y-1 overflow-y-auto px-3 py-4",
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

              {/* User Profile */}
              <div
                className={cn(
                  "border-t p-4 transition-all duration-300",
                  !open && "px-3"
                )}
              >
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button
                      variant="ghost"
                      className={cn(
                        "w-full justify-start gap-3 px-2",
                        !open && "justify-center px-0"
                      )}
                    >
                      <Avatar className="size-8 flex-shrink-0">
                        <AvatarImage src={session?.user?.image || undefined} />
                        <AvatarFallback className="bg-[var(--bhamasha-primary-vibrant)] text-white">
                          {userInitials}
                        </AvatarFallback>
                      </Avatar>
                      {open && (
                        <div className="flex flex-col items-start text-sm">
                          <span className="font-medium">
                            {session?.user?.name || "CSR Partner"}
                          </span>
                          <span className="text-xs text-muted-foreground">
                            {session?.user?.email}
                          </span>
                        </div>
                      )}
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-56">
                    <DropdownMenuLabel>My Account</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/dashboard/csr/settings">
                        <User className="mr-2 size-4" />
                        Profile Settings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut}>
                      <LogOut className="mr-2 size-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </div>
            </div>
          )}
        </DesktopSidebar>{" "}
        {/* Mobile Sidebar */}
        <MobileSidebar className="lg:hidden">
          <div className="flex h-full flex-col">
            {/* Logo */}
            <div className="flex h-16 items-center border-b px-6">
              <Link
                href="/"
                className="flex items-center gap-2"
                onClick={() => setSidebarOpen(false)}
              >
                <Heart className="size-6 text-[var(--bhamasha-primary-vibrant)]" />
                <span className="text-xl font-bold">Bhamasha</span>
              </Link>
              <Badge variant="secondary" className="ml-auto">
                CSR
              </Badge>
            </div>

            {/* Navigation */}
            <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-4">
              {navigationItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <div key={item.href} onClick={() => setSidebarOpen(false)}>
                    <SidebarLink
                      link={item}
                      className={cn(
                        "rounded-lg transition-all duration-200",
                        isActive
                          ? "bg-gradient-to-r from-[var(--bhamasha-primary-vibrant)] to-[var(--bhamasha-blue)] text-white shadow-md"
                          : "text-muted-foreground hover:bg-[var(--bhamasha-primary-soft)] hover:text-foreground"
                      )}
                    />
                  </div>
                );
              })}
            </nav>

            {/* User Profile */}
            <div className="border-t p-4">
              <div className="flex items-center gap-3 px-2 py-2">
                <Avatar className="size-8">
                  <AvatarImage src={session?.user?.image || undefined} />
                  <AvatarFallback className="bg-[var(--bhamasha-primary-vibrant)] text-white">
                    {userInitials}
                  </AvatarFallback>
                </Avatar>
                <div className="flex flex-col items-start text-sm">
                  <span className="font-medium">
                    {session?.user?.name || "CSR Partner"}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    {session?.user?.email}
                  </span>
                </div>
              </div>
              <Button
                variant="outline"
                className="w-full mt-2"
                onClick={handleSignOut}
              >
                <LogOut className="mr-2 size-4" />
                Sign Out
              </Button>
            </div>
          </div>
        </MobileSidebar>
        {/* Main Content */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header */}
          <header className="h-16 border-b bg-white/80 backdrop-blur-sm flex items-center justify-between px-6 z-10">
            <div className="flex items-center gap-4">
              <h1 className="text-xl font-semibold text-foreground">
                CSR Partner Dashboard
              </h1>
            </div>
          </header>

          {/* Main Content Area */}
          <main className="flex-1 overflow-y-auto p-6">
            <div className="container mx-auto">{children}</div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
