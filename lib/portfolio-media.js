function project(id, title, description, color, slides) {
  return {
    id,
    title,
    description,
    color,
    images: slides.map((slide, index) => {
      if (typeof slide !== 'string') return slide;

      const number = String(index + 1).padStart(2, '0');
      return { src: `/portfolio/${id}/${id}-${number}.webp`, title: slide };
    }),
  };
}

const roseCoursesCover = {
  src: '/portfolio/rose-carousel/rose-carousel-01.webp',
  title: '10 YouTube Courses',
};

export const portfolioProjects = {
  identity: project('brand-identity', 'Smartlife Christian Center', 'A brand identity collection with a logo, social graphics, and church announcements.', '#D6B36A', [
    'Smartlife Christian Center logo', 'See You Sunday announcement', 'Circular photo graphic',
    'Announcement mockup', 'Social media content preview', 'Sunday worship invitation',
  ]),
  campaign: project('brand-campaign', 'Magnet HR Group', 'A brand collection featuring the Magnet HR logo, app graphics, and social content.', '#70C9FF', [
    'Magnet HR Group logo', 'Magnet HR speaker graphic', 'Magnet HR app promotion',
    'Dave Ulrich graphic', 'Magnet HR contact card', 'Magnet HR quote graphic',
  ]),
  roseGraphics: project('rose-graphics', 'Rose Credit Repair Graphics', 'Social graphics promoting the credit repair community, training, and business events.', '#F23988', [
    'Credit repair community', 'Welcome to the Scale Society', roseCoursesCover,
    'Business back-end audit event', 'Fund Yourself campaign',
  ]),
  graphic: project('graphic-design', 'Graphic design', 'Browse graphics and layouts from our published portfolio.', '#9CCBFF', [
    'Graphic design sample 01', 'Graphic design sample 02', 'Graphic design sample 03',
    'Graphic design sample 04', 'Graphic design sample 05',
  ]),
  funnels: project('funnels', 'Funnels & leads', 'See the lead tracking and workflow designs in our portfolio.', '#4F8DFF', [
    'Messaging workflow', 'Lead tracking sheet', 'Funnel workflow 01',
    'Funnel workflow 02', 'Funnel workflow 03', 'Funnel workflow 04',
  ]),
  newsletter: project('newsletters', 'Newsletters', 'Browse newsletter layouts and seasonal promotions.', '#70C9FF', [
    'Black Friday newsletter', 'Black Friday layout 01', 'Black Friday layout 02',
    'Black Friday layout 03', 'Seasonal sale newsletter', 'Holiday sale newsletter',
  ]),
  email: project('email-analytics', 'Email marketing & analytics', 'Explore email designs and reporting examples.', '#5EE7FF', [
    'Promotional email', 'Analytics dashboard', 'Email campaign 01',
    'Email campaign 02', 'Email campaign 03', 'Newsletter layout',
  ]),
};

export const roseCarousel = project(
  'rose-carousel',
  'Rose Credit Repair',
  'A 12-slide social carousel designed to promote a YouTube course series.',
  '#F23988',
  [
    roseCoursesCover,
    'Late Payment Reversal',
    'Inquiry Removal Blueprint',
    'Collection Account Wipeout',
    'Primary Tradeline Strategy',
    'Business Credit Funding',
    'Public Records Deletion',
    'High Ticket Sales Strategy',
    'Automated Dispute System',
    'Charge-Off Eraser',
    '750+ Credit Score Club',
    'Comment “Class”',
  ],
);

const videoSamples = [
  { title: 'Outdoor lifestyle edit', color: '#5EE7FF' },
  { title: 'Home tour', color: '#D6B36A' },
  { title: 'Personal story edit', color: '#4F8DFF' },
  { title: 'Property showcase', color: '#70C9FF' },
  { title: 'Talking-head edit', color: '#9CCBFF' },
  { title: 'Work Smarter, Not Harder', color: '#2F7BFF' },
];

export const portfolioVideos = videoSamples.map((sample, index) => {
  const number = String(index + 1).padStart(2, '0');
  const path = `/portfolio/videos/videos-${number}`;
  return {
    id: `video-sample-${number}`,
    src: `${path}.mp4`,
    poster: `${path}.webp`,
    ...sample,
  };
});
