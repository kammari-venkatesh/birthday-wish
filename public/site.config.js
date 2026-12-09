/*
 * ONE FILE TO PERSONALISE THE SITE. No code changes needed.
 * Replace the files in /public/assets/photos and /public/assets/audio
 * (or point the paths below at your own files), then edit the text here.
 */
window.SITE_CONFIG = {
  // photo(n): n=0 is the "heart" photo, 1..11 are the others.
  photos: [
    '/assets/photos/photo-00.svg', '/assets/photos/photo-01.svg', '/assets/photos/photo-02.svg',
    '/assets/photos/photo-03.svg', '/assets/photos/photo-04.svg', '/assets/photos/photo-05.svg',
    '/assets/photos/photo-06.svg', '/assets/photos/photo-07.svg', '/assets/photos/photo-08.svg',
    '/assets/photos/photo-09.svg', '/assets/photos/photo-10.svg', '/assets/photos/photo-11.svg',
  ],
  backgroundPhoto: '/assets/photos/background.jpg', // photo revealed behind the age number (736x414)
  song: {
    src: '/assets/audio/sweety-song.mp3',      // replace with your own audio file
    title: 'Sweety Song',
    artist: 'Birthday Playlist',
    // cover art photos; the player cross-fades through them
    art: [
      '/assets/cards/card-01.jpg',
      '/assets/cards/card-02.jpg',
      '/assets/cards/card-03.jpg',
      '/assets/cards/card-04.jpg',
      '/assets/cards/card-05.jpg',
      '/assets/cards/card-06.jpg',
      '/assets/cards/card-07.jpg',
      '/assets/cards/card-08.jpg',
      '/assets/cards/card-09.jpg',
      '/assets/cards/card-10.jpg',
    ],
  },

  // Pre-launch countdown curtain. After targetISO passes, the site opens directly.
  gate: {
    targetISO: '2026-11-11T00:00:00+05:30',
    props: {
      tickerText: 'SAVE THE DATE · DATE ·',
      marqueeTitle: 'NOW SHOWING',
      marqueeSub: 'a Birthday production',
      doorsText: 'doors open at midnight',
      // songSrc: '/assets/audio/placeholder-song.wav',
      // songVolume: 0.6,
    },
  },

  // Section 1: age reveal (birthday.html)
  reveal: {
    birthISO: '2003-08-04T18:30:00Z', // birth moment (UTC); age/clock are derived from this
    utcOffsetMinutes: 330,            // timezone used for the live readout (330 = IST)
    ageOffset: 1,                     // number shown before the "burn" = age - ageOffset
    introLabel: 'counting the years',
    balloonText: ['Happy', 'Birthday'],
  },

  // Section 2: hero
  hero: {
    dateLabel: 'Aug 5',
    line1: 'Happy', line2: 'Birthday', name: 'Madhu',
    body: 'wishing you a day filled with love, laughter, and all the happiness your heart can hold. May this year bring you endless joy and unforgettable memories. Happy Birthday!',
    footer: 'Made for you',
    // photos in the looping path marquee (any number)
    photos: [
      '/assets/hero/hero-01.jpg',
      '/assets/hero/hero-02.jpg',
      '/assets/hero/hero-03.jpg',
      '/assets/hero/hero-04.jpg',
      '/assets/hero/hero-05.jpg',
      '/assets/hero/hero-06.jpg',
      '/assets/hero/hero-07.jpg',
      '/assets/hero/hero-08.jpg',
      '/assets/hero/hero-09.jpg',
      '/assets/hero/hero-10.jpg',
      '/assets/hero/hero-11.jpg',
      '/assets/hero/hero-12.jpg',
      '/assets/hero/hero-13.jpg',
      '/assets/hero/hero-14.jpg',
      '/assets/hero/hero-15.jpg',
      '/assets/hero/hero-16.jpg',
    ],
  },

  // Section 3: draggable photo cards (captions for photos 2..11) + butterfly notes
  cards: {
    photos: [
      '/assets/cards/card-01.jpg',
      '/assets/cards/card-02.jpg',
      '/assets/cards/card-03.jpg',
      '/assets/cards/card-04.jpg',
      '/assets/cards/card-05.jpg',
      '/assets/cards/card-06.jpg',
      '/assets/cards/card-07.jpg',
      '/assets/cards/card-08.jpg',
      '/assets/cards/card-09.jpg',
      '/assets/cards/card-10.jpg',
    ],
    captions: ['Cutie 🥹', 'Baddie 😎', 'Pretty ✨', 'My Love 🤍', 'Sunshine ☀️', 'Angel 🪽', 'Beautiful 🌸', 'Dream Girl 💫', 'Queen 👑', 'Always You 🫶'],
  },
  // Section 4: photos used on the book pages and floating in its background (indexes wrap around)
  book: {
    photos: [
      '/assets/cards/card-01.jpg',
      '/assets/cards/card-02.jpg',
      '/assets/cards/card-03.jpg',
      '/assets/cards/card-04.jpg',
      '/assets/cards/card-05.jpg',
      '/assets/cards/card-06.jpg',
      '/assets/cards/card-07.jpg',
      '/assets/cards/card-08.jpg',
      '/assets/cards/card-09.jpg',
      '/assets/cards/card-10.jpg',
    ],
  },
  notes: [
    { id: 'n1', title: '01', text: 'Placeholder note one. Write your own message here.', accent: '#D98E7E' },
    { id: 'n2', title: '02', text: 'Placeholder note two. Write your own message here.', accent: '#C9A15E' },
    { id: 'n3', title: '03', text: 'Placeholder note three. Write your own message here.', accent: '#7E9C68' },
    { id: 'n4', title: '04', text: 'Placeholder note four. Write your own message here.', accent: '#B27A94' },
    { id: 'n5', title: '05', text: 'Placeholder note five. Write your own message here.', accent: '#7C8FA6' },
  ],

  // Section 5: 3D photo sphere
  sphere: {
    cards: [
      { id: '2', imageUrl: '/assets/sphere/sphere-01.jpg', alt: 'Baddie', title: 'Baddie' },
      { id: '3', imageUrl: '/assets/sphere/sphere-02.jpg', alt: 'Angel', title: 'Angel' },
      { id: '4', imageUrl: '/assets/sphere/sphere-03.jpg', alt: 'Dreamgirl', title: 'Dreamgirl' },
      { id: '5', imageUrl: '/assets/sphere/sphere-04.jpg', alt: 'Sweetheart', title: 'Sweetheart' },
      { id: '6', imageUrl: '/assets/sphere/sphere-05.jpg', alt: 'Icon', title: 'Icon' },
      { id: '7', imageUrl: '/assets/sphere/sphere-06.jpg', alt: 'Stunner', title: 'Stunner' },
      { id: '8', imageUrl: '/assets/sphere/sphere-07.jpg', alt: 'Babe', title: 'Babe' },
      { id: '9', imageUrl: '/assets/sphere/sphere-08.jpg', alt: 'Darling', title: 'Darling' },
      { id: '10', imageUrl: '/assets/sphere/sphere-01.jpg', alt: 'Sunshine', title: 'Sunshine' },
      { id: '11', imageUrl: '/assets/sphere/sphere-02.jpg', alt: 'Queen', title: 'Queen' },
      { id: '12', imageUrl: '/assets/sphere/sphere-03.jpg', alt: 'Heartbreaker', title: 'Heartbreaker' },
    ],
  },

  // Section 6: chat finale (last.html)
  finale: {
    pageTitle: 'Chat',
    contactName: 'My love ♥️',
    contactSub: 'iMessage · online now',
    avatar: 0, // fallback: index into photos
    avatarImage: '/assets/photos/avatar.jpg', // chat profile photo
    messages: [
      "Happy birthday, Madhu! ❤️",
      "I don't know how to explain it, but even the smallest moments with you make me so happy.",
      "You're my favourite person.",
      "I love your silly little things.",
      "Let's grow old together.",
      "I love you so much, baby. 🫂",
    ],
  },
};
