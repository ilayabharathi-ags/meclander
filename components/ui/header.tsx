'use client';

import Image from 'next/image';
import Link from 'next/link';
import { routePath, sitePath } from '@/lib/site-path';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { ArrowRight, Menu, MoveRight, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

const navigationItems = [
  {
    title: 'Programs',
    href: '/programs',
    description: 'Six future-focused engineering degrees built for the AI era.',
    items: [
      { title: 'Computer Science & Engineering', mobileLabel: 'CSE', href: '/programs/be-computer-science-engineering' },
      { title: 'Information Technology', mobileLabel: 'IT', href: '/programs/btech-information-technology-it' },
      { title: 'AI & Data Science', mobileLabel: 'AI+DS', href: '/programs/btech-artificial-intelligence-data-science-aids' },
      { title: 'AI & Machine Learning', mobileLabel: 'AI+ML', href: '/programs/be-computer-science-engineering-aiml' },
      { title: 'Cyber Security', mobileLabel: 'CyberSec', href: '/programs/be-computer-science-engineering-cyber-security' },
      { title: 'Computer Science & Business Systems', mobileLabel: 'CS+BS', href: '/programs/be-computer-science-business-systems-csbs' },
    ],
  },
  {
    title: 'About Us',
    href: '/about',
    description: '',
    items: [],
  },
  {
    title: 'Campus Life',
    href: '/campus-life',
    description: '',
    items: [],
  },
];

export function Header1() {
  const [isOpen, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const contactHref = sitePath('/contact-us');
  const isContactPage = pathname === '/contact-us' || pathname === contactHref;

  useEffect(() => {
    if (!isOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      setOpen(false);
      menuButton.current?.focus();
    };

    const desktop = window.matchMedia('(min-width: 1360px)');
    const closeOnDesktop = () => {
      if (desktop.matches) setOpen(false);
    };

    desktop.addEventListener('change', closeOnDesktop);
    window.addEventListener('keydown', closeOnEscape);
    return () => {
      desktop.removeEventListener('change', closeOnDesktop);
      window.removeEventListener('keydown', closeOnEscape);
    };
  }, [isOpen]);

  useEffect(() => {
    let frame = 0;

    const syncScroll = () => {
      frame = 0;
      setScrolled(window.scrollY > 72);
    };

    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(syncScroll);
    };

    frame = requestAnimationFrame(syncScroll);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      className="mec-header mec-wide-layout"
      data-visible={!scrolled || isOpen}
      data-scrolled={scrolled}
      data-menu-open={isOpen ? 'true' : undefined}
    >
      <div className="mec-header-inner mec-container">
        <Link className="mec-header-brand" href={routePath("/home")} prefetch={false} aria-label="Madras Engineering College home">
          <Image className="mec-logo-mark" src={sitePath("/mec-shield.png")} alt="" aria-hidden="true" width={73} height={100} unoptimized />
          <span className="mec-wordmark"><strong>Madras</strong><span>Engineering College</span></span>
        </Link>

        <div className="mec-desktop-nav hidden items-center min-[1360px]:flex">
          <NavigationMenu align="start">
            <NavigationMenuList className="justify-end gap-1">
              {navigationItems.map((item) => {
                const resolvedHref = sitePath(item.href);
                const isItemActive =
                  pathname === item.href ||
                  pathname === resolvedHref ||
                  (item.href === '/programs' && (pathname?.startsWith('/programs/') || pathname?.startsWith(resolvedHref + '/')));
                return (
                  <NavigationMenuItem key={item.title}>
                    {item.items.length === 0 ? (
                      <NavigationMenuLink
                        render={<Link href={routePath(item.href)} prefetch={false} />}
                        aria-current={isItemActive ? 'page' : undefined}
                        className="mec-nav-link"
                      >
                        {item.title}
                      </NavigationMenuLink>
                    ) : (
                      <>
                        <NavigationMenuTrigger
                          aria-current={isItemActive ? 'page' : undefined}
                          className="mec-nav-trigger"
                        >
                          {item.title}
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className="mec-nav-dropdown w-[31.25rem] p-0 outline-none">
                          <div className="grid grid-cols-[.9fr_1.1fr] bg-popover text-popover-foreground">
                            <div className="flex min-h-64 flex-col justify-between bg-primary p-6 text-primary-foreground">
                              <div>
                                <p className="uppercase">{item.title}</p>
                                <p className="mt-3">{item.description}</p>
                              </div>
                              <Link className="flex items-center gap-2 uppercase" href="/contact-us?interest=Admissions" prefetch={false}>
                                Start your application <ArrowRight className="size-4" />
                              </Link>
                            </div>
                            <div className="flex flex-col justify-center p-4">
                              {item.items?.map((subItem) => (
                                <NavigationMenuLink render={<Link href={routePath(subItem.href)} prefetch={false} />} key={subItem.title} className="group flex justify-between rounded-none border-b border-border px-3 py-4">
                                  <span>{subItem.title}</span><MoveRight className="size-4 transition-transform group-hover:translate-x-1" />
                                </NavigationMenuLink>
                              ))}
                            </div>
                          </div>
                        </NavigationMenuContent>
                      </>
                    )}
                  </NavigationMenuItem>
                );
              })}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="mec-header-actions">
          <Link
            className="mec-apply-link mec-contact-link"
            href="/contact-us"
            prefetch={false}
            aria-current={isContactPage ? 'page' : undefined}
          >
            Contact Us
          </Link>
          <span className="mec-apply-link">TNEA Code 1203</span>
          <Button
            ref={menuButton}
            variant="ghost"
            size="icon"
            className="mec-menu-button min-[1360px]:hidden"
            onClick={() => setOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
            aria-controls="mec-mobile-navigation"
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>
      </div>
      <div
        className="mec-mobile-backdrop min-[1360px]:hidden"
        aria-hidden="true"
        onClick={() => {
          setOpen(false);
          menuButton.current?.focus();
        }}
      />
      <nav
        id="mec-mobile-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen || undefined}
        inert={!isOpen || undefined}
        className="mec-mobile-menu min-[1360px]:hidden"
      >
        <div className="mec-mobile-drawer-top">
          <button
            type="button"
            className="mec-mobile-close"
            aria-label="Close navigation menu"
            onClick={() => {
              setOpen(false);
              menuButton.current?.focus();
            }}
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="mec-mobile-programs">
          {navigationItems[0].items.map((subItem) => {
            const href = sitePath(subItem.href);
            const isActive = pathname === subItem.href || pathname === href;
            return (
              <Link
                key={subItem.title}
                href={routePath(subItem.href)}
                prefetch={false}
                aria-current={isActive ? 'page' : undefined}
                onClick={() => setOpen(false)}
              >
                {subItem.mobileLabel}
              </Link>
            );
          })}
          <Link
            className="mec-mobile-apply-cta"
            href="/contact-us?interest=Admissions"
            prefetch={false}
            onClick={() => setOpen(false)}
          >
            Apply Now
          </Link>
        </div>
        <div className="mec-mobile-secondary">
          {navigationItems
            .filter((item) => item.items.length === 0)
            .map((item) => {
              const href = sitePath(item.href);
              const isActive = pathname === item.href || pathname === href;
              return (
                <Link
                  key={item.title}
                  href={routePath(item.href)}
                  prefetch={false}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={() => setOpen(false)}
                >
                  <span>{item.title}</span>
                  <ArrowRight className="mec-mobile-secondary-arrow" aria-hidden="true" />
                </Link>
              );
            })}
          <Link
            href="/contact-us"
            prefetch={false}
            aria-current={isContactPage ? 'page' : undefined}
            onClick={() => setOpen(false)}
          >
            <span>Contact Us</span>
            <ArrowRight className="mec-mobile-secondary-arrow" aria-hidden="true" />
          </Link>
        </div>
      </nav>
    </header>
  );
}
