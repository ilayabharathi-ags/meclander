import { StaggerTestimonials } from '@/components/ui/stagger-testimonials';
import ZoomSlider from '@/components/ui/zoom-slider';
import './campus-life-sections.css';
import './campus-canteen.css';
import { campusStudentQuotes } from './campus-student-quotes';
import { media } from './content';

const foodPhotos = [
  // Unsplash: Mario Raj (ysmeQt1dzcw), Zoshua Colah (3qHDm3IQCUs), Alaap D (Fv3uNhZVMJU).
  {name:"Chicken Biryani",id:'photo-1631515243349-e0cb75fb8d3a',alt:'Biryani rice with chicken and fragrant spices'},
  {name:"Masala Dosa",id:'photo-1743615467204-8fdaa85ff2db',alt:'Golden masala dosa served with chutneys and sambar'},
  {name:"South Indian Breakfast",id:'photo-1665660710687-b44c50751054',alt:'A South Indian breakfast spread with dosa and accompaniments'},
  {name:"Curry & Rice","id": "photo-1585937421612-70a008356fbe", "alt": "Indian curries served with rice", "source": "https://unsplash.com/photos/ZN-TT10kf4o"},
  {name:"Banana Leaf Meals","id": "photo-1625398407796-82650a8c135f", "alt": "South Indian meal served on a banana leaf", "source": "https://unsplash.com/photos/yCIcDyKm440"},
  {name:"Indian Feast","id": "photo-1728910156510-77488f19b152", "alt": "Sharing a spread of Indian dishes", "source": "https://unsplash.com/photos/DUOpUlw4uLY"},
  {name:"Samosas","id": "photo-1601050690597-df0568f70950", "alt": "Golden samosas with green chillies", "source": "https://unsplash.com/photos/8T9AVksyt7s"},
  {name:"Dosa & Chutneys","id": "photo-1668236543090-82eba5ee5976", "alt": "Crisp dosa with chutneys and sambar", "source": "https://unsplash.com/photos/5oF7d_hPJG4"},
  {name:"Dosa & Sambar","id": "photo-1694849789325-914b71ab4075", "alt": "Dosa served on a banana leaf with sambar", "source": "https://unsplash.com/photos/VIqcVqZ1uxM"},
  {name:"Flavours of India","id": "photo-1682862279256-b2a9e4f3d22c", "alt": "A colourful spread of Indian food", "source": "https://unsplash.com/photos/YNfDiSsuU_E"},
  {name:"Curry & Naan","id": "photo-1565557623262-b51c2513a641", "alt": "Curry served with naan bread", "source": "https://unsplash.com/photos/ZSukCSw5VV4"},
  {name:"Biryani","id": "photo-1589302168068-964664d93dc0", "alt": "Fragrant biryani with herbs", "source": "https://unsplash.com/photos/0j4bisyPo3M"},
  {name:"Creamy Curry","id": "photo-1606471191009-63994c53433b", "alt": "Creamy curry in a copper bowl", "source": "https://unsplash.com/photos/tG9eGRhaSXE"},
  {name:"Paneer Curry","id": "photo-1631452180539-96aca7d48617", "alt": "Paneer curry with rice and bread", "source": "https://unsplash.com/photos/gml9g1kRQcM"},
  {name:"Carrot Halwa","id": "photo-1517244683847-7456b63c5969", "alt": "Indian carrot dessert topped with nuts", "source": "https://unsplash.com/photos/Q5mPPGld5Zk"},
  {name:"Rice & Vegetable Sides","id": "photo-1588644525273-f37b60d78512", "alt": "Rice, curries and vegetable sides", "source": "https://unsplash.com/photos/5Q-7kgG7xbo"},
  {name:"Indian Thali","id": "photo-1559561724-732dbca7be1e", "alt": "An Indian thali with bread and rice", "source": "https://unsplash.com/photos/diFM5ohltS4"},
  {name:"Curry with Herbs","id": "photo-1618449840665-9ed506d73a34", "alt": "Curry garnished with herbs and lime", "source": "https://unsplash.com/photos/0wn-DdavPa4"},
  {name:"Clay Pot Biryani","id": "photo-1752673508949-f4aeeaef75f0", "alt": "Biryani in a clay pot with raita", "source": "https://unsplash.com/photos/tPI0nbTSMJY"},
  {name:"Dosa Platter","id": "photo-1743517894265-c86ab035adef", "alt": "Dosa with chutney on a banana leaf", "source": "https://unsplash.com/photos/zKmzgVixk_I"},
];

const foodSlides = foodPhotos.map(photo => ({
  src: `https://images.unsplash.com/${photo.id}?auto=format&fit=crop&w=1000&q=85`,
  title: photo.name,
  desc: photo.alt,
}));

const reviewSlides = [
  {
    title: 'Campus dining',
    desc: 'Between classes, stop by the canteen or café to eat and catch up with friends.',
    label: 'Canteen overview',
  },
  ...campusStudentQuotes.map(entry => ({
    title: entry.name,
    desc: `“${entry.quote}”`,
    label: entry.course,
    image: media.find(item => item.id === (entry.photo ?? entry.video))?.image,
  })),
];

export function CampusDiningSections() {
  return <div className="cl-page">
    <section id="canteen-dining" className="cl-section cl-canteen mec-wide-layout" aria-labelledby="cl-canteen-title">
      <div className="cl-heading-row"><div><h2 id="cl-canteen-title">Good food.<br /><em>Great company.</em></h2></div><p className="cl-heading-note">Canteen & café at MEC.<br />A little break. A lot to catch up on.</p></div>
      <div className="cl-canteen-layout">
        <ZoomSlider sliderData={foodSlides} scaleOnHover textOnHover size={1} easeScrollPercentage={100} />
      </div>
    </section>
    <section className="cl-section cl-plate-reviews mec-wide-layout mec-light-section" aria-labelledby="cl-plates-title">
      <div className="cl-heading-row">
        <h2 id="cl-plates-title">Campus life.<br /><em>In their words.</em></h2>
        <p className="cl-heading-note">Voices &amp; moments from MEC</p>
      </div>
      <StaggerTestimonials slides={reviewSlides} />
    </section>
  </div>;
}
