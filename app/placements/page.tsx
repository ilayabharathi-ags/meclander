import { permanentRedirect } from 'next/navigation';

export default function PlacementsRedirect() {
  permanentRedirect('/about');
}
