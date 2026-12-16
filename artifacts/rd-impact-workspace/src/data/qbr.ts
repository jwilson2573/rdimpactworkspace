// Quarterly Business Reviews and the all-R&D recap message for each quarter.
// Newest quarter first. The first entry is shown by default; the rest appear under "See all quarters".
// Set a field to null to show "to be added".

export interface QbrQuarter {
  id: string;
  quarter: string;
  deck: { title: string; url: string | null };
  recap: {
    from: string;
    date: string; // YYYY-MM-DD
    subject: string;
    paragraphs: string[];
  } | null;
}

const base = import.meta.env.BASE_URL;

export const qbrQuarters: QbrQuarter[] = [
  {
    id: "q2-2026",
    quarter: "Q2 2026",
    deck: { title: "R&D QBR Q2 2026", url: `${base}qbr/rd-qbr-q2-2026.pdf` },
    recap: {
      from: "Ashley Lester",
      date: "2026-09-07",
      subject: "Q2 R&D QBR Recap and Thoughts",
      paragraphs: [
    "I am writing to you this quarter, as always, to share with you our QBR deck, along with my observations on the meeting itself and its broader implications for our strategy.",
    "Over recent quarters, we have used our QBR to highlight important changes in R&D's capabilities, particularly those associated with AI. We have demonstrated our capacity to build core elements of MSCI's platform, to visualise data and models, and more.",
    "This quarter, our focus was on the core function of R&D: creation of unique IP for use by our clients.",
    "Amidst much that is changing, MSCI's core mission does not. MSCI creates valuable intellectual property and sells it to its clients. That mission places researchers at the heart of MSCI in a way that is almost unique amongst financial firms.",
    "For the QBR, we prepared - perhaps we over-prepared! - seven deep dives, each highlighting a different element of our IP creation.",
    "The first two deep dives focused on Platform IP: the infrastructure we build that allows us to do our research work, and then to get it into production. One of these deep dives (Data CoPilot) focused on speeding ourselves up internally, while the other (Customisation with Governance) showed how our new ability to run custom risk models involves producing far more of value to our clients than just a covariance matrix.",
    "The others focused on Content IP: our data, methodologies and signals. We have made incredible strides in accelerating our creation of Content IP. The deep dives spanned new and far more sophisticated indexes, including long-short quant and sophisticated option-strategies; data and models that can trace from geopolitical shocks such as the closure of the straits of Hormuz to company-level impacts; new data-sets covering thousands of corporate activities that will allow us to build new thematic indexes and analytical models; the use of AI in developing radically new risk models; and daily pricing of private assets.",
    "It's worth stepping back a moment and thinking about just how much intellectual achievement that list represents. As researchers, this should make us incredibly proud.",
    "This is MSCI, so now that we've stepped back and basked, we need to dig in to what still needs to improve. This is where most of the discussion at the QBR was focused. Remember - as a firm, we need to go from roughly 50 new products a year, to about 200 this year, to 300 next year. And not just any new products: new products that real-world investors will pay good money to consume. For MSCI to succeed, R&D will need to play a central role in almost all of these, and initiate many.",
    "Our basic device for thinking about our product pipeline is to break it into two halves: going from an idea to a prototype, and going from a prototype to production.",
    "Although obstacles remain, we've made good progress on going from idea to prototype. Getting Replit access has empowered many researchers to create new visualisations of data and models, new workflow tools and more. I expect more Replit licences to be distributed shortly, so if you haven't yet been able to try Replit I urge you to do so as soon as you can. Getting easy, AI-native research access to data is the next big item on the agenda, and I expect productivity to soar when we get that done. Data CoPilot, one of the deep dives in the QBR, is an important step in this direction.",
    "Going from prototype to production is still hard work. The pipeline is wider than it was, but is still too narrow. Being frank with you, this can create tensions across teams. We've encouraged researchers to have and pursue more ideas. At the same time, our colleagues in Product are under enormous pressure to ensure a rapid and predictable flow of new products, the ideas for many of which come from outside R&D. Product, R&D, Data and Technology are working together on a critical project called ATOM (Agentic Target Operating Model) to widen the pipeline. Until we do - and even afterwards - open, clear and frequent communication is the best way to build trust and confidence across teams. I particularly urge all of you to write down your ideas as clearly as possible - advances in AI have made this much easier than before. In addition to our Ideation Skills, the firm appears to be converging on PR-FAQs as a way to describe product ideas - and there is a Skill to help you with this. (A PR-FAQ is a combined Press Release and FAQ document pioneered by Amazon that describes a new product as though it has already been built.)",
    "MSCI's commitment to research-driven innovation is foundational. Earlier this year, the R&D leadership team committed for the first time to measuring our collective impact in commercial terms - you can find the new KPIs in the QBR documents. There are 112 active ideas in the queue worth $579M, and across our initiatives 26% span more than one product line, 61% reach more than one client segment and 36% are AI native. We have also committed to KPIs showing our progress towards a modern, AI-enabled platform, which you can also find in the QBR.",
    "We are living through a time of massive change, which all of us - including me - often find unsettling. But the one sure way to be overtaken by change is to pretend it's not happening. Instead, we have to embrace the sheer excitement of the moment and see the enormous possibilities it opens for us. I like the old Chinese story about the general who led his troops to ultimate victory by telling them \"We are riding a tiger, and it is impossible to dismount. The only way out is to carry through to the end.\"",
    "There's nowhere else where I would rather be riding the AI tiger than right here in R&D at MSCI - I hope you share the excitement, and seize the opportunities.",
      ],
    },
  },
  {
    id: "q1-2026",
    quarter: "Q1 2026",
    deck: { title: "R&D QBR Q1 2026", url: null },
    recap: null,
  },
  {
    id: "q4-2025",
    quarter: "Q4 2025",
    deck: { title: "R&D QBR Q4 2025", url: null },
    recap: null,
  },
];
