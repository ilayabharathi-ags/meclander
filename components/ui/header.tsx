'use client';

import { Button } from '@/components/ui/button';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { ArrowRight, Menu, MoveRight, Phone, X } from 'lucide-react';
import { useState } from 'react';

const navigationItems = [
  {
    title: 'About',
    href: '#about',
    description: '',
    items: [],
  },
  {
    title: 'Programs',
    description: 'Six future-focused engineering degrees built for the AI era.',
    items: [
      { title: 'Computer Science & Engineering', href: '#programs' },
      { title: 'Information Technology', href: '#programs' },
      { title: 'AI & Data Science', href: '#programs' },
      { title: 'AI & Machine Learning', href: '#programs' },
      { title: 'Cyber Security', href: '#programs' },
      { title: 'Computer Science & Business Systems', href: '#programs' },
    ],
  },
  {
    title: 'Placements',
    description: 'Explore career outcomes, internships and global opportunities at MEC.',
    items: [
      { title: 'Employability Readiness Program', href: '#employability-readiness' },
      { title: 'Placement Guarantee Program', href: '#placement-guarantee' },
      { title: 'Internships', href: '#internships' },
      { title: 'Study Abroad', href: '#study-abroad' },
    ],
  },
  {
    title: 'Startup++',
    href: '#startups',
    description: '',
    items: [],
  },
  {
    title: 'Life @ MEC',
    href: '#campus',
    description: '',
    items: [],
  },
  {
    title: 'Admissions',
    description: 'Everything students and parents need for the 2026 intake.',
    items: [
      { title: 'Admission Process', href: '#apply' },
      { title: 'Eligibility', href: '#eligibility' },
      { title: 'Fees', href: '#fees' },
      { title: 'Scholarships', href: '#scholarships' },
      { title: 'FAQs', href: '#faq' },
    ],
  },
  {
    title: 'Hire from MEC',
    href: '#hire',
    description: '',
    items: [],
  },
];

export function Header1() {
  const [isOpen, setOpen] = useState(false);

  return (
    <header className="mec-header">
      <div className="mec-announcement">
        <span>2026 admissions now open</span>
        <span aria-hidden="true">•</span>
        <strong>TNEA Code 1203</strong>
      </div>

      <div className="mec-header-inner shell">
        <a className="mec-header-brand" href="#top" aria-label="Madras Engineering College home">
          <img className="mec-logo-mark" src="/mec-shield.png" alt="" aria-hidden="true" />
          <span className="mec-wordmark"><strong>Madras</strong><span>Engineering College</span></span>
        </a>

        <div className="mec-desktop-nav hidden items-center min-[1360px]:flex">
          <NavigationMenu align="start">
            <NavigationMenuList className="justify-end gap-1">
              {navigationItems.map((item) => (
                <NavigationMenuItem key={item.title}>
                  {item.href ? (
                    <NavigationMenuLink href={item.href} className="mec-nav-link">
                      {item.title}
                    </NavigationMenuLink>
                  ) : (
                    <>
                      <NavigationMenuTrigger className="mec-nav-trigger">{item.title}</NavigationMenuTrigger>
                      <NavigationMenuContent className="w-[500px] p-0">
                        <div className="grid grid-cols-[.9fr_1.1fr] bg-[#fbfaf5] text-[#11110f]">
                          <div className="flex min-h-64 flex-col justify-between bg-[#caff3d] p-6">
                            <div>
                              <p className="text-xs font-black uppercase tracking-[.16em]">{item.title}</p>
                              <p className="mt-3 text-sm leading-6 text-black/70">{item.description}</p>
                            </div>
                            <a className="flex items-center gap-2 text-xs font-black uppercase" href="#apply">
                              Start your application <ArrowRight className="size-4" />
                            </a>
                          </div>
                          <div className="flex flex-col justify-center p-4">
                            {item.items?.map((subItem) => (
                              <NavigationMenuLink href={subItem.href} key={subItem.title} className="group flex justify-between rounded-none border-b border-black/10 px-3 py-4 font-bold">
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
          <a className="mec-call-link" href="tel:+917002080020"><Phone className="size-4" /> <span>+91 70020 80020</span></a>
          <a className="mec-apply-link" href="#apply">Apply now <ArrowRight className="size-4" /></a>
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
                {item.href ? <a href={item.href} onClick={() => setOpen(false)}>{item.title}<MoveRight /></a> : <>
                  <p>{item.title}</p>
                  {item.items?.map((subItem) => <a key={subItem.title} href={subItem.href} onClick={() => setOpen(false)}>{subItem.title}<MoveRight /></a>)}
                </>}
              </div>
            ))}
            <a className="mec-mobile-apply" href="#apply" onClick={() => setOpen(false)}>Apply for 2026 <ArrowRight /></a>
          </div>
        )}
      </div>
    </header>
  );
}
