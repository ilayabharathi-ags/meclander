'use client';
import { ArrowRight } from 'lucide-react';
import { sitePath } from '@/lib/site-path';
import { useState } from 'react';
import { useSearchParams } from 'next/navigation';
export default function ContactEnquiry(){const [message,setMessage]=useState('');const searchParams=useSearchParams();const program=searchParams.get('interest')?.slice(0,150);return <form className="enquiry-panel" onSubmit={e=>{e.preventDefault();const data=new FormData(e.currentTarget);setMessage(`Hello MEC, my name is ${data.get('name')}. I am interested in ${data.get('interest')}.\nEmail: ${data.get('email')}\n${data.get('message')}`)}}>
<div className="enquiry-heading"><span className="tag">Your enquiry</span><h2>What’s on your mind?</h2><p>Tell us a little about what you’re looking for.</p></div>
<div className="form-grid"><label>Your name<input name="name" autoComplete="name" required maxLength={100} placeholder="Full name" /></label><label>Email address<input name="email" type="email" autoComplete="email" required placeholder="you@example.com" /></label><label className="form-full">I’d like to know about<select name="interest" key={program || "general"} defaultValue={program || "Programs"}>{program&&<option value={program}>{program}</option>}<option>Programs</option><option>Admissions</option><option>Campus visits</option><option>Industry collaboration</option></select></label><label className="form-full">Your message<textarea name="message" required rows={4} maxLength={2000} placeholder="Tell us how we can help." /></label></div>
<button type="submit" className="enquiry-submit">Prepare enquiry <ArrowRight aria-hidden="true" /></button><p className="enquiry-help">Prepare your message, then send it through WhatsApp.</p>
{message&&<div className="enquiry-preview" role="status"><p className="mb-4 whitespace-pre-wrap">{message}</p><a className="underline" href={sitePath(`https://wa.me/917002080020?text=${encodeURIComponent(message)}`)} target="_blank" rel="noreferrer">Continue to WhatsApp <ArrowRight aria-hidden="true" /></a></div>}
</form>}
