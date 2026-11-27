"use client";

import React, { useState, useEffect, useCallback } from "react";
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetClose } from "@/components/ui/sheet";
import { NavigationMenu, NavigationMenuItem, NavigationMenuLink, NavigationMenuList } from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Menu, X, ArrowUpRight, Sparkles } from "lucide-react";
import { motion } from "motion/react";

export type NavigationSection = {
  title: string;
  href: string;
  isActive?: boolean;
};

type HeaderProps = {
  navigationData: NavigationSection[];
  className?: string;
};

const CollaborateButton = ({ className }: { className?: string }) => (
  <Button
    asChild
    className={cn(
      "relative text-sm font-semibold rounded-md h-10 px-5 group transition-colors bg-blue-700 hover:bg-blue-800 text-white shadow-sm",
      className
    )}
  >
    <a href="/contact" className="flex items-center gap-2">
      <span>Get a Quote</span>
      <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
    </a>
  </Button>
);

export default function Header({ navigationData, className }: HeaderProps) {
  const [sticky, setSticky] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = useCallback(() => {
    setSticky(window.scrollY >= 50);
  }, []);

  const handleResize = useCallback(() => {
    if (window.innerWidth >= 768) setIsOpen(false);
  }, []);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, [handleScroll, handleResize]);

  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className={cn(
        "inset-x-0 z-50 px-4 flex items-center justify-center sticky top-0 transition-all duration-300",
        sticky ? "py-2.5 bg-slate-950/95 border-b border-slate-800 shadow-lg" : "py-4 bg-transparent",
        className
      )}
    >
      <div className="w-full max-w-7xl flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <a href="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full border border-slate-700 p-0.5 bg-slate-900 shadow-inner flex items-center justify-center overflow-hidden">
            <img
              src="/assets/logo-emblem.jpg"
              alt="Blue Sky Stones"
              className="w-full h-full object-cover rounded-full"
              onError={(e) => {
                (e.currentTarget as HTMLElement).style.display = 'none';
              }}
            />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold tracking-tight text-white leading-tight font-serif">
              BLUE SKY STONES
            </span>
            <span className="text-[10px] uppercase tracking-widest text-slate-400 font-semibold">
              Granite & Monuments
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden lg:flex items-center">
          <NavigationMenu className="bg-slate-900/80 border border-slate-800 px-2 py-1 rounded-md shadow-md">
            <NavigationMenuList className="flex gap-1">
              {navigationData.map((navItem) => (
                <NavigationMenuItem key={navItem.title}>
                  <NavigationMenuLink
                    href={navItem.href}
                    className={cn(
                      "px-3.5 py-1.5 text-sm font-medium rounded-md transition-colors",
                      navItem.isActive
                        ? "bg-blue-700 text-white font-semibold shadow-xs"
                        : "text-slate-300 hover:text-white hover:bg-slate-800"
                    )}
                  >
                    {navItem.title}
                  </NavigationMenuLink>
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </nav>

        {/* Action Button & Mobile Menu */}
        <div className="flex items-center gap-3">
          <CollaborateButton className="hidden sm:inline-flex" />

          {/* Mobile hamburger */}
          <div className="lg:hidden">
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full border-white/20 bg-slate-900/70 text-white hover:bg-white/10"
                  aria-label="Toggle navigation menu"
                >
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="bg-slate-950 border-l border-white/10 text-white p-6">
                <div className="flex items-center justify-between pb-6 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <img
                      src="/assets/logo-emblem.jpg"
                      alt="Logo"
                      className="w-8 h-8 rounded-full border border-amber-400/30"
                    />
                    <span className="font-bold text-white tracking-wide">BLUE SKY STONES</span>
                  </div>
                  <SheetClose asChild>
                    <Button variant="ghost" size="icon" className="text-slate-400 hover:text-white">
                      <X className="w-5 h-5" />
                    </Button>
                  </SheetClose>
                </div>

                <div className="py-6 flex flex-col gap-2">
                  <SheetTitle className="sr-only">Mobile Navigation</SheetTitle>
                  {navigationData.map((item) => (
                    <a
                      key={item.title}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className={cn(
                        "px-4 py-3 rounded-lg text-base font-medium transition-colors",
                        item.isActive
                          ? "bg-amber-400/15 text-amber-300 font-semibold"
                          : "text-slate-300 hover:text-white hover:bg-white/5"
                      )}
                    >
                      {item.title}
                    </a>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10">
                  <CollaborateButton className="w-full justify-center" />
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.header>
  );
}
