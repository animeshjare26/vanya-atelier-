import { CollectionItem, RunwayModel, ShowroomHotspot, GalleryItem, Testimonial, WhyChooseUsCard } from './types';

export const collectionsData: CollectionItem[] = [
  {
    id: 'women-couture',
    category: 'women',
    title: 'Bridal Sales & Rentals',
    subtitle: 'The Heritage Wedding Collection',
    description: 'An ethereal array of lehengas and hand-woven banarasi silk sarees available for both purchase and premium rental. Each garment is an authentic Indian heirloom, designed to write a chapter in your personal love story with heavy royal craftsmanship.',
    features: [
      '100% Authentic Hand-woven Zardozi embroidery',
      'Available for custom purchase or flexible rental',
      'Quality Assured premium silk and velvet fabrics',
      'Meticulously dry-cleaned and sanitized rentals'
    ],
    mainImage: '/images/indian_bride_hd_1783244685731.png',
    detailImage: '/images/indian_bridal_fabric_detail_1783245580266.png',
    embroideryDetails: 'Features our signature hand-drawn Nakshi work. Every rental and sale piece is rigorously inspected to ensure the intricate 450-hour embroidery remains flawless, authentic, and pristine.',
    fittings: 'Personalized fit: involves precise draping and padding adjustments to ensure our rental or purchased garments offer unparalleled posture comfort.'
  },
  {
    id: 'men-royal',
    category: 'men',
    title: 'Groom Sales & Rentals',
    subtitle: 'The Maharaja Sherwani Series',
    description: 'Impeccable structural silhouettes, raw silk Bandhgalas, and majestic royal sherwanis. Tailored for grooms who appreciate the pinnacle of traditional Indian clothing. Rent or buy to achieve the perfect royal look.',
    features: [
      'Premium Banarasi brocade and rich raw silk',
      'Purchase bespoke or rent our curated sizes',
      'Authentic gemstone and silver traditional buttons',
      'Guaranteed perfect fit with rental adjustments'
    ],
    mainImage: '/images/indian_groom_hd_1783244695408.png',
    detailImage: '/images/indian_groom_fabric_detail_1783245589927.png',
    embroideryDetails: 'Adorned with gold Dabka and miniature French knots. We assure the highest fabric quality, maintaining the integrity of our hand-polished gemstone buttons across all rentals and sales.',
    fittings: 'Bespoke tailoring with full-canvas structure, offering custom alterations even on our rental fleet for a flawless look.'
  },
  {
    id: 'kids-festive',
    category: 'kids',
    title: 'Kids Sales & Rentals',
    subtitle: 'Premium Festive Ethnic Wear',
    description: 'Miniature luxury ensembles that blend absolute comfort with royal Indian elegance. Kids grow fast, making our premium rental service the perfect choice for a majestic, hassle-free traditional festive look.',
    features: [
      '100% hypoallergenic skin-soft organic lining',
      'Cost-effective premium rentals for growing kids',
      'Authentic Indian traditional craftsmanship',
      'Zero-abrasion embroidery backing for comfort'
    ],
    mainImage: '/images/indian_kids_festive_wear_1783245599966.png',
    detailImage: '/images/kids_detail_embroidery_1783246038685.png',
    embroideryDetails: 'Every kids outfit, whether bought or rented, carries our strict Quality Assurance tag. We guarantee absolute comfort, premium fabric quality, and authentic Indian traditional styling.',
    fittings: 'Comfort-first silhouette with relaxed crotch patterns for boys kurtas and breathable elasticized lehenga skirts for girls.'
  }
];

export const runwayModels: RunwayModel[] = [
  {
    id: 'runway-1',
    name: 'Ananya Sharma',
    collection: 'Noor Jahan Couture',
    attire: 'Ethereal Rose Lehenga',
    image: '/images/runway_model_bride1_1783245966424.png',
    fabric: 'Organza & Italian Silk',
    craftsmanship: '300,000 Hand-woven Pearls'
  },
  {
    id: 'runway-2',
    name: 'Kabir Dev',
    collection: 'Maharaja Heritage',
    attire: 'Ivory Mughal Sherwani',
    image: '/images/runway_model_groom1_1783245976952.png',
    fabric: 'Banarasi Brocade Raw Silk',
    craftsmanship: 'Kashmiri Gold Tilla Stitching'
  },
  {
    id: 'runway-3',
    name: 'Aishwarya Sen',
    collection: 'Rajkumari Gowns',
    attire: 'Crimson Velvet Zardozi Lehenga',
    image: '/images/runway_model_bride2_1783245988863.png',
    fabric: 'Bespoke Micro-Velvet',
    craftsmanship: 'Genuine Silver Wire Embroidery'
  },
  {
    id: 'runway-4',
    name: 'Rohan Mehta',
    collection: 'Modern Groom Heritage',
    attire: 'Emerald Velvet Bandhgala',
    image: '/images/runway_model_groom2_1783245999506.png',
    fabric: 'Handmade Silk-Velvet Blend',
    craftsmanship: 'Tailored Satin Lapels & Gems'
  }
];

export const showroomHotspots: ShowroomHotspot[] = [
  {
    id: 'spot-bridal',
    title: 'Bridal Rental & Sales Suite',
    description: 'Our crown jewel, a private luxurious showroom displaying premium Indian lehengas. Brides enjoy personalized consultations to select the perfect fabric for rent or purchase.',
    coordinates: { x: 25, y: 35 },
    yaw: -1.2,
    pitch: 0.1,
    category: 'Women Collection',
    image: '/images/indian_rental_showroom_racks_1783245610167.png',
    details: [
      'Extensive racks of premium Indian lehengas for rent',
      'Quality assured fabrics and handloom silk swatches',
      'Professional hygiene and dry-cleaning assurance',
      'Exclusive viewing suite for bridal family members'
    ]
  },
  {
    id: 'spot-groom',
    title: 'The Maharaja Groom Lounge',
    description: 'A dark oak-paneled royal gentleman lounge with plush leather, showcasing sherwanis, swords, custom turbans, and single-malt consultation setups.',
    coordinates: { x: 75, y: 45 },
    yaw: 1.5,
    pitch: -0.1,
    category: 'Men Tailoring',
    image: '/images/gallery_groom_portrait_1783246027569.png',
    details: [
      'Master drapers specializing in traditional Rajasthani safas',
      'Custom silver buttons, gemstone cufflink design bar',
      'Heritage sword & mojari embroidery customization drawer',
      'Premium dark wood luxury fitting parlor'
    ]
  },
  {
    id: 'spot-jewelry',
    title: 'Quality Assurance Vault',
    description: 'An architectural glass vault glowing with gold details. Houses our highly exclusive collection of authentic fabrics, guaranteeing 100% quality on all our rental and sale items.',
    coordinates: { x: 50, y: 65 },
    yaw: 0.2,
    pitch: -0.4,
    category: 'Authentic Fabrics',
    image: '/images/indian_quality_assurance_tag_1783245619909.png',
    details: [
      'Certified authentic Banarasi and Kanjeevaram silks',
      'Rigorous multi-point quality inspection tags',
      'Handmade silk shawls with intricate handloom weaving',
      'Premium guarantee on all rented and purchased attires'
    ]
  }
];

export const lookbookGallery: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'The Palace Corridor Entrance',
    category: 'family',
    image: '/images/indian_wedding_pheras_1783244705558.png',
    size: 'large',
    tag: 'Udaipur Royal Wedding'
  },
  {
    id: 'gal-2',
    title: 'A Bride in Silent Prayer',
    category: 'women',
    image: '/images/gallery_bride_portrait_1783246017433.png',
    size: 'medium',
    tag: 'Bridal Portrait'
  },
  {
    id: 'gal-3',
    title: 'The Royal Sherwani Silhouette',
    category: 'men',
    image: '/images/gallery_groom_portrait_1783246027569.png',
    size: 'medium',
    tag: 'Maharajah Groom'
  },
  {
    id: 'gal-4',
    title: 'Gold Embellishments & Hand Crafts',
    category: 'women',
    image: '/images/indian_jewelry_detail_1783244714771.png',
    size: 'small',
    tag: 'Zardozi Mastery'
  },
  {
    id: 'gal-5',
    title: 'The Sacred Pheras Ceremony',
    category: 'family',
    image: '/images/runway_model_bride2_1783245988863.png',
    size: 'large',
    tag: 'Jaipur Palace Vows'
  },
  {
    id: 'gal-6',
    title: 'Premium Kids Ethnic Wear',
    category: 'kids',
    image: '/images/indian_kids_festive_wear_1783245599966.png',
    size: 'small',
    tag: 'Kids Sales & Rentals'
  }
];

export const whyChooseUsData: WhyChooseUsCard[] = [
  {
    id: 'why-1',
    title: 'Bespoke Karigari',
    description: 'We maintain our own private ateliers with over 300 fourth-generation master karigars specializing in authentic zardozi, dabka, and nakshi techniques.',
    accent: 'Gold Thread Handcraft'
  },
  {
    id: 'why-2',
    title: 'Exclusive Rare Fabrics',
    description: 'We source pure mulberry silks, custom Italian tulles, handloom Benarasi brocades, and micro-velvets woven exclusively for our brand label.',
    accent: 'Heritage Loom Weaves'
  },
  {
    id: 'why-3',
    title: 'Master Drape & Fit',
    description: 'Our proprietary canvas structural tailoring creates silhouettes that offer regal grandeur with lightweight, dynamic breathing comfort for hours.',
    accent: 'Bespoke Canvas Fit'
  },
  {
    id: 'why-4',
    title: 'Full Family Wardrobes',
    description: 'We custom-design perfectly color-harmonized collections across generations, creating highly photogenic, cohesive royal wedding lookbooks.',
    accent: 'Cohesive Family Styling'
  },
  {
    id: 'why-5',
    title: 'Private Lounge Experience',
    description: 'Our showrooms are intimate luxury sanctuaries. Each client is hosted in private fitting suites with individual couturiers and custom design boards.',
    accent: 'White-Glove Hospitality'
  },
  {
    id: 'why-6',
    title: 'Bespoke Customization',
    description: 'No two love stories are identical. We embroider custom wedding dates, hand-written family vows, or personal signatures discreetly into your garments.',
    accent: 'Personalized Monograms'
  }
];

export const testimonialsData: Testimonial[] = [
  {
    id: 'test-1',
    coupleName: 'Aditi & Raghav',
    location: 'Udaipur, India',
    quote: 'Walking down the courtyard, I felt like a modern-day queen. The embroidery was exceptionally detailed. Absolute luxury.',
    image: '/images/indian_wedding_pheras_1783244705558.png',
    clothingWear: 'Noor Jahan Red Lehenga',
    event: 'Palace Royal Vows'
  },
  {
    id: 'test-2',
    coupleName: 'Dev Saxena',
    location: 'London, UK',
    quote: 'The Maharaja Groom lounge accommodated 3 online sizing sessions. The canvas fitting was crisp and perfectly snug.',
    image: '/images/runway_model_groom2_1783245999506.png',
    clothingWear: 'Ivory Tilla Sherwani',
    event: 'Cathedral Wedding'
  },
  {
    id: 'test-3',
    coupleName: 'Priyanka Singhania',
    location: 'Jaipur, India',
    quote: 'Coordinated outfits for 3 generations! The pastel theme stood out marvelously in our official wedding portraits.',
    image: '/images/runway_model_bride1_1783245966424.png',
    clothingWear: 'Rose Gold Family Suite',
    event: 'Sunset Ceremony'
  },
  {
    id: 'test-4',
    coupleName: 'Aisha & Rohan',
    location: 'Dubai, UAE',
    quote: 'The sheer quality of the Zardozi work is unmatched. It caught the light perfectly during our evening reception.',
    image: '/images/indian_jewelry_detail_1783244714771.png',
    clothingWear: 'Custom Bridal Gown',
    event: 'Desert Reception'
  },
  {
    id: 'test-5',
    coupleName: 'Karan Malhotra',
    location: 'New York, USA',
    quote: 'Felt like absolute royalty. The fabric quality and the heritage craftsmanship speak for themselves.',
    image: '/images/gallery_groom_portrait_1783246027569.png',
    clothingWear: 'Emerald Velvet Bandhgala',
    event: 'Manhattan Gala'
  },
  {
    id: 'test-6',
    coupleName: 'Meera Rajput',
    location: 'Mumbai, India',
    quote: 'Vanya Atelier turned my dream wedding look into reality. The fitting was flawless right out of the box.',
    image: '/images/gallery_bride_portrait_1783246017433.png',
    clothingWear: 'Crimson Silk Lehenga',
    event: 'Grand Reception'
  },
  {
    id: 'test-7',
    coupleName: 'The Ahuja Family',
    location: 'Delhi, India',
    quote: 'We rented kids ethnic wear for the whole family. Premium quality and extremely comfortable for the little ones!',
    image: '/images/indian_kids_festive_wear_1783245599966.png',
    clothingWear: 'Festive Kids Collection',
    event: 'Sangeet Night'
  },
  {
    id: 'test-8',
    coupleName: 'Sanya & Kabir',
    location: 'Toronto, Canada',
    quote: 'The customer service is just as premium as their clothing. They truly care about your special day.',
    image: '/images/runway_model_bride2_1783245988863.png',
    clothingWear: 'Banarasi Brocade Silk',
    event: 'Winter Wedding'
  },
  {
    id: 'test-9',
    coupleName: 'Vikram Singh',
    location: 'Jodhpur, India',
    quote: 'The Maharaja Sherwani Series is a masterpiece. The silver buttons and intricate thread work are mind-blowing.',
    image: '/images/indian_groom_hd_1783244695408.png',
    clothingWear: 'Bespoke Royal Sherwani',
    event: 'Palace Wedding'
  },
  {
    id: 'test-10',
    coupleName: 'Neha Sharma',
    location: 'Sydney, Australia',
    quote: 'The rental process was so smooth! The lehenga arrived in pristine condition, smelling of fresh roses.',
    image: '/images/indian_bride_hd_1783244685731.png',
    clothingWear: 'Heritage Rental Lehenga',
    event: 'Beachfront Vows'
  },
  {
    id: 'test-11',
    coupleName: 'Arjun & Riya',
    location: 'Goa, India',
    quote: 'Lightweight, breathable, yet incredibly regal. We danced the entire night without feeling weighed down.',
    image: '/images/indian_wedding_pheras_1783244705558.png',
    clothingWear: 'Custom Linen Sherwani',
    event: 'Destination Wedding'
  },
  {
    id: 'test-12',
    coupleName: 'Fatima Ali',
    location: 'Kuala Lumpur, MY',
    quote: 'Every stitch tells a story. The craftsmanship is preserving authentic Indian heritage beautifully.',
    image: '/images/runway_model_bride1_1783245966424.png',
    clothingWear: 'Hand-woven Silk Saree',
    event: 'Traditional Nikah'
  }
];
