'use client';
import { usePathname } from 'next/navigation';
export default function InteriorNav(){const path=usePathname();return <nav className="page-nav" aria-label="Page navigation">{[['Home','/home'],['Programs','/programs'],['About','/about'],['Contact','/contact-us']].map(([label,url])=><a key={url} href={url} aria-current={path===url?'page':undefined}>{label}</a>)}</nav>}
