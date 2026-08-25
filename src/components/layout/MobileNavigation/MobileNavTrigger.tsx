"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { mainNav, categoryNav } from "@/config/navigation";
import { Icon } from "@/components/ui/Icon";

export default function MobileNavTrigger() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="md:hidden flex items-center justify-center w-10 h-10 rounded-full hover:bg-surface-container-low transition-colors"
        aria-label="Open menu"
        aria-expanded={open}
      >
        <Icon name="menu" className="text-on-surface" />
      </button>

      {open && (
        <div className="fixed inset-0 z-[60] md:hidden">
          <button
            type="button"
            aria-label="Close menu"
            className="absolute inset-0 bg-on-surface/40 backdrop-blur-sm"
            onClick={() => setOpen(false)}
          />
          <div className="absolute right-0 top-0 h-full w-[85%] max-w-[24rem] bg-surface-container-lowest shadow-2xl flex flex-col p-md gap-lg overflow-y-auto">
            <div className="flex justify-between items-center">
              <span className="font-headline text-headline-sm text-on-surface">Menu</span>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container transition-colors"
                aria-label="Close menu"
              >
                <Icon name="close" />
              </button>
            </div>

            <nav className="flex flex-col gap-1" aria-label="Primary mobile">
              {mainNav.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="font-label text-label-md text-on-surface py-3 px-2 rounded-lg hover:bg-surface-container-low hover:text-primary transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            <div className="flex flex-col gap-sm">
              <span className="font-label text-label-sm text-on-surface-variant uppercase tracking-wide">
                Categories
              </span>
              <div className="grid grid-cols-2 gap-sm">
                {categoryNav.map((c) => (
                  <Link
                    key={c.href}
                    href={c.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-xs bg-surface-container-low rounded-xl px-4 py-3 hover:bg-primary/10 hover:text-primary transition-colors font-label text-label-md"
                  >
                    {c.icon && <Icon name={c.icon} size={18} />}
                    {c.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/account"
              onClick={() => setOpen(false)}
              className="mt-auto bg-on-surface text-surface-container-lowest font-label text-label-md px-5 py-3 rounded-full hover:bg-primary transition-colors flex items-center justify-center gap-xs"
            >
              <Icon name="person" size={16} />
              Profile
            </Link>
          </div>
        </div>
      )}
    </>
  );
}
