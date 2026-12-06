'use client';

import { sitePath } from '@/lib/site-path';
import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { ArrowRight, ArrowUpRight, Menu, MoveRight, X } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useState } from 'react';

const navigationItems = [
  {
    title: 'Programs',
    href: '/programs',
    description: 'Six future-focused engineering degrees built for the AI era.',
    items: [
      { title: 'Computer Science & Engineering', href: '/programs/be-computer-science-engineering' },
      { title: 'Information Technology', href: '/programs/btech-information-technology-it' },
      { title: 'AI & Data Science', href: '/programs/btech-artificial-intelligence-data-science-aids' },
      { title: 'AI & Machine Learning', href: '/programs/be-computer-science-engineering-aiml' },
      { title: 'Cyber Security', href: '/programs/be-computer-science-engineering-cyber-security' },
      { title: 'Computer Science & Business Systems', href: '/programs/be-computer-science-business-systems-csbs' },
    ],
  },
  {
    title: 'Placements',
    href: '/placements',
    description: '',
    items: [],
  },
  {
    title: 'Build Your Startup',
    href: '/startup',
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
  const pathname = usePathname();
  const contactHref = sitePath('/contact-us');
  const isContactPage = pathname === '/contact-us' || pathname === contactHref;

  return (
    <header className="mec-header">
      <div className="mec-header-inner shell">
        <a className="mec-header-brand" href={sitePath("/home")} aria-label="Madras Engineering College home">
          <img className="mec-logo-mark" src={sitePath("/mec-shield.png")} alt="" aria-hidden="true" />
          <span className="mec-wordmark"><strong>Madras</strong><span>Engineering College</span></span>
        </a>

        <div className="mec-desktop-nav hidden items-center min-[1360px]:flex">
          <NavigationMenu align="start">
            <NavigationMenuList className="justify-end gap-1">
              {navigationItems.map((item) => (
                <NavigationMenuItem key={item.title}>
                  {item.items.length === 0 ? (
                    <NavigationMenuLink href={sitePath(item.href)} className="mec-nav-link">
                      {item.title}
                    </NavigationMenuLink>
                  ) : (
                    <>
                      <NavigationMenuTrigger className="mec-nav-trigger">{item.title}</NavigationMenuTrigger>
                      <NavigationMenuContent className="mec-nav-dropdown w-[500px] p-0 outline-none">
                        <div className="grid grid-cols-[.9fr_1.1fr] bg-popover text-popover-foreground">
                          <div className="flex min-h-64 flex-col justify-between bg-primary p-6 text-primary-foreground">
                            <div>
                              <p className="uppercase">{item.title}</p>
                              <p className="mt-3">{item.description}</p>
                            </div>
                            <a className="flex items-center gap-2 uppercase" href={sitePath("/contact-us?interest=Admissions")}>
                              Start your application <ArrowRight className="size-4" />
                            </a>
                          </div>
                          <div className="flex flex-col justify-center p-4">
                            {item.items?.map((subItem) => (
                              <NavigationMenuLink href={sitePath(subItem.href)} key={subItem.title} className="group flex justify-between rounded-none border-b border-border px-3 py-4">
                                <span>{subItem.title}</span><MoveRight className="size-4 transition-transform group-hover:translate-x-1" />
                              </NavigationMenuLink>
                            ))}
                          </div>
                        </div>
                      </NavigationMenuContent>
                    </>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        <div className="mec-header-actions">
          <a
            className="mec-apply-link mec-contact-link"
            href={contactHref}
            aria-current={isContactPage ? 'page' : undefined}
          >
            Contact Us <ArrowUpRight data-icon-size="small" aria-hidden="true" />
          </a>
          <span className="mec-apply-link">TNEA Code 1203</span>
          <Button
            variant="ghost"
            size="icon"
            className="mec-menu-button min-[1360px]:hidden"
            onClick={() => setOpen(!isOpen)}
            aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </Button>
        </div>

        {isOpen && (
          <div className="mec-mobile-menu min-[1360px]:hidden">
            {navigationItems.map((item) => (
              <div className="mec-mobile-group" key={item.title}>
                {item.items.length === 0 ? <a href={sitePath(item.href)} onClick={() => setOpen(false)}>{item.title}<MoveRight /></a> : <>
                  <p>{item.title}</p>
                  {item.items?.map((subItem) => <a key={subItem.title} href={sitePath(subItem.href)} onClick={() => setOpen(false)}>{subItem.title}<MoveRight /></a>)}
                </>}
              </div>
            ))}
            <a
              className="mec-mobile-apply mec-mobile-contact"
              href={contactHref}
              aria-current={isContactPage ? 'page' : undefined}
              onClick={() => setOpen(false)}
            >
              <span>Contact Us</span>
              <ArrowUpRight data-icon-size="small" aria-hidden="true" />
            </a>
            <span className="mec-mobile-apply">TNEA Code 1203</span>
          </div>
        )}
      </div>
    </header>
  );
}
