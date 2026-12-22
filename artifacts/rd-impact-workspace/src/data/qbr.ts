// Quarterly Business Reviews and the all-R&D recap message for each quarter.
// Newest quarter first. The first entry is featured; the rest are grouped by year.
// Set a field to null to show "to be added".

/** A recap block: a plain paragraph, a sub-heading, or a bulleted / numbered list. */
export type RecapBlock = string | { heading: string } | { items: string[]; ordered?: boolean };

export interface QbrQuarter {
  id: string;
  quarter: string; // "Q2 2026" — the year is used to group quarters
  deck: { title: string; url: string | null };
  /** extra decks shared with the same recap */
  extraFiles?: { title: string; url: string }[];
  recap: {
    from: string;
    date: string; // YYYY-MM-DD
    subject: string;
    paragraphs: RecapBlock[];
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
    deck: { title: "R&D QBR Q1 2026", url: `${base}qbr/rd-qbr-q1-2026.pdf` },
    recap: {
      from: "Ashley Lester",
      date: "2026-05-27",
      subject: "R&D Q1 QBR Highlights",
      paragraphs: [
        "Here are two comments I received last week when showing demos that debuted at this quarter's R&D QBR. From a senior member of the Coverage team: \"I've been waiting for this for ten years.\" And from a risk manager at a large asset manager: \"Your demos have shown me the future of asset management.\"",
        "In this email, I want to share those demos with you, along with the other highlights of our Q1 2026 Quarterly Business Review. Six months ago, the message was \"Prototyping is the new PowerPoint.\" Last quarter, our P&G teams showed how we are using AI to build a new, faster, and more flexible factory. This quarter, our IRD teams took the lead in showing how we can fundamentally change our service to clients by building autonomous, agentic workflows. The clearest takeaway from our QBR was that now we need to take this work into production and get it into clients' hands.",
        "Our demos at this QBR focused on a particular question: what happens when we build tools that use autonomous AI. Instead of just assisting, autonomous AI acts, seeing something and deciding what to do next. Five teams demonstrated working agentic prototypes. Three showed how we can package MSCI's expertise directly into client workflows across ETF ideation, scenario analysis, and total portfolio construction. Two showed how agents can turbocharge the way we build our own models and data, producing fundamental company intelligence at scale and automating semi-liquid fund profiling. The quality of the work was outstanding, and on the client-facing prototypes, interest was immediate.",
        "Our next frontier is to accelerate the move from prototype to production.",
        { heading: "Highlights" },
        { ordered: true, items: [
          "The agentic shift redefines what we sell. When, as in our deep dives, AI takes autonomous, conditional decisions, we are creating a new class of product. We are seeing clients' use of MSCI's expertise evolve quickly from MSCI being a passive source of numbers – what we've done for our entire history – to starting to be a valuable source of information accessible through natural language (IndexAI Insights), to our future as something a client deploys into their own workflow, reducing their costs and increasing their efficiency.",
          "Our internal recursive improvement is accelerating. The Skills Hub now has over 25 MSCI skills, over 100 Anthropic skills, and more than 1,000 active users. Since the QBR, our new deployment of Skills – vetted by security, direct to Claude – has gone live. Our first Plug-in wraps the half dozen ideation skills into a single package for Researchers and Product teams. Replit is now our primary prototyping tool, and most of the demos at the QBR were built with it. On RiskServer, the team has nearly doubled AI-driven bug fix throughput and is still scaling.",
          "Our OneMSCI vision for R&D is progressing, particularly in our work on fine-grained understanding of business activities. This will be a pivotal new source of information, powering analytics, private assets and thematic indexes. Working together, our IRD teams finalized an AI Value Chain Taxonomy, mapped it to ten investable components, and created index simulations. There will be many more developments in this space.",
          "Velocity constraints remain. Token spending is increasing fast: we need to avoid spend limits impeding our progress while paying more attention to model choice and token usage. The Token-Compression Skill is a good place to start if you're not using it already. The AI tool landscape is also evolving rapidly, with R&D at the forefront of adoption. We continue to work with our cross-functional partners to ensure fast, effective and safe onboarding.",
          "There is more to life than AI, even now. Our crisis response during the Middle East conflict showcased the depth of our research capabilities: a dozen rapid publications across scenario analysis, supply chain risk, and credit stress testing, with CNBC and Barron's picking up the work.",
        ] },
        { heading: "Looking Ahead" },
        "Henry put two challenges to us. First, follow the money: start with a real investment problem, size the demand, and then determine what data and models are required. Every prototype needs to be grounded in a problem clients will pay to solve. Second, R&D should lead the work of understanding how the investment process itself is being reshaped by AI, and equipping clients with the research, models, and frameworks to navigate it.",
        { heading: "Your Role" },
        "Regardless of which part of R&D you work in, this quarter you should ask yourself:",
        { ordered: true, items: [
          "What are the opportunities you see to solve a major client or internal workflow problem using autonomous, agentic AI?",
          "Which prototype or workflow you own today is closest to production, and what would it take to get it there this quarter?",
        ] },
        "It's time for us to lead in turning our ideas into action.",
      ],
    },
  },
  {
    id: "q4-2025",
    quarter: "Q4 2025",
    deck: { title: "R&D QBR Q4 2025", url: `${base}qbr/rd-qbr-q4-2025.pdf` },
    recap: {
      from: "Ashley Lester",
      date: "2026-03-17",
      subject: "R&D Q4 QBR Highlights",
      paragraphs: [
        "I'm writing - somewhat belatedly - with highlights from our Q4 Quarterly Business Review. Over the past three quarters, we have been reshaping R&D. We have made real progress on our goal to become an innovation and AI-powered product development powerhouse. But much remains to be done: our gaol is to transform our speed, scale, and ambition. Two quarters ago, our message was \"Prototyping is the new PowerPoint.\" Last quarter: \"Build the factory.\" This quarter: \"The factory is running… and it's compounding.\"",
        "It is now unmistakable that AI is transforming the nature of work itself. That creates a potentially powerful synergy between internal and external transformation: the more we reinvent our own processes with AI, the more we can reinvent our clients' workflows and deliver new classes of products. That is MSCI's opportunity, and the QBR made it clear that R&D can - and will - lead the way.",
        { heading: "Highlights from the QBR" },
        { ordered: true, items: [
          "The concept of Recursive AI: We introduced this critical concept. The central idea is that our AI capabilities build on top of each other. Each capability we create frees capacity to create the next. Shared across teams, they compound. Chained together, they reach a tipping point where AI governs and improves its own output and eventually initiates the work itself.",
          "10x product development flywheel in action: The flywheel is no longer conceptual. It is delivering. In AI-accelerated Analytics delivery, we compressed implementation timelines and unlocked meaningful efficiency gains while meeting a critical client deadline. In Ratings Modernization, we rebuilt core architecture into a modular, AI-ready platform that is already delivering multi-million-dollar efficiencies and no-human-in-the-loop workflows. By one estimate, over 98% of the code R&D created was written by AI. These are not isolated wins. They show that when we incorporate AI into ideation, development, and production from the start, speed, productivity, and transformation reinforce each other. That is what 10x looks like in practice.",
          "Velocity Constraints: Budget, security, and entitlement processes remain sequential bottlenecks. Henry heard us and agreed that they must change. We are working with cross-functional partners to build a more direct product development pipeline and resolving these as a connected chain, not isolated gates.",
        ] },
        { heading: "Looking Ahead" },
        "Alvise put the challenge directly to R&D: MSCI is looking to us to productionize our IP faster with AI. Our ideation speed has leapt forward; the path from prototype to production must now match it.",
        "My own view is that our opportunity goes beyond making current products faster. It's a fundamental shift in what business MSCI is in: from information services to expertise-as-a-service. Today, clients buy our risk models and hire their own analysts to interpret them. What if instead, they could hire our risk team? By that I don't mean our people but multi-agentic workflows that can build complete teams: data and operations, quant analysis, risk interpretation, stress-testing, and front-office engagement. The full capability, on demand, customized to the client's needs. This isn't a cost-cutting story, instead it's an entirely new capability that wasn't possible before. We have the trust, the data, the models, and the expertise. The question is whether we can package it into something clients can actually employ. That is the frontier we should be moving toward.",
        { heading: "Your role" },
        "I will leave you with two questions:",
        { ordered: true, items: [
          "What workflow in your daily work can become a reusable capability that others build on?",
          "What would an AI-powered team look like for a client in your domain and can MSCI build that expertise?",
        ] },
        "The factory is running. Now let's build what only we can build.",
      ],
    },
  },
  {
    id: "q3-2025",
    quarter: "Q3 2025",
    deck: { title: "R&D QBR Q3 2025", url: `${base}qbr/rd-qbr-q3-2025.pdf` },
    extraFiles: [{ title: "Quality & Metrics deck", url: `${base}qbr/rd-qbr-q3-2025-quality-metrics.pdf` }],
    recap: {
      from: "Ashley Lester",
      date: "2025-11-26",
      subject: "R&D Quarterly Update: Accelerating Our Transformation",
      paragraphs: [
        "I'm excited to share an update from our Q3 Quarterly Business Review. Our goal this quarter was to demonstrate the speed and scale of AI's effect on our innovative capacity. An innovative company needs each element of the innovation process to act quickly and in tandem with the other elements, from technical insight to prototype to production – and, crucially, business. In our QBR, our demos and our appreciation of client problems convincingly showed that many researchers are seizing the opportunity that AI provides. I urge all of you to watch the demos and be inspired.",
        "Last quarter, Henry acknowledged R&D's shift toward becoming a product development powerhouse—moving from presentations to prototypes. This quarter, he recognized that we've accelerated that transformation by embedding AI throughout our work. We're fundamentally changing how innovation happens at MSCI with the speed and sophistication the market now demands.",
        { heading: "Two Strategic Priorities" },
        { ordered: true, items: [
          "Speed to Scale: Together with our colleagues in other functions, we're fixing critical inefficiencies in infrastructure, prototyping-to-production workflows, and release processes. Our task is not just to have more ideas, or even to have more profitable ideas: it is to build an AI-powered factory to execute those ideas quickly and scalably. The QBR deck demonstrates the early stages of this transformation in action.",
          "Client Perspective First: The winners in the AI revolution will not be those who build \"products\" in the abstract. They will be those who best recognise the needs of clients, whether we identify them through a business segment lens or a client workflow lens. Our Investment Trends publication exemplifies this approach: aggregate insights in ways that make sense to clients, positioning R&D as the firm's strategic intelligence on market trends, client behavior, and emerging opportunities.",
        ] },
        { heading: "Your Role" },
        "You've built the prototypes and demonstrated what's possible. Now, think systematically about how clients will use what we build, how we'll service it, and how it fits into the unified MSCI platform.",
        "Together with Product, we have created a place within the Product Innovation workflow in JIRA to register and track the progress of our ideas – all of you are entitled to use it and have received training in its use. In an age of idea abundance, being systematic and disciplined about registering and tracking our ideas is what will empower all of us to drive profitable change.",
        { heading: "Looking ahead" },
        "As usual, Henry framed the challenge in front of us succinctly: we need to operate at the pace and standards of tech companies, not financial data providers. The urgency is real. The opportunity is extraordinary.",
        "Let's accelerate together.",
      ],
    },
  },
  {
    id: "q2-2025",
    quarter: "Q2 2025",
    deck: { title: "R&D QBR Q2 2025", url: `${base}qbr/rd-qbr-q2-2025.pdf` },
    recap: {
      from: "Ashley Lester",
      date: "2025-08-08",
      subject: "R&D Quarterly Update",
      paragraphs: [
        "I'm delighted to share with you the deck from our Q2 Quarterly Business Review. At the QBR, we demonstrated how seriously we've taken the challenge of becoming a product development powerhouse. Henry's positive reception of our progress reinforces that we're on the right trajectory toward transforming R&D's role at MSCI.",
        "This quarter marked a significant shift in how we approach innovation. We've moved beyond presentations to tangible demonstrations, embracing the principle that prototyping is the new PowerPoint. Our commitment to taking ownership of ALL parts of the development process—from initial concept through working prototype—was well received by Henry and the leadership team.",
        { heading: "Key Developments" },
        "Demonstration-Driven Development: As you will see in the attached deck, the strategic role of visible, iterative demos in showcasing our capabilities has become central to our approach. We no longer have to just describe our ideas: we can rapidly transform ideas into tangible solutions that we can show.",
        "AI in Development: Building on the importance of our AI tool adoption, we recognize that while technology has made development faster, cheaper, and more customized, effective prototyping requires coordination and structure. We are now developing a robust technology platform that enables systematic prototyping while maintaining the agility that drives innovation. Equally important, we are working with our colleagues in Product to develop a structured framework that both encourages innovation and helps us drive the firm towards its commercial goals.",
        { heading: "Looking Ahead" },
        "Looking ahead, our task is to combine innovation with commercial impact. As Researchers, we must always maintain our inquisitive, curious and innovative spirit. And - not but - as members of the R&D function, we must combine that spirit with a commitment to delivering on MSCI's strategic and commercial goals.",
        "Today, you have the tools to innovate as never before, from ChatGPT to Cursor AI. It is your responsibility and your great opportunity to use them today. Meanwhile, the R&D and Product leadership teams are putting in place clearer pathways for your innovations to reach their full commercial and client potential.",
        "Your expertise, combined with our evolving innovation framework, positions R&D to be the driving force behind MSCI's next generation of client-centric solutions. Henry, the MC and Product Heads are waiting with enthusiasm to see what we as subject matter experts, researchers and innovators will do next to deliver value for MSCI's clients.",
        "Continue to think boldly, prototype creatively and iterate rapidly towards solutions that bring value to our clients and shareholders.",
      ],
    },
  },
  {
    id: "q1-2025",
    quarter: "Q1 2025",
    deck: { title: "R&D QBR Q1 2025", url: `${base}qbr/rd-qbr-q1-2025.pdf` },
    recap: {
      from: "Ashley Lester",
      date: "2025-05-12",
      subject: "R&D Quarterly Update",
      paragraphs: [
        "I'm pleased to share an update from our Q1 Quarterly Business Review (QBR). Our Central Theme: Scaling Innovation – Development, Quality, and Measurement demonstrated how our reorganization is enabling us to systematically develop, measure, and scale innovation across MSCI.",
        "Baer and Henry responded enthusiastically to our presentation. Our ability to rapidly address tariff uncertainty with actionable content showcased our agility, while our prototype-driven approach emphasized our new paradigm: experiment early and fail quickly. Our new KPI framework (covering client centricity, development, quality, thought leadership, AI adoption, and employee engagement) establishes clear metrics for our collective success.",
        "The QBR highlighted how R&D has focused on scaling innovation through three critical pillars: robust development processes, unwavering quality standards, and comprehensive measurement frameworks. This structured approach allows us to ensure consistent delivery excellence, accelerate our development pipeline from concept to market-ready solutions, and quantify our impact using key KPIs.",
        "Highlights from the session included:",
        { items: [
          "Tariff Response: We agilely generated actionable, timely thought leadership that helped clients navigate the changing tariff landscape, transforming market challenges into strategic opportunities.",
          "Development-Focused Product Evolution: We've strengthened our approach to the full development lifecycle – from conceptualization to prototype building and product-market fit validation before committing to full-scale investment.",
          "MSCI AI Taskforce Initiative: We announced the formation (with the other functions) of a dedicated AI taskforce. The taskforce will build an AI factory to unlock the gains in efficiency and client-centricity that this technology enables. It will drive near-term value through its ambitious deliverables over the next 12 months, as well as laying a foundation for future growth.",
          "Quality Commitment & Measurable Impact: We've established new quality benchmarks and robust KPIs to measure the impact of our R&D initiatives, ensuring accountability and demonstrable value.",
        ] },
        { heading: "Your Role in Our Transformation" },
        "Throughout our QBR, and in subsequent meetings, Henry has made his expectation of R&D at this time crystal clear: we in R&D must be a product development powerhouse. Our ideas list ensures a smooth and transparent pipeline of creativity from R&D to the rest of MSCI. We must now go further and adopt an ambitious program of prototyping to bring our ideas to life. In so doing, we will constructively challenge our colleagues in other functions to move faster, think bigger, and adapt more boldly.",
        "We are witnessing a profound change in the limits of the possible in product development. Using AI tools available to researchers at MSCI, such as ChatGPT o3 and Cursor AI, it is possible to go from an idea to a working prototype within hours rather than months.",
        "You should be actively using these tools: when you do, you personally can have a dramatic effect on product innovation. If you have an idea, you should speak up to your manager and advocate for it, or just take some extra time to work on it yourself. MSCI wants product innovation now and you hold the keys in your hands.",
        "We are raising the bar for what we expect researchers to deliver. Our challenge is to produce better, more client-centric ideas and use the tools available to us to bring them to reality as quickly and efficiently as possible. I have great confidence in the ability of you, my fellow researchers, to respond to this challenge. I can't wait to see how your expertise and commitment flourish into bold new product development in the coming months.",
      ],
    },
  },
  {
    id: "q4-2024",
    quarter: "Q4 2024",
    deck: { title: "R&D QBR Q4 2024", url: `${base}qbr/rd-qbr-q4-2024.pdf` },
    recap: {
      from: "Ashley Lester",
      date: "2025-01-17",
      subject: "R&D Q4 Quarterly Business Review",
      paragraphs: [
        "I am writing to share with you the deck from our Q4 Quarterly Business Review (QBR), a practice which I hope to follow every quarter. Our theme this quarter was \"R&D - Driving Transformation: Innovation, Ideation, and Product Development.\" We sought to highlight how our reorganization and renaming is starting to drive a fundamental change in our function.",
        "Our presentation was warmly received by QBR participants including Henry. Our AI demos and our new approach to publishing both stimulated particularly lively conversation, and you will be hearing more from me on both these topics in coming weeks.",
        "The QBR demonstrated how the reorganization has enhanced our ability to focus on critical priorities, particularly the urgency to scale AI and our heightened focus on the \"development\" of our products. By centering on innovation, ideation, and product development, we showcased the tangible impact of our work, in collaboration with other functions.",
        "Key highlights from the session included:",
        { items: [
          "Scalable Innovation with AI at the Core: Discussions illustrated how AI is now driving our ability to achieve scalability, operational efficiency, and above all, client impact.",
          "Transformative Product Development: The content showcased how we're turning our 2025 investment trends into transformative solutions that address client needs.",
          "Systematic Ideation for Strategic Alignment: The benefits of a unified approach to ideation along with the product organization were evident, showing how we're leveraging the reorg to focus on \"developing\" our products alongside our functional partners.",
        ] },
        "The session reinforced the message that our reorganized R&D is pursuing our goals with renewed focus and urgency. Our mission in R&D is to drive the creation, maintenance and usability of MSCI's intellectual property on behalf of our clients. Since rejoining MSCI, I have been inspired by my talented and creative colleagues in R&D. I trust that the efforts and creativity of each of you will ensure the success of our mission.",
      ],
    },
  },
];

export const qbrYear = (q: QbrQuarter) => q.quarter.split(" ").pop() ?? "";
