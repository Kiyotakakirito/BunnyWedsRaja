// ============================================
// WEDDING CONFIGURATION
// Edit this file to customize for any wedding
// ============================================

import { publicAsset } from '../utils/publicAsset';

export const weddingConfig = {
  // ---- COUPLE ----
  groom: {
    name: 'Chy. RAJA',
    formalName: 'Chy. RAJA',
    qualification: 'M.B.A.,',
    firstName: 'Raja',
    nickname: 'Raja',
    parents: 'Sri Peketi Brahmanadam (Late) and Smt. Sailaja',
  },
  bride: {
    name: 'Chy. La. Sow. GNYANA PRASUNA (Bunny)',
    formalName: 'Chy. La. Sow. GNYANA PRASUNA (Bunny)',
    qualification: 'B.Tech.,',
    firstName: 'Bunny',
    nickname: 'Bunny',
    parents: 'Smt. & Sri TIRUMELLA SITARAM DASARADHI (Bannu), BHANUPRIYA',
  },
  coupleInitials: 'B 💖 R',

  // ---- WEDDING DATE & TIME ----
  // The printed invitation names Friday night, with the muhurtham at 04:38
  // in the early hours of Saturday, December 19.
  weddingDate: new Date('2026-12-19T04:38:00+05:30'),
  weddingDateDisplay: '18 · December · 2026',
  weddingDateLongDisplay: 'Friday night · 18 December 2026',
  weddingDateShort: '18.12.2026',
  muhurthamTime: '4:38 hrs',
  muhurthamNote: 'Early hours of Saturday, 19 December',
  dinnerTime: '7:00 PM onwards',
  dinnerDateDisplay: 'Friday · 18 December 2026',
  eventTimezone: 'Asia/Kolkata',

  // ---- VENUE ----
  venue: {
    name: 'Metro Convention (Vaibhavam)',
    address: 'Dharmapuri Road',
    area: 'Pradeep Nagar',
    city: 'Vizianagaram',
    state: 'Andhra Pradesh',
    country: 'India',
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Metro+Convention+Vaibhavam+Dharmapuri+Road+Pradeep+Nagar+Vizianagaram',
  },

  // ---- EVENTS ----
  events: [
    {
      id: 'wedding',
      name: 'Sumuhurtham',
      emoji: '✦',
      date: 'December 18, 2026',
      day: 'Friday night',
      time: '4:38 hrs · early hours of Saturday, 19 December',
      venue: 'Metro Convention (Vaibhavam)',
      description: 'The auspicious wedding ceremony',
      isMain: true,
    },
    {
      id: 'dinner',
      name: 'Dinner',
      emoji: '✦',
      date: 'December 18, 2026',
      day: 'Friday',
      time: '7:00 PM onwards',
      venue: 'At the marriage venue',
      description: 'Dinner at Metro Convention (Vaibhavam).',
      isMain: false,
    },
  ],

  // ---- FAMILY ----
  deity: 'Sri Pydithalli Ammavaru',
  blessings: 'With the eternal blessings and loving memories of Sri Ram Mohan Das (Late) & Sri Venkata Rao (Late).',
  grandparents: [
    'Sri Ram Mohan Das (Late)',
    'Sri Venkata Rao (Late)',
  ],
  hostFamily: [
    'Smt. & Sri TIRUMELLA SITARAM DASARADHI (Bannu), BHANUPRIYA',
    'Sri Peketi Brahmanadam (Late) & Smt. Sailaja',
  ],
  otherFamily: [
    'Smt. Tirumella Durgabai',
    'Tirumella Venkat Trinadh & Family',
    'Muddana Varalakshmi',
    'Muddana Satya Sai Kiran & Family',
    'Nataraju & Family',
    'Near & Dear',
  ],

  // ---- CONTACT ----
  contact: {
    name: 'Bunny & Raja',
    phone: '',
    whatsappNumber: '',
  },

  // ---- PHOTOS ----
  photos: [
    { src: publicAsset('couple-01.jpg'), alt: 'Romantic silhouette at sunset', caption: 'Forever begins now' },
    { src: publicAsset('couple-02.jpg'), alt: 'Couple by the riverside', caption: 'Our love story' },
    { src: publicAsset('couple-03.jpg'), alt: 'Wedding ceremony portrait', caption: 'Two hearts, one soul' },
    { src: publicAsset('couple-04.jpg'), alt: 'Wedding attire portrait', caption: 'Together, always' },
    { src: publicAsset('couple-05.jpg'), alt: 'Joyful couple portrait', caption: 'Our journey begins' },
  ],

  // ---- BLESSING SUGGESTIONS ----
  blessingSuggestions: [
    'Wishing you a lifetime of love and happiness! 💕',
    'Congratulations on your beautiful union! 🎊',
    'May God bless your lovely journey together! 🙏',
    'Wishing you endless joy and togetherness! ✨',
  ],
} as const;

export type WeddingConfig = typeof weddingConfig;
