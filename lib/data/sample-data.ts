import { Project, RescueDayEvent } from "@/types";

export const sampleProjects: Project[] = [
  {
    id: "p1",
    title: "A cedar canoe, half-planked",
    description:
      "Strip-built cedar canoe. The hull is planked and glued but I've never done fiberglassing and I'm nervous about getting the epoxy ratio wrong.",
    category: "Woodworking & Making",
    status: "seeking-help",
    location: "Dunga Beach, Kisumu",
    creator: { id: "u1", name: "Marcus T." },
    missingResources: ["Skills & Knowledge", "Tools & Equipment"],
    imageUrl:
      "https://images.unsplash.com/photo-1507152665676-bc9c19cf4601?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-11-02",
  },
  {
    id: "p2",
    title: "Children's book about a lighthouse keeper",
    description:
      "Twenty-eight pages written and roughly sketched. I can't draw well enough to finish the illustrations and I don't know how to approach publishers.",
    category: "Writing & Publishing",
    status: "seeking-help",
    location: "Kilimani, Nairobi",
    creator: { id: "u2", name: "Freya O." },
    missingResources: ["Skills & Knowledge", "Connections & Introductions"],
    imageUrl:
      "https://images.unsplash.com/photo-1503944918282-d3a7844a9641?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-11-10",
  },
  {
    id: "p3",
    title: "Community garden irrigation system",
    description:
      "We have the beds and the plan. We're missing someone who's installed drip irrigation before, and a soldering iron for the timer controller.",
    category: "Home & Garden",
    status: "in-progress",
    location: "Ntinda, Kampala",
    creator: { id: "u3", name: "Dao N." },
    missingResources: ["Skills & Knowledge", "Tools & Equipment", "Time"],
    imageUrl:
      "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-11-14",
  },
  {
    id: "p4",
    title: "1974 motorcycle rebuild, stalled at the carburetor",
    description:
      "Engine's rebuilt and runs rough. I think the carb needs rejetting but I've never tuned one and don't want to flood it again.",
    category: "Vehicles & Mechanical",
    status: "seeking-help",
    location: "Nakawa, Kampala",
    creator: { id: "u4", name: "Sam R." },
    missingResources: ["Skills & Knowledge"],
    imageUrl:
      "https://images.unsplash.com/photo-1535745318714-da922ca9cc81?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-11-18",
  },
  {
    id: "p5",
    title: "Short documentary on the last typewriter repair shop",
    description:
      "Twelve hours of footage shot. I need an editor who knows Premiere better than I do, and a quiet room to record narration.",
    category: "Film & Video",
    status: "seeking-help",
    location: "Westlands, Nairobi",
    creator: { id: "u5", name: "Priya K." },
    missingResources: ["Skills & Knowledge", "Workspace"],
    imageUrl:
      "https://images.unsplash.com/photo-1503456228573-a910f58ca81a?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-11-20",
  },
  {
    id: "p6",
    title: "Hand-built mandolin, needs frets and a finish",
    description:
      "The body and neck are carved and glued. I don't own fretting tools and I've never applied a lacquer finish without ruining the wood.",
    category: "Music & Audio",
    status: "paused",
    location: "Upanga, Dar es Salaam",
    creator: { id: "u6", name: "Owen L." },
    missingResources: ["Tools & Equipment", "Skills & Knowledge"],
    imageUrl:
      "https://images.unsplash.com/photo-1618674782816-1c1c777bd2c1?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-11-22",
  },
  {
    id: "p7",
    title: "Neighborhood tool-library app, stuck on the login flow",
    description:
      "The catalog and reservation screens work. I can't get account sign-in and password reset working reliably and I've never set up real authentication before.",
    category: "Software & Apps",
    status: "seeking-help",
    location: "Parklands, Nairobi",
    creator: { id: "u7", name: "Tariq B." },
    missingResources: ["Skills & Knowledge"],
    imageUrl:
      "https://images.unsplash.com/photo-1535227983020-c5ddb69077bf?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-11-24",
  },
  {
    id: "p8",
    title: "Community center mural, primed but unpainted",
    description:
      "The wall is cleaned, patched and primed. I have the design approved but no experience painting at that scale and no scaffolding to reach the top half.",
    category: "Art & Design",
    status: "seeking-help",
    location: "Kololo, Kampala",
    creator: { id: "u8", name: "Imani C." },
    missingResources: ["Tools & Equipment", "Time"],
    imageUrl:
      "https://images.unsplash.com/photo-1507152927179-bc4ebfef7103?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-11-26",
  },
  {
    id: "p9",
    title: "Hand-pieced quilt top, needs batting and machine quilting",
    description:
      "Three months of hand-piecing finished. I don't own a long-arm machine and have never quilted a piece this large without it bunching.",
    category: "Crafts & Textiles",
    status: "seeking-help",
    location: "Mikocheni, Dar es Salaam",
    creator: { id: "u9", name: "Naomi P." },
    missingResources: ["Tools & Equipment", "Materials & Supplies"],
    imageUrl:
      "https://images.unsplash.com/photo-1506956191951-7a88da4435e5?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-11-27",
  },
  {
    id: "p10",
    title: "Backyard beehive colony needs a windbreak before winter",
    description:
      "The hive is healthy but exposed to wind on an open corner of the yard. I need someone who can help build a simple windbreak and knows enough about bees not to spook the colony doing it.",
    category: "Other",
    status: "seeking-help",
    location: "Karen, Nairobi",
    creator: { id: "u10", name: "Elijah G." },
    missingResources: ["Skills & Knowledge", "Time"],
    imageUrl:
      "https://images.unsplash.com/photo-1506306157100-14d5a344edf9?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-11-29",
  },
  {
    id: "p11",
    title: "Oral history podcast about the block, raw interviews only",
    description:
      "Eight hours of recorded interviews with longtime residents. I don't know how to clean up the audio or structure it into episodes.",
    category: "Music & Audio",
    status: "in-progress",
    location: "Old Town, Mombasa",
    creator: { id: "u11", name: "Zuri H." },
    missingResources: ["Skills & Knowledge", "Connections & Introductions"],
    imageUrl:
      "https://images.unsplash.com/photo-1508204586726-60e8c459e52d?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-12-01",
  },
  {
    id: "p12",
    title: "Family tree research, boxes of records but no website",
    description:
      "Years of genealogy research sitting in binders and a spreadsheet. I'd like a simple private website the whole family can browse, but I don't know where to start building one.",
    category: "Other",
    status: "paused",
    location: "Masaki, Dar es Salaam",
    creator: { id: "u12", name: "Devon W." },
    missingResources: ["Skills & Knowledge", "Connections & Introductions"],
    imageUrl:
      "https://images.unsplash.com/photo-1508204841652-6c134d77ce0c?q=80&w=1200&auto=format&fit=crop",
    createdAt: "2026-12-02",
  },
];

export const rescueDayEvents: RescueDayEvent[] = [
  {
    id: "e1",
    title: "December Rescue Day — Nairobi",
    date: "2026-12-13",
    startTime: "10:00",
    endTime: "14:00",
    venue: "Kilimani Community Hall",
    neighborhood: "Nairobi",
    capacity: 80,
    registered: 47,
  },
  {
    id: "e2",
    title: "January Rescue Day — Kampala",
    date: "2027-01-17",
    startTime: "10:00",
    endTime: "14:00",
    venue: "Ntinda Makerspace",
    neighborhood: "Kampala",
    capacity: 60,
    registered: 12,
  },
  {
    id: "e3",
    title: "February Rescue Day — Dar es Salaam",
    date: "2027-02-14",
    startTime: "10:00",
    endTime: "14:00",
    venue: "Mikocheni Community Hall",
    neighborhood: "Dar es Salaam",
    capacity: 80,
    registered: 3,
  },
];

export const upcomingRescueDay: RescueDayEvent = rescueDayEvents[0];
