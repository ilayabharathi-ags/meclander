import { sitePath } from '@/lib/site-path';
const bucket = 'https://www.madrascollege.ac.in/bucket/';
export type CampusMedia = { id: string; title: string; category: 'Campus' | 'Celebrations' | 'Sports' | 'Students'; image: string; video?: string };
export const media: CampusMedia[] = [
  { id: 'tour', title: 'Take a walk around MEC', category: 'Campus', image: sitePath('/hero-poster.webp'), video: bucket + 'popup-videos/campus-tour.mp4' },
  { id: 'pongal', title: 'Pongal, together', category: 'Celebrations', image: sitePath('/images/campus-media/pongal.webp'), video: bucket + 'popup-videos/pongal.mp4' },
  { id: 'madrascals', title: 'The Mad Rascals energy', category: 'Celebrations', image: sitePath('/images/campus-media/madrascals.webp'), video: bucket + 'popup-videos/madrascals.mp4' },
  { id: 'football', title: 'Staff vs students', category: 'Sports', image: sitePath('/images/campus-media/football.webp'), video: bucket + 'popup-videos/football.mp4' },
  { id: 'chess', title: 'Your next move', category: 'Sports', image: sitePath('/images/campus-media/chess.webp'), video: bucket + 'check-mate.mp4' },
  { id: 'student-life', title: 'A day in the life', category: 'Students', image: sitePath('/images/campus-media/student-life-one.webp'), video: bucket + 'popup-videos/student-life.mp4' },
  { id: 'students', title: 'Meet the students', category: 'Students', image: sitePath('/images/campus-media/our-student.webp'), video: bucket + 'our-student.mp4' },
  { id: 'slice', title: 'The little moments', category: 'Students', image: sitePath('/images/campus-media/slice-of-life.webp'), video: bucket + 'slice.mp4' },
  { id: 'bootcamp', title: 'Learning by doing', category: 'Campus', image: sitePath('/images/campus-media/boot-camp.webp'), video: bucket + 'bootcamp.mp4' },
  { id: 'community', title: 'Good company at MEC', category: 'Campus', image: sitePath('/hero-poster.webp') },
  { id: 'roadies', title: 'MEC Roadies', category: 'Celebrations', image: sitePath('/images/campus-media/roadies.webp'), video: bucket + 'popup-videos/roadies.mp4' },
];
export const clubs = [
  { name: 'Open Source', note: 'Build in the open.', detail: 'Share ideas, explore projects and learn with people who enjoy building things together.', topics: 'Collaborate / Contribute / Create' },
  { name: 'Competitive Coding', note: 'Enjoy a good challenge.', detail: 'Trade approaches, practise problem-solving and find your next coding challenge with like-minded peers.', topics: 'Logic / Algorithms / Problem-solving' },
  { name: 'Entrepreneurship', note: 'Start with “what if?”', detail: 'Find collaborators, talk through an idea and explore how a prototype could become something people use.', topics: 'Ideas / Prototypes / Possibilities' },
  { name: 'Cultural', note: 'Bring your own energy.', detail: 'Music, dance, drama and celebrations. Find a creative outlet and people who make it even more enjoyable.', topics: 'Music / Dance / Expression' },
  { name: 'Sports', note: 'Find your team.', detail: 'A friendly game, a shared goal and another reason to get outside. Make room for movement in your week.', topics: 'Teamwork / Movement / Play' },
  { name: 'Esports', note: 'Better with a squad.', detail: 'Connect through gaming, exchange strategies and enjoy the teamwork behind a good match.', topics: 'Gaming / Strategy / Community' },
];
export const support = [
  { title: 'Academic guidance & mentoring', text: 'Questions about your learning or next steps? Start with your faculty or connect with the college team to find the right person to speak with.', link: 'Talk to the team', href: '/contact-us#get-in-touch' },
  { title: 'Wellbeing & medical support', text: 'MEC lists round-the-clock medical support for hostel residents. Contact the college for current support arrangements and whom to approach on campus.', link: 'Ask about student wellbeing', href: '/contact-us#get-in-touch' },
  { title: 'Safety on campus', text: 'Learn about campus safety arrangements and ask the team about residential rules, visitor access and student concerns.', link: 'View campus security audit', href: 'https://www.madrascollege.ac.in/campus-security-audit.pdf' },
  { title: 'Accessibility & individual needs', text: 'Discuss any access, learning or accommodation requirements with the team before your visit so they can help you plan.', link: 'Discuss your requirements', href: '/contact-us#get-in-touch' },
];
