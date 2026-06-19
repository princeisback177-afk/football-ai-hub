export interface NewsArticle {
  id: string;
  title: string;
  excerpt: string;
  content: string[];
  category: "Transfers" | "AI Insights" | "Match Analysis" | "Tactics" | "Injuries";
  author: string;
  date: string;
  readTime: string;
  imagePlaceholderColor: string; // Tailwind colors, e.g. "from-blue-600 to-indigo-900"
}

export const mockNews: NewsArticle[] = [
  {
    id: "news-1",
    title: "AI Predicts Premier League Title Race Shakeup in Matchday 35",
    excerpt: "Our proprietary neural network simulation has processed over 100,000 statistical variables to forecast a surprising turn of events at the top.",
    category: "AI Insights",
    author: "Dr. Adrian Vance",
    date: "2026-06-18",
    readTime: "4 min read",
    imagePlaceholderColor: "from-cyan-900 via-blue-900 to-slate-950",
    content: [
      "With only a handful of games remaining in the Premier League season, our Football AI engine has run its weekly Monte Carlo simulations to calculate the ultimate probability matrix for the top three contenders. The results suggest a massive shift in momentum is imminent.",
      "According to the latest model update (v4.8.2), Arsenal's probability of securing the title has risen to 46.2%, surpassing Manchester City's current projection of 41.5% for the first time this season. This recalculation comes in the wake of updated squad fitness logs, historical away performance records, and recent tactical deviations.",
      "The AI model heavily penalizes defensive vulnerability in away fixtures, where Manchester City has shown a minor but statistically significant drop in expected goals against (xGA) prevention over their last five outings. If these patterns persist, the supercomputer projects a decisive title shift on matchday 36.",
    ]
  },
  {
    id: "news-2",
    title: "Tactical Breakdown: How Post-Match Stats Confirm Madrid's Counter-Press Efficiency",
    excerpt: "Deep dive into the advanced tactical data explaining how Madrid completely neutralized their opponent's midfield pivot.",
    category: "Tactics",
    author: "Marco Rossi",
    date: "2026-06-17",
    readTime: "6 min read",
    imagePlaceholderColor: "from-blue-950 via-slate-900 to-amber-950",
    content: [
      "Tactical analysis has entered a new era with spatial tracking data. In their last continental clash, Real Madrid demonstrated a defensive masterclass, shutting down the channels with laser precision. But what do the underlying metrics tell us?",
      "By analyzing pass-completion rates under high pressure, our analytics dashboard revealed that Madrid successfully forced 18 turnovers in the middle third of the pitch. This was accomplished by implementing a narrow 4-4-2 diamond block, squeezing the central spaces.",
      "The recovery map shows that their high-intensity sprints doubled during the transition phases. This rapid closing down prevented the opposition playmaker from completing any forward passes over 15 yards, forcing them back and neutralizing their progressive threat.",
    ]
  },
  {
    id: "news-3",
    title: "Summer Transfer Window: Computational Matchmaking for Top Strikers",
    excerpt: "Using predictive modeling to match the summer transfer window's hottest strikers with clubs that need them most based on tactical fit.",
    category: "Transfers",
    author: "Sarah Jenkins",
    date: "2026-06-16",
    readTime: "5 min read",
    imagePlaceholderColor: "from-emerald-950 via-slate-900 to-cyan-950",
    content: [
      "Transfer rumors are everywhere, but which transfers actually make sporting and tactical sense? Today we use our Player Suitability Algorithm to evaluate where Europe's top striking talents should land next.",
      "The algorithm indexes player profiles (including shot-conversion rate, progressive runs, pressing intensity, and aerial duel success) against the tactical needs and playing styles of clubs looking for a forward.",
      "For instance, our model gives a 92% tactical compatibility score between Chelsea's current transition-heavy build-up style and Napoli's star striker. The striker's ability to play with his back to goal and drag defenders wide matches perfectly with Chelsea's inside forwards' diagonal runs, forecasting a highly productive partnership.",
    ]
  },
  {
    id: "news-4",
    title: "Injury Update: AI Models Predict Return Dates and Re-injury Risks for Key Players",
    excerpt: "How predictive biomechanics are helping clubs estimate exact recovery timelines and prevent premature returns.",
    category: "Injuries",
    author: "Dr. Liam Hennessey",
    date: "2026-06-15",
    readTime: "3 min read",
    imagePlaceholderColor: "from-red-950 via-slate-900 to-indigo-950",
    content: [
      "Player availability is one of the most critical factors in match prediction. Traditional recovery timelines are notoriously unreliable, but machine learning models trained on biomechanical stress data are changing the game.",
      "By looking at historical hamstring recovery curves, player age, career minutes, and sprint acceleration data, our medical predictive model calculates risk percentages for premature returns.",
      "For Arsenal's star winger, the model suggests that returning for the Chelsea match carries a high 38% risk of re-injury. However, delaying his return by just 6 days to the following matchday drops that risk factor to an acceptable 6.4%, showing how crucial data-driven recovery is.",
    ]
  },
  {
    id: "news-5",
    title: "Supercomputer Simulation: Champions League Quarterfinals Probability Matrix",
    excerpt: "We simulated the Champions League matches 50,000 times to calculate each club's path to the trophy.",
    category: "AI Insights",
    author: "Alex Mercer",
    date: "2026-06-14",
    readTime: "4 min read",
    imagePlaceholderColor: "from-purple-950 via-indigo-950 to-slate-950",
    content: [
      "The UEFA Champions League knockout stages are here, representing the pinnacle of competitive club football. To help fans and bettors understand the field, we have processed the entire tournament bracket through our simulation engine.",
      "Our simulator models individual player matchups, historical head-to-head records in European competitions, referee bias patterns, and even simulated weather conditions.",
      "The final output matrix places Manchester City as the frontrunner with a 24.3% chance to win the trophy, closely followed by Real Madrid at 22.1% and Bayern Munich at 14.8%. The dark horse of the tournament is Inter Milan, who carry a sneaky 9.6% chance and are heavily favored to reach the semifinals due to a favorable draw.",
    ]
  }
];
