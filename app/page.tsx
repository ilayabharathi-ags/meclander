import { redirect } from 'next/navigation';
import { homePath } from '@/lib/site-path';

export default function IndexPage() {
  redirect(homePath);
}
