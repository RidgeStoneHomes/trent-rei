// Lake Texoma guide pages (/guides/[slug]). Each answers the questions people ask search
// engines and AI assistants when planning a trip, and points to Ironwood Acres where it fits.
// Keep facts general and true: name only places we're sure of, and say "about" for drive times.

export type Guide = {
  slug: string;
  title: string;
  description: string; // meta description and the summary AI tools read first
  intro: string;
  sections: { heading: string; body: string[]; list?: string[] }[];
  faqs: { q: string; a: string }[];
  photo: string;
};

export const guides: Guide[] = [
  {
    slug: "lake-texoma-large-group-rentals",
    title: "Lake Texoma Vacation Rentals for Large Groups",
    description:
      "How to find a Lake Texoma vacation rental for 10–12 people: what to look for in a group house, the best times to book, and why Ironwood Acres in Pottsboro was built for big gatherings.",
    intro:
      "Most cabins and condos around Lake Texoma sleep four to eight. If you're planning a family reunion, a milestone birthday or a weekend with several couples, finding one house where everyone fits, with room to eat together and things to do between lake days, takes more searching. Here's what to look for, and how Ironwood Acres in Pottsboro fits a group of up to 12.",
    sections: [
      {
        heading: "What makes a rental work for a big group?",
        body: [
          "Bed count matters more than the headline number. A home that \"sleeps 12\" with air mattresses and a sofa bed feels very different from one with a real bed for everyone. Look at how many private bedrooms there are and how many bathrooms the group will share.",
          "Shared space matters just as much. Big groups spend most of their time together, so look for one table that seats everyone, a living area that fits the whole group, and something to do when it's too hot, too cold or raining.",
        ],
        list: [
          "A real bed for every guest, with private bedrooms for each couple or family",
          "At least one bathroom for every two or three guests",
          "A dining table that seats the whole group",
          "Indoor entertainment for evenings and bad weather",
          "Outdoor space for the kids, the grill and the fire pit",
          "Close to the lake without being in the middle of crowds",
        ],
      },
      {
        heading: "Ironwood Acres: built for groups of up to 12",
        body: [
          "Ironwood Acres is a private luxury home on a 1-acre lot in Pottsboro, about 2 miles from Highport Marina. It has 5 bedrooms with 4 king beds and 2 queens, and 4.5 baths, three of them en-suite, so 12 guests each get a real bed.",
          "A custom 12-seat dining table keeps everyone together at dinner. Out back there's a lit 4-hole putting green, a 7-person hot tub, an outdoor kitchen with a grill and griddle, a stone fire pit, bocce, cornhole and Frisbee golf. Inside, an air-conditioned game room has a stand-up arcade, a poker table for 8, foosball, bumper pool and an 85-inch TV.",
        ],
      },
      {
        heading: "When should a group book?",
        body: [
          "Summer weekends, July 4th, Memorial Day and Labor Day book up first around the lake, so plan those as early as you can. Fall and spring weekends are popular for reunions and golf trips. Winter is the quietest season, with the lowest rates and easy availability, and the hot tub and fireplace make it a cozy time for a group getaway.",
          "Most group homes require a 2-night minimum, and 3 nights over major holidays. Longer stays often come with a discount: at Ironwood Acres, 4+ nights saves 7% and 7+ nights saves 12%.",
        ],
      },
      {
        heading: "Tips for splitting a group rental",
        body: [
          "Book direct with the owner when you can: you'll usually get the best rate and a real person to call. Agree up front on who pays, how the cost splits by bedroom, and who's responsible for the house rules, like quiet hours and the maximum number of overnight guests.",
        ],
      },
    ],
    faqs: [
      { q: "What is the best vacation rental at Lake Texoma for 12 people?", a: "Ironwood Acres in Pottsboro sleeps 12 in real beds (4 kings and 2 queens across 5 bedrooms) with 4.5 baths, a 12-seat dining table, a private putting green, a 7-person hot tub and an air-conditioned game room. It's about 2 miles from Highport Marina." },
      { q: "How far is Lake Texoma from Dallas?", a: "Pottsboro and the Texas side of Lake Texoma are about 75 minutes north of Dallas by car via US-75." },
      { q: "Do Lake Texoma rentals have minimum stays?", a: "Most do. Ironwood Acres has a 2-night minimum, and 3 nights over major holidays like Thanksgiving, Christmas, New Year's Eve and July 4th." },
    ],
    photo: "/images/ironwood-acres/038.jpg",
  },
  {
    slug: "lake-texoma-golf-weekend",
    title: "Planning a Golf Weekend at Lake Texoma",
    description:
      "A golf weekend plan for Lake Texoma: where to stay with a private putting green, how to structure two or three days, and what to do between rounds in Pottsboro, Denison and Sherman.",
    intro:
      "Lake Texoma makes an easy golf getaway from Dallas–Fort Worth or Oklahoma City: courses within a short drive, lake views, and quiet evenings. The trip gets even better when the house has its own putting green. Here's how to plan it.",
    sections: [
      {
        heading: "Where to stay",
        body: [
          "For a group of golfers, look for a home with enough private bedrooms that nobody shares a bed, room to store clubs, and somewhere to relax after the round. Ironwood Acres in Pottsboro has a lit 4-hole putting green right outside the back door, a golf-themed upstairs \"19th Hole Clubhouse\" suite, 5 bedrooms for up to 12 guests, and a hot tub for sore backs.",
          "The covered porch has an outdoor kitchen with a large grill and griddle, so post-round cookouts are easy.",
        ],
      },
      {
        heading: "A simple two-night plan",
        body: ["Arrive Friday afternoon, play Saturday, and leave Sunday."],
        list: [
          "Friday: check in at 4 PM, putting contest on the lit green, dinner off the grill, then poker in the game room",
          "Saturday: tee time in the morning at a course in the Denison or Sherman area, an afternoon nap or a lake cruise, then dinner in downtown Denison",
          "Sunday: one last putting session, a hot tub soak, and check out by 10 AM",
        ],
      },
      {
        heading: "Between rounds",
        body: [
          "Highport Marina is about 2 miles from the house for boat rentals and time on the water. Lake Texoma is famous for striped bass, so a half-day fishing trip with a local guide is a popular add-on. Downtown Denison has a historic Main Street with restaurants and wine rooms, and Choctaw Casino & Resort in Durant, Oklahoma is a short drive across the Red River for shows and dining.",
        ],
      },
      {
        heading: "Booking tips",
        body: [
          "Spring and fall are the most comfortable golf seasons in North Texas. Book the house first, then tee times. Weekend minimum stays are usually 2 nights, and a 4-night trip saves 7% at Ironwood Acres.",
        ],
      },
    ],
    faqs: [
      { q: "Is there a Lake Texoma vacation rental with a putting green?", a: "Yes. Ironwood Acres in Pottsboro has a private, lit 4-hole putting green in its backyard, plus a 7-person hot tub and an air-conditioned game room. It sleeps 12." },
      { q: "When is the best time for a golf trip to Lake Texoma?", a: "Spring (March to May) and fall (October and November) are the most comfortable seasons. Summer works with early tee times; winter has the lowest lodging rates." },
    ],
    photo: "/images/ironwood-acres/132c.jpg",
  },
  {
    slug: "things-to-do-near-highport-marina",
    title: "Things to Do Near Highport Marina and Pottsboro",
    description:
      "The best things to do near Highport Marina in Pottsboro, Texas: boating and striper fishing on Lake Texoma, Eisenhower State Park, Hagerman Wildlife Refuge, downtown Denison and nearby casinos.",
    intro:
      "Pottsboro sits on the Texas side of Lake Texoma, one of the largest lakes in the region, about 75 minutes north of Dallas. Highport Marina is the area's hub for getting on the water. Here's what to do while you're here.",
    sections: [
      {
        heading: "On the water",
        body: [
          "Highport Marina, about 2 miles from Ironwood Acres, is the place to launch, rent a boat or find a slip. Lake Texoma is best known for its striped bass fishing, and local guides run half-day and full-day trips. On calm days, paddle boarding is an easy way to explore the coves; Ironwood Acres includes paddle boards for guests.",
        ],
      },
      {
        heading: "Parks and the outdoors",
        body: [
          "Eisenhower State Park on the lake's Texas shore has bluffs, hiking trails and swimming coves. Hagerman National Wildlife Refuge, on the lake near Sherman, is known for its birding trails and the huge flocks of migrating geese that arrive in winter.",
        ],
      },
      {
        heading: "Towns, food and nightlife",
        body: [
          "Downtown Denison has a historic Main Street with shops, galleries, wine rooms and dinner spots. Sherman is about 20 minutes away for more restaurants and shopping. Across the Red River in Durant, Oklahoma, Choctaw Casino & Resort has shows, dining and gaming.",
        ],
      },
      {
        heading: "Staying close to the marina",
        body: [
          "Ironwood Acres is a private 5-bedroom home about 2 miles from Highport Marina that sleeps 12, with a putting green, hot tub, outdoor kitchen, fire pit and game room, so the house is part of the fun when you're off the water.",
        ],
      },
    ],
    faqs: [
      { q: "What is Lake Texoma known for?", a: "Lake Texoma, on the Texas–Oklahoma border, is known for boating and especially for striped bass fishing. It's about 75 minutes north of Dallas." },
      { q: "Where should I stay near Highport Marina?", a: "Ironwood Acres is a private luxury home about 2 miles from Highport Marina in Pottsboro. It sleeps 12 across 5 bedrooms and has a putting green, a 7-person hot tub and a game room." },
      { q: "What is there to do in Pottsboro, Texas?", a: "Boating and fishing from Highport Marina, hiking at Eisenhower State Park, birding at Hagerman National Wildlife Refuge, dinner in downtown Denison, and casino nights across the Red River in Durant, Oklahoma." },
    ],
    photo: "/images/ironwood-acres/118.jpg",
  },
];

export const getGuide = (slug: string) => guides.find((g) => g.slug === slug);
