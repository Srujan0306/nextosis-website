export const SPOTLIGHT_DATA = {
  eyebrow: 'BEYOND THE HOSPITAL',
  title: 'Safer premises and honest attendance',
  subtitle:
    'Turn the cameras you already have into live insight, and know where your field staff are, with attendance verified by location and face.',
  cards: [
    {
      id: 'spotlight-secure',
      badge: 'NEXTOSIS SECURE',
      title: 'Video Analytics',
      description:
        'Your existing cameras become an extra pair of eyes. The video never leaves your building; you just get the alerts and counts that matter.',
      bullets: [
        'People counting and occupancy charts for each camera',
        'Crowd and queue alerts when waiting areas get too busy',
        'Intrusion alerts for anyone in a restricted area out of hours',
        'Vehicle counting by type: car, motorcycle, bus, truck, bicycle',
        'Traffic counting by direction across a counting line',
        'Number plate recognition with a parking log of arrival, departure and time parked',
      ],
      tags: ['Works with your cameras', 'Video stays with you'],
      accent: 'blue' as const,
    },
    {
      id: 'spotlight-workforce',
      badge: 'NEXTOSIS WORKFORCE',
      title: 'GPS-Based Staff Attendance',
      description:
        'No more buddy punching or disputes over who came late. Every check-in is tied to the right place and the right face, even for staff out in the field.',
      bullets: [
        "Geofenced check-in: accepted only inside the site's GPS radius, or by scanning the site's QR code",
        'Face check with a short video and a head-movement liveness test; faces are registered with consent and approved by a manager',
        'QR check-in with a site code that changes every 30 seconds',
        'Field duty tracking: route, distance travelled, and site arrivals and departures',
        'Works offline: records are kept on the phone and uploaded when signal returns',
        'Leave and attendance history on the same app',
      ],
      tags: ['On their own phone', 'Right place, right face'],
      accent: 'orange' as const,
    },
  ],
};
