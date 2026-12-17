interface Section {
  heading: string;
  paragraphs: string[];
  points?: string[];
}

interface Guide {
  slug: string;
  topic: string;
  title: string;
  description: string;
  intro: string;
  theme: 'checklist' | 'quotes' | 'birthday' | 'catering';
  sections: Section[];
}

export const guides: Guide[] = [
  {
    slug: 'event-planning-checklist',
    topic: 'Getting started',
    title: 'Event planning checklist',
    description: 'Plan a celebration from date and guest count through vendor briefs, confirmations and the event-day run sheet.',
    intro: 'Start with decisions that affect everything else. A working date, a rough guest count and a spending limit give you enough information to talk to venues and suppliers without committing too early.',
    theme: 'checklist',
    sections: [
      {
        heading: 'Set the brief before you request quotes',
        paragraphs: [
          'Write down the occasion, the date or date options, the neighbourhood or venue, and a realistic guest range. Choose two priorities. For a family dinner these might be enough seating for older guests and a service plan that lets everyone eat together.',
          'Set a total spend and note what must fit inside it, including transport, setup and any venue extras. Keep a separate line for changes. A guest-count increase can affect food, chairs and staffing at the same time.',
        ],
      },
      {
        heading: 'Check the venue before choosing suppliers',
        paragraphs: ['Ask for access, noise and cleanup rules in writing. Find out which services the venue already includes and whether it allows outside suppliers. Share those constraints before asking vendors to price the work.'],
        points: ['Confirm the setup and pack-down windows.', 'Check power, water, kitchen access and the rain plan where relevant.', 'Identify someone who can receive suppliers and answer questions on the day.'],
      },
      {
        heading: 'Make a one-page run sheet',
        paragraphs: [
          'List the load-in time, deliveries, guest arrival, meal or activity times, and the deadline for clearing the venue. Give each task one named owner and a backup way to reach them.',
          'Share the same version with anyone who needs it. When a time changes, update the sheet and tell the people whose work is affected instead of relying on a forwarded message.',
        ],
      },
    ],
  },
  {
    slug: 'compare-event-vendor-quotes',
    topic: 'Choosing vendors',
    title: 'How to compare event vendor quotes',
    description: 'Ask event vendors for a comparable scope, total cost and written terms before deciding who to hire.',
    intro: 'A short quote can look cheaper until you add travel, staff or an extra hour. Comparing the same scope across suppliers gives you a better starting point than comparing the headline prices.',
    theme: 'quotes',
    sections: [
      {
        heading: 'Send everyone the same brief',
        paragraphs: [
          'Use the same date, venue, guest count, timing and must-haves for each request. For photography, you could specify the hours of coverage, how many spaces need coverage and whether you need edited photos, video or both.',
          'Ask each person to say which parts of the brief they can cover and which parts would need a different supplier.',
        ],
      },
      {
        heading: 'Ask for a total you can explain',
        paragraphs: ['Line up each quote by what is delivered, how long the supplier is on site and what changes the price. If a line says “standard setup,” ask for a description you can share with the venue.'],
        points: ['Separate the base service from travel, equipment, staffing and teardown.', 'Confirm whether taxes and any venue fees are included.', 'Price the likely changes, such as more guests, another hour or a different setup window.'],
      },
      {
        heading: 'Confirm responsibilities and terms in writing',
        paragraphs: [
          'Check who will actually deliver the work and request an example that matches the size or setting of your event. Ask who makes decisions if something changes on the day.',
          'Before accepting, get the scope, timing, payment schedule and change or cancellation terms in writing. Ask how the vendor confirms the date and keep the version you agreed to.',
        ],
      },
    ],
  },
  {
    slug: 'plan-a-birthday-at-home',
    topic: 'Birthdays',
    title: 'How to plan a birthday party at home',
    description: 'Work out the space, food and timing for a birthday at home, with an example of when to bring in outside help.',
    intro: 'A birthday at home works best when the plan follows the space. Walk through where guests will arrive, sit, eat and gather before deciding how much décor, catering or photography you need.',
    theme: 'birthday',
    sections: [
      {
        heading: 'Walk through the party in order',
        paragraphs: [
          'Start at the door and follow a guest’s route to the main activity and the food. Leave clear paths around chairs and tables and set aside a quiet place if guests need a break.',
          'Choose one place for the cake or photos so you can concentrate your decoration budget. If the party is outdoors, write down what moves inside if the weather changes.',
        ],
      },
      {
        heading: 'Choose the jobs you want help with',
        paragraphs: [
          'Imagine a birthday where the family handles food and photos. One decorator might be enough if you want a backdrop set up before guests arrive.',
          'For a larger gathering, you might use separate people for décor, food and photographs. Give them the same arrival window and assign one person to answer practical questions about parking, power and cleanup.',
        ],
      },
      {
        heading: 'Plan the hour around the cake',
        paragraphs: ['Choose a time when most guests should be there. Work back from it to decide when food should be ready and when any photographer or entertainer needs to arrive. The schedule can be loose as long as suppliers know the times that affect their work.'],
        points: ['Give guests a clear arrival window and directions.', 'Keep a spare table or surface available for deliveries.', 'Confirm the end time and who handles packing away rentals and rubbish.'],
      },
    ],
  },
  {
    slug: 'questions-to-ask-an-event-caterer',
    topic: 'Food and service',
    title: 'Questions to ask an event caterer',
    description: 'Use this catering brief to compare menus, dietary needs, staffing, equipment and the final price for a celebration.',
    intro: 'The menu is only one part of an event catering quote. Ask how food will be delivered and served, what the caterer needs from the venue and what you would need to provide.',
    theme: 'catering',
    sections: [
      {
        heading: 'Build the menu around your guests',
        paragraphs: [
          'Share the guest range and the type of service you want, such as snacks, buffet or a seated meal. Tell the caterer about known dietary needs and ask how they handle allergens and cross-contact. Share an accurate answer with the guests who need it.',
          'Ask when the final guest count is due and how the price changes above or below it. If the caterer has a minimum spend or headcount, get that in the quote.',
        ],
      },
      {
        heading: 'Check the service setup',
        paragraphs: ['Share photos or dimensions of the serving area if useful. Ask for the caterer’s setup time, power and water requirements, and what they need for keeping food at the appropriate temperature.'],
        points: ['Who brings serving tables, crockery, cutlery and drinking water?', 'How many people will serve, replenish stations and clear plates?', 'Who removes waste, spare stock and equipment at the end?'],
      },
      {
        heading: 'Compare the cost beyond the menu',
        paragraphs: [
          'Request a total for the expected guest count and a second total for a plausible increase. Confirm what happens if service runs past the agreed time.',
          'Make sure the final agreement captures the menu, service hours, equipment, extras and responsibilities. Keep a copy handy for the person coordinating deliveries.',
        ],
      },
    ],
  },
];

export function guidePath(slug: string) {
  return `/guides/${slug}/`;
}

export function getGuide(slug: string) {
  return guides.find(guide => guide.slug === slug);
}
