import { permanentRedirect } from 'next/navigation';
import { homePath } from '@/lib/site-path';

export default function DummyHomeRedirect() {
  permanentRedirect(homePath);
}
