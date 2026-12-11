import { redirect } from 'next/navigation';
import { homePath } from '@/lib/site-path';
import HomePage from './home/page';

export default function IndexPage() {
  if (homePath === '/') return <HomePage />;

  redirect(homePath);
}
