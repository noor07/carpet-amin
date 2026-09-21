export type JournalLink = { label: string; href: string };

export type JournalBlock =
  | string
  | { heading: string }
  | { links: JournalLink[] };

export type JournalPost = {
  slug: string;
  title: string;
  excerpt: string;
  image: string;
  tag: string;
  content: JournalBlock[];
  ctaHref?: string;
  ctaLabel?: string;
};

export const journalPosts: JournalPost[] = [
  {
    slug: "inside-the-looms-of-bhadohi",
    title: "Inside the Looms of Bhadohi",
    excerpt:
      "A look at the multi-generational workshops where every SUNDUS rug begins as raw wool and silk.",
    image: "/images/craft/traditional-loom.jpg",
    tag: "Craft",
    content: [
      "Bhadohi, in India's Uttar Pradesh region, has been one of the world's centers of hand-knotted carpet weaving for centuries. The town and its surrounding villages are home to generations of weaving families, many of whom learned the craft from a parent or grandparent standing at the same loom.",
      "A hand-knotted rug begins not on the loom but with the wool and silk itself — sorted, spun, and dyed before a single knot is tied. From there, a design is translated into a graph the weaver can follow row by row, tying each knot by hand and trimming the pile as the rug grows.",
      "Depending on the size and knot density of a piece, a single rug can take anywhere from a few weeks to several months to complete. It's slow, deliberate work — and it's the reason no two hand-knotted rugs, even of the same design, are ever quite identical.",
      "When we say a SUNDUS rug is handcrafted in Bhadohi, this is what that means in practice: real looms, real hands, and a technique passed down rather than taught in a factory training manual.",
    ],
  },
  {
    slug: "erosion-as-design-language",
    title: "Erosion as Design Language",
    excerpt:
      "How geological time and natural erosion inform the Material Memory collection's abstract compositions.",
    image: "/images/rugs/grand-canyon.jpg",
    tag: "Design",
    content: [
      "Erosion is slow, and it doesn't announce itself. A canyon wall, a riverbed, a stretch of weathered stone — each is shaped over centuries by forces too gradual to see happening, only to notice afterward.",
      "The Material Memory collection borrows that logic. Rather than depicting a landscape literally, each design translates the feeling of erosion — layered tone, soft transitions, texture that seems to have been worn into place rather than drawn — into a hand-knotted surface.",
      "This is part of why we describe these pieces as textile objects rather than decorative rugs. A rug like Grand Canyon isn't trying to picture a place; it's trying to hold the same quality of time that shaped one — sediment, pressure, and the slow accumulation of change.",
      "Practically, this means color transitions that shift gradually rather than in hard blocks, and pile texture that varies across the surface to suggest depth and erosion rather than a flat, uniform field.",
    ],
  },
  {
    slug: "styling-with-heritage-textiles",
    title: "Styling with Heritage Textiles",
    excerpt:
      "Pairing Mughal-inspired florals with contemporary interiors, without losing their cultural roots.",
    image: "/images/rugs/heritage-garden.jpg",
    tag: "Interiors",
    content: [
      "Rugs from our Heritage collection draw on Mughal garden design and Persian textile archives — ornate, symmetrical, and rich with color. Pieces like this can feel intimidating to place in a contemporary room, but the opposite is usually true: a strong pattern like this works best as the one loud element in an otherwise quiet space.",
      "Pair a Heritage rug with plain, textural furnishings — linen, raw wood, unlacquered brass — rather than competing patterns. The rug should read as the room's single moment of ornament, not one of several.",
      "Color is the easiest way in. Pull one secondary tone from the rug — a terracotta, a gold, a deep green — and repeat it once elsewhere in the room, in a cushion or a piece of art, so the rug feels connected to the space rather than dropped into it.",
      "Above all, resist the instinct to modernize a heritage pattern into the background. These designs carry real cultural history — Mughal garden motifs, Persian archival patterns — and they read best when given room to be seen, not muted to match a trend.",
    ],
  },
  {
    slug: "hand-knotted-vs-hand-tufted-rugs",
    title: "Hand-Knotted vs. Hand-Tufted: What's the Difference?",
    excerpt:
      "Two rugs can look similar in a photo and be entirely different objects. Here's how to tell, and why it matters.",
    image: "/images/craft/hand-knotting-macro.jpg",
    tag: "Craft",
    content: [
      "\"Handmade\" covers a wide range of construction methods, and two of the most commonly confused are hand-knotted and hand-tufted. They can look similar in a photograph, but they're built very differently — and that difference affects durability, feel, and lifespan.",
      "A hand-knotted rug is built one knot at a time on a loom, with the pile and the foundation created together as a single woven structure. There is no backing or glue holding it together — the knots themselves are the rug. This is the slower, more labor-intensive method, and it's what every SUNDUS rug is built from.",
      "A hand-tufted rug, by contrast, is made by punching yarn through a pre-stretched fabric backing using a handheld tufting gun, then securing the yarn with a layer of adhesive and a secondary backing cloth. It's faster to produce and generally less expensive, but the adhesive backing means the rug can shed more over time and typically has a shorter lifespan.",
      "Neither method is wrong — they simply serve different purposes and price points. But if you're investing in a rug meant to last decades and be passed down, the construction method is worth asking about directly, because it isn't always obvious from a listing photo alone.",
    ],
  },
  {
    slug: "how-to-choose-a-rug-size-for-a-living-room",
    title: "How to Choose a Rug Size for a Living Room",
    excerpt:
      "The most common rug mistake isn't the design — it's the size. A simple way to get it right.",
    image: "/images/interiors/product-page-livingroom.jpg",
    tag: "Interiors",
    content: [
      "More living rooms are undersized on their rug than on anything else in the space. A rug that's too small makes furniture look like it's floating, disconnected from the rest of the room — and it's the single most common styling mistake we see.",
      "The general rule: at minimum, the front legs of your sofa and chairs should rest on the rug, anchoring the seating group together. Where the room allows, all four legs of every piece resting on the rug reads as more intentional and pulls the space together further.",
      "As a starting point for a standard living room, an 8' x 10' rug suits a sofa and two chairs comfortably; a 9' x 12' or 10' x 14' gives a larger seating arrangement, or a room with a sofa and sectional, enough room to feel proportional rather than cramped.",
      "Every SUNDUS design is available in multiple standard sizes, listed on each product page, and can be produced to a fully custom dimension for a specific room. If you're unsure which size fits your space, our team is glad to help you work it out before you order.",
    ],
    ctaHref: "/rug-placement-studio",
    ctaLabel: "Try the Rug Placement Studio",
  },
  {
    slug: "2026-rug-trends",
    title: "2026 Rug Trends: Earthy, Abstract & Texture-First Design",
    excerpt:
      "Why earth-toned, texture-forward, abstract rugs are defining interiors in 2026 — and how the Material Memory collection got there first.",
    image: "/images/rugs/eroded-light.jpg",
    tag: "Design",
    content: [
      "Every year brings a new rug trend report, and most of them are forgettable. This one is different, because it happens to describe a design language SUNDUS has been building since the first Material Memory pieces — not a look we're chasing after the fact.",
      { heading: "Earthy Palettes Are Replacing Cool Grays" },
      "For much of the last decade, interiors leaned cool: grays, whites, the occasional black accent. 2026 is warming up. Terracotta, sage, clay, sand, and ochre are showing up in rooms that would have stayed neutral-gray a few years ago — palettes that read as grounded and lived-in rather than showroom-sterile.",
      { heading: "Texture Is the New Pattern" },
      "Where a room used to make its statement through a bold print, it's increasingly making it through touch — a looped wool, a sculpted pile, a surface that changes character depending on the light. A textured rug does the visual work a patterned one used to, without competing with anything else in the room.",
      { heading: "Abstract Over Literal" },
      "Landscape and nature-inspired design is having a moment, but the strongest pieces aren't literal depictions — they're impressions. A rug doesn't need to picture a canyon to carry the feeling of one: the layering, the sediment-like color transitions, the sense of time passing across a surface.",
      { heading: "Where Material Memory Fits This Moment" },
      "This is, more or less, a description of the Material Memory collection's founding idea. Grand Canyon translates erosion and sediment into tone rather than image. Eroded Light works entirely in soft, atmospheric transitions. Amazon Rainforest and Natural Aztec use texture and earthen color to do what a literal print never could. None of these designs were built to chase a 2026 trend report — they were built around the same instinct the trend is now describing.",
      { links: [
        { label: "Grand Canyon", href: "/collections/grand-canyon" },
        { label: "Eroded Light", href: "/collections/eroded-light" },
        { label: "Amazon Rainforest", href: "/collections/amazon-rainforest" },
        { label: "Natural Aztec", href: "/collections/natural-aztec" },
      ] },
    ],
    ctaHref: "/collections#material-memory",
    ctaLabel: "Explore Material Memory",
  },
  {
    slug: "how-much-does-a-hand-knotted-rug-cost",
    title: "How Much Does a Hand-Knotted Rug Cost? A Buyer's Guide to Pricing",
    excerpt:
      "What actually drives hand-knotted rug pricing — material, knot density, size, and design complexity.",
    image: "/images/craft/wool-silk-skeins.jpg",
    tag: "Craft",
    content: [
      "It's one of the first questions any serious buyer asks, and one of the hardest to get a straight answer to, because \"it depends\" is genuinely true here. What follows is what it depends on, in plain terms.",
      { heading: "The Four Things That Actually Drive Price" },
      "Material is the biggest factor. Wool is the workhorse of hand-knotted rugs — durable, forgiving, and the most cost-efficient natural fiber to knot with. Silk costs meaningfully more, both because the raw fiber is more expensive and because its finer strands take longer to knot at the same density. A wool-silk blend sits between the two, using silk selectively — often in the pattern's highlights — to keep cost more controlled while still getting some of silk's sheen.",
      "Knot density is next. More knots per square inch means more time on the loom for the same size rug, which means more labor cost. It also means finer detail and, generally, a longer-lasting pile.",
      "Size matters in the obvious way — more material and more knots — but not always linearly. A small, highly detailed rug can cost more per square foot than a larger, simpler one.",
      "Design complexity is the one buyers underestimate most. A solid or simply patterned rug can run 20–30% less per square foot than an intricately patterned piece in the exact same material and construction, purely because of how much longer an elaborate design takes a weaver to execute correctly.",
      { heading: "Why Hand-Knotted Costs More Than Machine-Made" },
      "A hand-knotted rug is built one knot at a time, by hand, over weeks or months. A machine-made rug is woven in minutes. That labor difference is most of what you're paying for — and it's also why a well-made hand-knotted wool rug can last 25 to 50 years with proper care, while most machine-made rugs are considered disposable within a decade.",
      { heading: "What This Looks Like at SUNDUS" },
      "Every SUNDUS rug lists its material, knot density (150–200 KPSI across the current collection), and lead time on its product page, specifically so you're not guessing at what's driving the number on a quote. Fractured Jade Tablet, for instance, is knotted in New Zealand wool and mulberry silk; Dari Rug Uttar Pradesh uses a cotton and wool blend suited to its flatter, more traditional construction; Eroded Light is cashmere wool and silk, chosen for how it holds soft tonal transitions.",
      { links: [
        { label: "Fractured Jade Tablet — Wool & Silk", href: "/collections/fractured-jade-tablet" },
        { label: "Eroded Light — Cashmere & Silk", href: "/collections/eroded-light" },
        { label: "Dari Rug Uttar Pradesh — Cotton & Wool", href: "/collections/dari-rug-uttar-pradesh" },
      ] },
      "For an exact quote on a specific size or material, our team can walk you through pricing for your project directly.",
    ],
    ctaHref: "/trade",
    ctaLabel: "Request Pricing for a Project",
  },
  {
    slug: "wool-vs-silk-rugs",
    title: "Wool vs. Silk Rugs: Which Should You Choose?",
    excerpt:
      "The real differences between wool and silk hand-knotted rugs — durability, sheen, cost, and where each performs best.",
    image: "/images/craft/hands-weaving-loom.jpg",
    tag: "Craft",
    content: [
      "Neither material is universally better — a wool rug and a silk rug are built to do different jobs, and the right choice depends on the room, not just the look.",
      { heading: "Wool: Built for Everyday Life" },
      "Wool is naturally resilient, stain-resistant, and forgiving underfoot, which is exactly why it's the foundation of most hand-knotted rugs, including every SUNDUS design. It handles daily foot traffic well and tends to hide the ordinary wear of a lived-in room rather than show it.",
      { heading: "Silk: Built to Be Seen" },
      "Silk brings a sheen and softness wool can't match — its fibers catch light in a way that gives a rug real depth and shimmer, especially in a design's finer details. The tradeoff is durability: silk crushes more easily underfoot and is better suited to a formal, lower-traffic room than a busy hallway.",
      { heading: "Wool-Silk Blends: Both, in Balance" },
      "Most of our designs use a wool-silk blend for exactly this reason — wool as the durable base, with silk used selectively to bring out highlights, veining, or a pattern's finer lines. It's a practical middle ground: most of wool's resilience, some of silk's visual richness.",
      { heading: "Which Rooms Suit Which Material" },
      "A wool-forward rug is the safer choice for a living room, hallway, or anywhere with regular traffic. A silk-heavy piece reads best in a formal dining room, a primary bedroom, or anywhere it will be seen more than walked on.",
      { heading: "Materials Across the SUNDUS Collection" },
      "Every design pairs its materials to its purpose — here's exactly what each rug is knotted from:",
      { links: [
        { label: "Fractured Jade Tablet — New Zealand Wool & Mulberry Silk", href: "/collections/fractured-jade-tablet" },
        { label: "Whale Compression — Tibetan Wool & Himalayan Wool", href: "/collections/whale-compression" },
        { label: "Grand Canyon — Afghan Handspun Wool & Silk", href: "/collections/grand-canyon" },
        { label: "Amazon Rainforest — Himalayan Wool & Bamboo Silk", href: "/collections/amazon-rainforest" },
        { label: "Natural Aztec — Undyed Wool & Cotton", href: "/collections/natural-aztec" },
        { label: "Eroded Light — Cashmere Wool & Silk", href: "/collections/eroded-light" },
        { label: "Heritage Garden — Himalayan Wool & Mulberry Silk", href: "/collections/heritage-garden" },
        { label: "Lotus Royale — New Zealand Wool & Silk", href: "/collections/lotus-royale" },
        { label: "Dari Rug Uttar Pradesh — Cotton & Wool Blend", href: "/collections/dari-rug-uttar-pradesh" },
        { label: "Jaipur Pink City — Himalayan Wool & Viscose", href: "/collections/jaipur-pink-city" },
      ] },
    ],
    ctaHref: "/collections",
    ctaLabel: "Browse the Full Collection",
  },
  {
    slug: "how-to-tell-if-a-rug-is-hand-knotted",
    title: "How to Tell If a Rug Is Really Hand-Knotted",
    excerpt:
      "A few practical checks — from the back of the weave to the fringe — before you take a seller's word for it.",
    image: "/images/craft/rolled-rug-fringe.jpg",
    tag: "Craft",
    content: [
      "\"Hand-knotted\" gets used loosely in rug listings, sometimes accurately and sometimes not. A few checks, most of which take under a minute, will tell you what you're actually looking at.",
      { heading: "Check the Back First" },
      "This is the single most reliable test. Flip the rug over: on a genuine hand-knotted piece, the back should mirror the front's pattern almost exactly, with individual knots visible and no separate fabric backing glued or sewn underneath. If there's a solid backing material covering the reverse, it isn't hand-knotted — it's tufted or machine-made, whatever the listing says.",
      { heading: "Look at the Fringe" },
      "On a real hand-knotted rug, the fringe isn't a trim — it's the exposed warp threads that form the rug's own foundation, continuous with the body of the piece. If you can see the fringe is stitched or glued onto a separate edge, that's a machine-made or tufted rug dressed up to look otherwise.",
      { heading: "Feel for Natural Variation" },
      "Genuine hand-knotted rugs, especially those dyed with natural pigments, often show subtle tonal shifts across the surface — a lighter or darker patch where dye lots changed slightly. This is called abrash, and it's a mark of authenticity, not a flaw. A perfectly uniform, machine-consistent color field is more often a sign of synthetic dye and machine production.",
      { heading: "Be Wary of Prices That Seem Too Good to Be True" },
      "A hand-knotted rug represents weeks to months of skilled labor. If a room-sized piece is priced like a big-box machine-made rug, it almost certainly isn't hand-knotted, regardless of what the listing claims.",
      { heading: "What This Looks Like in a SUNDUS Rug" },
      "Every SUNDUS rug is knotted on a loom in our own workshop in Bhadohi, with the natural variation, genuine fringe, and knot-mirrored backing described above — not approximations of them. If you have a specific question about a piece before you order, we're glad to answer it directly.",
    ],
    ctaHref: "/faq",
    ctaLabel: "Read More FAQs",
  },
  {
    slug: "custom-rug-commission-process",
    title: "Inside a Custom Rug Commission: Brief to Delivery",
    excerpt:
      "What actually happens when you commission a custom hand-knotted rug — consultation, design, deposit, and production, step by step.",
    image: "/images/craft/hands-clipping-tool.jpg",
    tag: "Trade",
    content: [
      "A fully custom rug can feel like an open-ended process from the outside. In practice, it follows four fairly concrete steps, and knowing them upfront makes the whole thing far less abstract.",
      { heading: "Step 1: The Brief" },
      "It starts with your project — the room, the palette, the mood you're working toward, and any dimensional constraints. We'll help you decide whether an existing Material Memory or Heritage design can be adapted, or whether the project calls for something built from scratch.",
      { heading: "Step 2: Design & Material Selection" },
      "Next comes the specifics: color, size, pile height, and material — wool, silk, or a blend suited to the room's traffic and the look you're after. You'll review and approve a final specification before anything goes on the loom, so there's no ambiguity about what's being produced.",
      { heading: "Step 3: Deposit & Production" },
      "A 50% deposit begins hand-knotting in our Bhadohi workshop. Standard collection pieces run 8–10 weeks from this point; fully custom designs may take longer depending on size and complexity, and we'll give you a realistic estimate before production starts, not just a best case.",
      { heading: "Step 4: Balance & Delivery" },
      "The remaining balance is due before your rug ships, and we coordinate delivery to your project site from there. Throughout the process, you have a direct point of contact rather than a support queue — for a piece that takes months to make, that continuity matters.",
    ],
    ctaHref: "/trade",
    ctaLabel: "Apply for a Trade Account",
  },
];

export function getJournalPost(slug: string): JournalPost | undefined {
  return journalPosts.find((p) => p.slug === slug);
}
