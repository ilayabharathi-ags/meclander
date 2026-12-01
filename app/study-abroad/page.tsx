import StudyAbroad from '@/components/study-abroad/study-abroad';
import StudyTestimonials from '@/components/study-abroad/study-testimonials';
import { Feature } from '@/components/ui/feature';

export const metadata = {
 title: 'Study Abroad | Madras Engineering College',
 description: 'Explore international higher studies, compare destinations and plan your next chapter with MEC.',
};
export default function Page() { return <><StudyAbroad /><StudyTestimonials /><Feature /></>; }
