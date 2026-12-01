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
import { ArrowRight, Menu, MoveRight, X } from 'lucide-react';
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
    title: 'Start Up',
    href: '/startup',
    description: '',
    items: [],
  },
  {
    title: 'Study Abroad',
    href: '/study-abroad',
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
                        <div className="grid grid-cols-[.9fr_1.1fr] bg-[#fbfaf5] text-[#11110f]">
                          <div className="flex min-h-64 flex-col justify-between bg-[#caff3d] p-6">
                            <div>
                              <p className="text-xs font-black uppercase tracking-[.16em]">{item.title}</p>
                              <p className="mt-3 text-sm leading-6 text-black/70">{item.description}</p>
                            </div>
                            <a className="flex items-center gap-2 text-xs font-black uppercase" href={sitePath("/contact-us?interest=Admissions")}>
                              Start your application <ArrowRight className="size-4" />
                            </a>
                          </div>
                          <div className="flex flex-col justify-center p-4">
                            {item.items?.map((subItem) => (
                              <NavigationMenuLink href={sitePath(subItem.href)} key={subItem.title} className="group flex justify-between rounded-none border-b border-black/10 px-3 py-4 font-bold">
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
          <a className="mec-apply-link" href={sitePath("/contact-us?interest=Admissions")}>Contact admissions <ArrowRight className="size-4" /></a>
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
            <a className="mec-mobile-apply" href={sitePath("/contact-us?interest=Admissions")} onClick={() => setOpen(false)}>Contact admissions <ArrowRight /></a>
          </div>
        )}
      </div>
    </header>
  );
}
