import {
  Trophy,
  Users,
  Dumbbell,
  Gamepad2,
} from 'lucide-react';
import type { ElementType } from 'react';

export type Category = 'Singles' | 'Doubles/Mixers';
export type VenueType = 'indoor' | 'outdoor';

export interface Coordinator {
  name: string;
  phone: string;
}

export interface Sport {
  id: string;
  name: string;
  category: Category;
  venueType: VenueType;
  icon: ElementType;
  image: string;
  rulebook: string;
  coordinators: Coordinator[];
}

export const sportsData: Sport[] = [
  // Singles
  {
    id: 's1',
    name: 'Arm Wrestling',
    category: 'Singles',
    venueType: 'indoor',
    icon: Dumbbell,
    image: 'https://storageblobcms001.blob.core.windows.net/general/Gemini_Generated_Image_wdgniiwdgniiwdgn.png',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  {
    id: 's2',
    name: 'Chess',
    category: 'Singles',
    venueType: 'indoor',
    icon: Gamepad2,
    image: 'https://storageblobcms001.blob.core.windows.net/general/Gemini_Generated_Image_5zuy9v5zuy9v5zuy.png',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  {
    id: 's3',
    name: 'Table Tennis (Singles)',
    category: 'Singles',
    venueType: 'indoor',
    icon: Trophy,
    image: 'https://storageblobcms001.blob.core.windows.net/general/Gemini_Generated_Image_d169bwd169bwd169.png',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  // { 
  //   id: 's4', 
  //   name: 'Carrom', 
  //   category: 'Singles',
  //   venueType:  'indoor',
  //   icon: Swords,
  //   image: 'https://storageblobcms001.blob.core.windows.net/general/Gemini_Generated_Image_7xhlwy7xhlwy7xhl.png',
  //   rulebook: '/rules/R1-Impulso-26 rule book.pdf',
  //   coordinators: [
  //     { name: 'Jenil Koladiya', phone: '9328254960' },
  //   ],
  // },
  {
    id: 's5',
    name: 'Badminton (Singles)',
    category: 'Singles',
    venueType: 'indoor',
    icon: Trophy,
    image: 'https://storageblobcms001.blob.core.windows.net/general/Gemini_Generated_Image_a6mga2a6mga2a6mg.png',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  {
    id: 's6',
    name: 'Javelin Throw (Athletic)',
    category: 'Singles',
    venueType: 'outdoor',
    icon: Trophy,
    image: 'https://instasport.club/cdn/shop/articles/Who_Are_the_Best_Javelin_Throwers_of_All_Time_-_InstaSport.jpg?v=1751347991',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' }
    ],
  },
  {
    id: 's7',
    name: 'Discuss Throw (Athletic)',
    category: 'Singles',
    venueType: 'outdoor',
    icon: Trophy,
    image: 'https://www.shutterstock.com/image-vector/olympic-games-paris-2024-summer-600nw-1679034391.jpg',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  {
    id: 's8',
    name: 'Shotput Throw (Athletic)',
    category: 'Singles',
    venueType: 'outdoor',
    icon: Trophy,
    image: 'https://www.shutterstock.com/image-vector/shot-put-set-athletes-rutting-260nw-691657246.jpg',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  // Doubles & Mixers
  {
    id: 'd1',
    name: 'Table Tennis (Doubles)',
    category: 'Doubles/Mixers',
    venueType: 'indoor',
    icon: Users,
    image: 'https://storageblobcms001.blob.core.windows.net/general/Gemini_Generated_Image_1fvxhw1fvxhw1fvx.png',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' }
    ],
  },
  {
    id: 'd2',
    name: 'Table Tennis (Mixer)',
    category: 'Doubles/Mixers',
    venueType: 'indoor',
    icon: Users,
    image: 'https://images.unsplash.com/photo-1534158914592-062992fbe900?auto=format&fit=crop&q=80&w=600',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  {
    id: 'd3',
    name: 'Badminton (Doubles)',
    category: 'Doubles/Mixers',
    venueType: 'indoor',
    icon: Users,
    image: 'https://storageblobcms001.blob.core.windows.net/general/Gemini_Generated_Image_kh1hw3kh1hw3kh1h.png',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  {
    id: 'd4',
    name: 'Badminton (Mixer)',
    category: 'Doubles/Mixers',
    venueType: 'indoor',
    icon: Users,
    image: 'https://storageblobcms001.blob.core.windows.net/general/Gemini_Generated_Image_oxc4dgoxc4dgoxc4.png',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  {
    id: 'd5',
    name: 'Volleyball',
    category: 'Doubles/Mixers',
    venueType: 'outdoor',
    icon: Users,
    image: 'https://radarlambar.bacakoran.co/upload/6c1403b1563cf8a1a75c4e6eb3feef63.jpg',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  {
    id: 'd6',
    name: 'Cricket (Tennis)',
    category: 'Doubles/Mixers',
    venueType: 'outdoor',
    icon: Users,
    image: 'https://www.shutterstock.com/image-vector/illustration-batsman-playing-cricket-action-600nw-2250080231.jpg',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  {
    id: 'd7',
    name: 'Kabaddi',
    category: 'Doubles/Mixers',
    venueType: 'outdoor',
    icon: Users,
    image: 'https://image.cnbcfm.com/api/v1/image/105636869-GettyImages-842098118.jpg?v=1545228258&w=750&h=422&vtcrop=y',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  {
    id: 'd8',
    name: 'Football (6 Vs 6)',
    category: 'Doubles/Mixers',
    venueType: 'outdoor',
    icon: Users,
    image: 'https://media.istockphoto.com/id/103975683/vector/shooting-for-a-soccer-goal.jpg?s=612x612&w=0&k=20&c=d_tLFLKrYWR-uofjrrc9g6VXNTlnsZUdi3gw0he-bZI=',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },

  {
    id: 'd9',
    name: 'Kho-Kho',
    category: 'Doubles/Mixers',
    venueType: 'outdoor',
    icon: Users,
    image: 'https://thebridge.in/wp-content/uploads/2020/03/Kho-Kho.jpg',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
  {
    id: 'd10',
    name: 'Handball',
    category: 'Doubles/Mixers',
    venueType: 'outdoor',
    icon: Users,
    image: 'https://media.gettyimages.com/id/1234213613/photo/handball-brasil-v-france-mens-first-round-group-a-olympics-day-3.jpg?s=2048x2048&w=gi&k=20&c=XUDghzxjqKrR5u9VsPRTKrSKNzslgffCbdMD4OqQb8k=',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },

  {
    id: 'd9',
    name: 'Basketball',
    category: 'Doubles/Mixers',
    venueType: 'outdoor',
    icon: Users,
    image: 'https://i.etsystatic.com/23334810/r/il/3dc772/2322070000/il_fullxfull.2322070000_s8qj.jpg',
    rulebook: '/rules/R1-Impulso-26 rule book.pdf',
    coordinators: [
      { name: 'Dharmendra Solanki (Sports Faculty)', phone: '7069088198' },
      { name: 'Kunj Bhatt (Sports Committee Head)', phone: '9054953014' },
      { name: 'Naman Shah (Sports Committee Co-Head)', phone: '9510238017' },
    ],
  },
];

