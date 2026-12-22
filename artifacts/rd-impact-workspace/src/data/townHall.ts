// Town Hall summaries shown at the top of "Stay in the loop". Newest first.

export interface TownHallPoint {
  /** short bold lead-in */
  lead: string;
  text: string;
}

export interface TownHall {
  id: string;
  date: string; // YYYY-MM-DD
  title: string;
  sections: { heading: string; points: TownHallPoint[] }[];
}

export const townHalls: TownHall[] = [
  {
    id: "town-hall-2026-11-30",
    date: "2026-11-30",
    title: "Henry & Ashley Town Hall",
    sections: [
      {
        heading: "Summary: what Henry said",
        points: [
          { lead: "R&D is where MSCI starts.", text: "Henry's view is that nothing of significance happens at MSCI without R&D first understanding a client's investment problem and building a model to address it. He uses \"model\" broadly: methodologies, benchmark indexes, ESG Ratings, etc. Data, technology, pricing, sales and service follow from the model." },
          { lead: "The white space is bigger than what we have been funded to fill.", text: "Henry cited more than $500 trillion of capital supporting a $125 trillion global economy, with most of it tied to about one million entities, mainly corporates. He pointed to private markets, bank lending and property and casualty insurance as where our data and models are needed next. He said he is looking for people who can prove that MSCI can deliver for these emerging areas." },
          { lead: "Everyone needs to be AI-native, with human judgment above the models.", text: "Henry expects everyone to evolve to become AI-native, and emphasized that he is making the same change himself; anyone unwilling to do so does not belong at the company. He committed to preparing people for an agentic world, and said those who master AI and keep their judgment above the models will be ready for almost any job. He wants agents working for employees rather than replacing them, though he would not promise that AI will never eliminate a role." },
          { lead: "AI is an economic lever.", text: "Henry expects AI agents to run existing businesses with fewer people, with the savings reinvested in new products. He also sees AI-delivered content as a way to bypass costly software delivery and reach far more users, much as streaming replaced cable. As an illustration, not a forecast, he cited about 80,000 people who regularly use MSCI content through institutional wealth clients." },
          { lead: "Clients come first.", text: "Henry asked us to talk to clients as often as possible, especially the most insightful ones, and to build personal relationships with them as thought leaders. R&D runs nearly 2,000 client meetings a quarter and has about $600 million of ideas in the sandbox. Henry holds himself to 130 to 150 CEO meetings a year, and said anyone who does not like client contact does not belong at MSCI. He also wants our research to be featured more in the media, with more people approved and trained for media work, so that we reach a wider audience." },
          { lead: "Trust is the moat.", text: "Henry argued that deep investment-process knowledge, integrated multidisciplinary products and a trusted brand position MSCI to connect capital providers and seekers. He cited a 70–80% share of benchmarking indexes and said the underlying index data is not proprietary, so AI does not erase the advantage of trust and standards." },
          { lead: "Structure will change.", text: "Henry expects a new structure in the first half of next year, whereby client coverage will be reorganized around client segments, with more generalists and client success roles, and product will follow. He expects significant change over the next one to two years as we adapt to stay relevant. In wealth management, the target is the adviser managing a total portfolio rather than retail investors; he described MSCI Wealth Manager as an early and incomplete step." },
          { lead: "Emerging risk is a breakthrough.", text: "Henry described the shift of our sustainability and climate work into emerging risks such as energy dependence, supply chain, tariffs and AI as a breakthrough. He said bank chief risk officers now spend most of their time on these questions." },
          { lead: "Experimentation and risk are essential.", text: "Most of our time should go to building, launching, testing and marketing. Experimentation cannot take half of anyone's time, but a small share should indeed go to ideas that may not work. Henry expects that share to grow as our launches succeed." },
        ],
      },
      {
        heading: "Takeaways for the team",
        points: [
          { lead: "Start from the client's problem,", text: "and work backwards to the model (defined broadly)." },
          { lead: "Use AI to multiply what each of us can do,", text: "still preserving the human element that differentiates us." },
          { lead: "Talk to clients often", text: "and build relationships with them as thought partners. Seek opportunities to take our work to the media so it travels further." },
          { lead: "Think in solutions across products.", text: "Start with the client's need and position MSCI's offering as a solution, with each product line feeding the others." },
          { lead: "Protect trust and standards.", text: "Data is ubiquitous; trust, reliability and resilience are what set us apart. Every AI-enabled product should strengthen them." },
          { lead: "Treat change as part of the job.", text: "Henry was direct that people who do not tolerate change or risk are in the wrong company." },
        ],
      },
    ],
  },
];
