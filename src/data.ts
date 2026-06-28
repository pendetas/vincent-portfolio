import { Project, SkillGroup, Education } from "./types";

import residentialHospitalityLivingRoomImg from "./assets/images/residential-hospitality-living-room.png";
import residentialHospitalityApartmentImg from "./assets/images/residential-hospitality-apartment.png";
import personalProjectLivingKitchenImg from "./assets/images/personal-project-living-kitchen.png";
import personalProjectKitchenImg from "./assets/images/personal-project-kitchen.png";
import freelanceProjectFashionStudioDisplayImg from "./assets/images/freelance-project-fashion-studio-display.png";
import freelanceProjectFashionStudioStorageImg from "./assets/images/freelance-project-fashion-studio-storage.png";
import workspaceProjectLoungeImg from "./assets/images/workspace-project-lounge.png";
import workspaceProjectReceptionImg from "./assets/images/workspace-project-reception.png";
import workspaceProjectMeetingRoomImg from "./assets/images/workspace-project-meeting-room.png";
import workspaceProjectAuditoriumImg from "./assets/images/workspace-project-auditorium.png";
import workspaceProjectExecutiveOfficeImg from "./assets/images/workspace-project-executive-office.png";
import culturalSpaceAuditoriumStageImg from "./assets/images/cultural-space-auditorium-stage.png";
import culturalSpaceAuditoriumSeatingImg from "./assets/images/cultural-space-auditorium-seating.png";
import culturalSpaceTicketingImg from "./assets/images/cultural-space-ticketing.png";
import culturalSpaceLobbyImg from "./assets/images/cultural-space-lobby.png";
import culturalSpaceRestroomImg from "./assets/images/cultural-space-restroom.png";
import culturalSpaceControlRoomImg from "./assets/images/cultural-space-control-room.png";
import culturalSpaceLoungeImg from "./assets/images/cultural-space-lounge.png";
import culturalSpaceDressingRoomImg from "./assets/images/cultural-space-dressing-room.png";
import culturalSpaceShowerRoomImg from "./assets/images/cultural-space-shower-room.png";
import commercialRetailCafeMainImg from "./assets/images/commercial-retail-cafe-main.png";
import commercialRetailCafeSeatingImg from "./assets/images/commercial-retail-cafe-seating.png";
import commercialRetailReceptionImg from "./assets/images/commercial-retail-reception.png";
import commercialRetailBoardgameAreaImg from "./assets/images/commercial-retail-boardgame-area.png";
import commercialRetailCafeLoungeImg from "./assets/images/commercial-retail-cafe-lounge.png";
import commercialRetailAccessibleCorridorImg from "./assets/images/commercial-retail-accessible-corridor.png";

export const PROFILE_INFO = {
  name: "Vincent Alvaro",
  title: "Interior Design",
  email: "vincentalvaro43@gmail.com",
  phone: "+62 895 2226 5300",
  instagram: "@vincent.alvaro"
};

export const PROJECTS_DATA: Project[] = [
  {
    id: "residential-hospitality",
    title: "RESIDENTIAL & HOSPITALITY SPACE",
    category: "Residential & Hospitality",
    subtitle: "Studio Unit & 2 Bedroom Unit - Puncak Kertajaya Apartment",
    date: "August 2024 - December 2024",
    overview: "Interior design for a studio apartment and a 2 bedroom apartment.",
    approach: "Modern Classic meets Contemporary functionality with elegant details.",
    stylesOrKeyFeatures: [
      "Modern Classic & Contemporary: Elegant proportions, delicate molding, and soft paneling.",
      "Modern with clean lines and effecient layouts: Streamlined built-in furniture paired with highly efficient layouts.",
      "Sophisticated color palette: Gentle beige, deep charcoal, warm accent lighting."
    ],
    isKeyFeatures: false,
    outcome: "Sophiscated, comfortable, and effecient living space tailored to different needs.",
    primaryImage: residentialHospitalityLivingRoomImg,
    additionalImages: [residentialHospitalityApartmentImg]
  },
  {
    id: "personal-project",
    title: "PERSONAL PROJECT",
    category: "Residential & Hospitality",
    subtitle: "Living Room & Kitchen Design",
    date: "January 2025",
    overview: "Design of a living room and kitchen area using a Contemporary Modern style.",
    approach: "Minimalist approach with clean line, functional layouts, and a balanced material pallete.",
    stylesOrKeyFeatures: [
      "Open plan concept: Seamlessly integrated cooking, dining, and family living spaces.",
      "Integrated storage: Built-in cabinetry and hidden organizers to maintain clean sightlines.",
      "Neutral tones: Elegant palette of off-whites, warm greys, and deep charcoal accents.",
      "Streamlined furnishings: Low-profile modern seating and clean metallic details."
    ],
    isKeyFeatures: false,
    outcome: "A comfortable, effecient, and aesthetically refined residential space.",
    primaryImage: personalProjectLivingKitchenImg,
    additionalImages: [personalProjectKitchenImg]
  },
  {
    id: "freelance-project",
    title: "FREELANCE PROJECT",
    category: "Commercial & Retail",
    subtitle: "Fashion Studio Design",
    date: "April 2026",
    overview: "Clothing studio designed to support product display, photography, and daily operations.",
    approach: "Minimalist approach with a focus on simplicity, functionality, and a clean visual aesthetic.",
    stylesOrKeyFeatures: [
      "Concrete look finishes & textured walls: Creates a tactile, high-fashion background.",
      "Black metal display element: Sleek custom racks, industrial fixtures, and hangers.",
      "Track lighting: Directable spots that illuminate garments perfectly for professional photography."
    ],
    isKeyFeatures: true,
    outcome: "A contemporary and professional space that enhances product presentation and user experience.",
    primaryImage: freelanceProjectFashionStudioDisplayImg,
    additionalImages: [freelanceProjectFashionStudioStorageImg]
  },
  {
    id: "workspace-project",
    title: "WORKSPACE",
    category: "Workspace",
    subtitle: "PropNex Titan",
    date: "February 2025 - June 2025",
    overview: "Redesign of PropNex Titan corporate office to support productivity, administrative operations, and high-profile client engagement.",
    approach: "Modern Classic design: blending rich traditional details with pristine contemporary shapes and corporate identity.",
    stylesOrKeyFeatures: [
      "Modern Classic Design: Blending contemporary functionality with timeless elegance.",
      "Effecient Spacial Planning: Carefully planned layout to support productivity and collaboration.",
      "Professional & Welcoming: Sophisticated design that reflects a strong corporate identity.",
      "Comfort & Productivity: Employee comfort through effecient workspaces, meeting rooms, and client facing areas."
    ],
    isKeyFeatures: true,
    outcome: "An inspiring corporate workspace that drives employee comfort, provides seamless multi-use room transitions, and makes a strong statement.",
    primaryImage: workspaceProjectExecutiveOfficeImg,
    additionalImages: [
      workspaceProjectLoungeImg,
      workspaceProjectReceptionImg,
      workspaceProjectMeetingRoomImg,
      workspaceProjectAuditoriumImg
    ]
  },
  {
    id: "cultural-space",
    title: "CULTURAL SPACE PROJECT",
    category: "Cultural Space Project",
    subtitle: "Graha Sawunggaling UNESA",
    date: "February 2026 - Present",
    overview: "Redesign of Graha Sawunggaling UNESA as a cultural space with an industrial design approach.",
    approach: "Modern industrial aesthetics with brutalist influences to create bold, functional, and contemporary environment.",
    stylesOrKeyFeatures: [
      "Exposed concrete structural elements.",
      "Metal accents & industrial fittings.",
      "Neutral material palette with clean geometric forms.",
      "Acoustic timber slat ceiling details."
    ],
    isKeyFeatures: true,
    outcome: "A visually impactful and responsive space for cultural activities and events.",
    primaryImage: culturalSpaceAuditoriumStageImg,
    additionalImages: [
      culturalSpaceAuditoriumSeatingImg,
      culturalSpaceTicketingImg,
      culturalSpaceLobbyImg,
      culturalSpaceRestroomImg,
      culturalSpaceControlRoomImg,
      culturalSpaceLoungeImg,
      culturalSpaceDressingRoomImg,
      culturalSpaceShowerRoomImg
    ]
  },
  {
    id: "commercial-retail",
    title: "COMMERCIAL & RETAIL SPACE",
    category: "Commercial & Retail Space",
    subtitle: "Cafe Boardgame & Workshop",
    date: "August 2025 - December 2025",
    overview: "Design of commercial space that combines a boardgame cafe and a DIY workshop area.",
    approach: "Organic modern approach with curved wall and ceiling, minimalist forms, and a natural materials for a warm and inviting atmosphere.",
    stylesOrKeyFeatures: [
      "Boardgame area with tables scaled for interaction.",
      "Creative workshops with customizable layout configurations.",
      "Cafe seating with high-back snug booths for privacy.",
      "Retail display integrations and organic, comfortable circulation."
    ],
    isKeyFeatures: false,
    outcome: "A strong sense of community that encourages visitors to relax, learn new skill, and connect with others.",
    primaryImage: commercialRetailCafeMainImg,
    additionalImages: [
      commercialRetailCafeSeatingImg,
      commercialRetailReceptionImg,
      commercialRetailBoardgameAreaImg,
      commercialRetailCafeLoungeImg,
      commercialRetailAccessibleCorridorImg
    ]
  }
];

export const SKILLS_DATA: SkillGroup[] = [
  {
    category: "SOFTWARE SKILLS",
    skills: ["SketchUp", "LayOUt", "AutoCAD", "Enscape", "Canva", "Procreate"]
  },
  {
    category: "SOFT SKILLS",
    skills: [
      "Teamwork",
      "Creative",
      "Attention to detail",
      "Time Management",
      "Driven to learn",
      "Adaptability",
      "Emotional Intelligence"
    ]
  }
];

export const EDUCATION_DATA: Education = {
  institution: "Petra Christian University",
  degree: "Bachelor of Interior Design",
  period: "2023 - Present",
  location: "Surabaya, Indonesia"
};
