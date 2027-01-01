/* All content lives here. To add a company, add an entry to COMPANIES and one line per role in CASES.
   To add a job, add an entry to ROLES. Never rename an existing id: saved progress is stored under it. */
const T = (id, t, min, why, pts, todo) => ({ id, t, min, why, pts, todo });
const Q = (id, type, q, tests, how, code) => ({ id, type, q, tests, how, code });

const COMMON = {
  topics: [
    T('c-pitch', 'Your two-minute introduction', 30, 'It is nearly always the first question, and it sets what they ask next.', [
      'Present, past, future: what you do now, the two experiences that matter most for this job, and why this move.',
      'Put one number in it. "Cut weekly reporting from two days to three hours" is remembered; "improved reporting" is not.',
      'Change the last 20 seconds for each company. The rest can stay the same.',
      'Stop at two minutes. If they want more, they will ask.'
    ], 'Say it aloud three times with a timer, then once without notes.'),
    T('c-stories', 'Eight stories you can reuse', 90, 'Most behavioural questions are variations on a few themes, so prepared stories cover far more than prepared answers.', [
      'Write one story each for: a conflict, a failure, a tight deadline, a decision with missing data, an improvement nobody asked for, influencing someone senior, a customer problem, and your proudest result.',
      'Use STAR: Situation and Task in about 20% of the time, Action in 60%, Result in 20%.',
      'Say "I" for your own work and "we" only for the team\'s. Interviewers listen for what you did.',
      'End with a number and with what you would do differently.'
    ], 'Write each story in five lines. Then check that you can tell each one in under two and a half minutes.')
  ],
  questions: [
    Q('c-about', 'Basics', 'Tell me about yourself.', 'Whether you can pick out what matters for this role.', ['Start with your current role and scope in one sentence.', 'Pick two experiences that match the job description, each with a result.', 'Finish with why this role is the sensible next step.']),
    Q('c-weak', 'Basics', 'What is a real weakness of yours, and what are you doing about it?', 'Self-awareness, and whether you act on feedback.', ['Name a genuine weakness that is not central to the job.', 'Give a short example of it costing you something.', 'Say what you changed and the evidence that it is working.']),
    Q('c-fail', 'Behavioural', 'Tell me about a time you failed.', 'Ownership without blame, and what you learned.', ['Choose a failure with real consequences, and own your part of it.', 'Spend most of the time on how you responded.', 'Show the lesson being applied later, on something else.']),
    Q('c-conflict', 'Behavioural', 'Describe a disagreement with a colleague and how you resolved it.', 'Whether you can disagree on substance and still work well together.', ['Put their position fairly before yours.', 'Explain how you got to facts: data, a small test, or the customer\'s view.', 'Say what was decided and how the relationship is now.']),
    Q('c-leave', 'Basics', 'Why are you leaving your current role?', 'Motivation, and how you talk about past employers.', ['Talk about what you are moving towards.', 'Do not criticise your manager or company.', 'Link it to something specific in this role.']),
    Q('c-ask', 'Basics', 'Do you have any questions for us?', 'Preparation and real interest.', ['Have three ready. "No" is a weak finish.', 'Ask what success looks like in the first six months.', 'Ask what the team is finding hardest right now.'])
  ]
};

const COMPANIES = {
  porter: {
    name: 'Porter', sub: 'Goods transport marketplace, India', site: 'https://porter.in',
    rounds: [['Recruiter call', 'Background, notice period, pay, why Porter'], ['Role skills round', 'A test, live problem or assignment for your role'], ['Case or problem solving', 'Often an operations or marketplace problem'], ['Hiring manager and culture', 'Ownership, pace, past work']],
    verify: ['Which cities and vehicle types Porter serves today', 'Latest funding, revenue and leadership news', 'Its newer services beyond on-demand trucks and two-wheelers', 'Recent reviews from both customers and driver partners'],
    ask: ['Which side is harder to grow at the moment, customers or driver partners?', 'How do teams decide between improving existing cities and opening new services?', 'Which metric does this team own, and what moved it last quarter?'],
    topics: [
      T('p-model', 'How Porter\'s marketplace works', 40, 'Almost every Porter case sits on top of this model.', [
        'Two sides: customers who need goods moved within a city (shops, small manufacturers, households) and driver partners who own or drive the vehicles.',
        'Order flow: estimate the fare, book, match a nearby partner, pick up, load, travel, unload, pay.',
        'Money: the customer pays a fare, most goes to the partner, and Porter keeps a share. Incentives, discounts and support come out of that share.',
        'Compared with ride-hailing, loading time is long, vehicle size matters, and many customers are businesses that book again and again.'
      ], 'Draw the order flow and write one thing that can go wrong at each step.'),
      T('p-metrics', 'Marketplace metrics', 45, 'You will be asked what you would measure, whatever the role.', [
        'Demand: estimates viewed, bookings, conversion, repeat rate, orders per customer.',
        'Supply: active partners, hours online, acceptance rate, utilisation, earnings per hour.',
        'Match quality: fill rate (completed orders ÷ orders requested), time to allocate, arrival time, cancellations by side.',
        'Money: average order value, take rate, contribution per order after incentives and support.',
        'Watch the trade-offs. Higher incentives lift fill rate and lower contribution.'
      ], 'Choose one main metric for Porter and two guardrail metrics. Defend the choice in a minute.'),
      T('p-supply', 'Balancing supply and demand', 35, 'It is the central operating problem of any on-demand logistics business.', [
        'Demand varies by hour, day, area and vehicle type, so a city can have enough trucks overall and still fail orders.',
        'Levers for the short term: pricing, incentives, wider matching radius, moving partners towards demand.',
        'Levers for the long term: partner onboarding, scheduled bookings, return loads to cut empty trips.',
        'Always split by area, hour and vehicle before you propose a fix.'
      ], 'Explain aloud what you would do if small trucks were short in one area every weekday at 10 am.'),
      T('p-rivals', 'Competitors and customers', 25, 'It turns "Why Porter?" into a specific answer.', [
        'Rivals include ride-hailing parcel services, other app-based truck networks, courier firms and the local transporter a shop already phones.',
        'The informal transporter is a serious rival: trusted, flexible and paid on credit.',
        'Businesses care about reliability, clear pricing and invoices. Households care about ease and safe handling.'
      ], 'Book up to the final step in the app and note three things you would improve.')
    ],
    questions: [
      Q('p-why', 'Company', 'Why Porter, and why now?', 'Whether you understand the business beyond its app.', ['Name the problem: city goods transport is fragmented, with unclear prices and idle vehicles.', 'Connect it to something you have done.', 'Mention something you noticed by using the product.']),
      Q('p-fill', 'Case', 'Fill rate in one city fell from 85% to 76% in two weeks. How do you investigate?', 'Structured diagnosis in a two-sided market.', ['Check the definition and the data pipeline first.', 'Split by area, hour, vehicle type, and new versus repeat customers.', 'Separate demand rising from supply falling, then look at acceptance and cancellations.', 'Consider outside causes: rain, fuel prices, strikes, a competitor\'s incentives.', 'Give a quick fix, a lasting fix, and how you would know that it worked.']),
      Q('p-driver', 'Case', 'Driver partners are leaving after their first month. What would you do?', 'Empathy for the supply side, backed by data.', ['Compare those who stay and leave: earnings per hour, orders in week one, distance to pickup, payment issues.', 'Call a small sample. Data shows where, people tell you why.', 'Test one change, such as a guaranteed minimum for the first two weeks, with a control group.', 'Compare its cost with the cost of replacing a partner.']),
      Q('p-price', 'Case', 'How would you price a mini-truck trip within a city?', 'First-principles thinking about cost and willingness to pay.', ['Build up the cost: base fare, distance, time, loading and waiting, return trip.', 'Adjust for vehicle, area and time of day.', 'Check from three sides: what customers would accept, partner earnings per hour, Porter\'s margin.', 'Test it in a few areas while watching conversion and fill rate.']),
      Q('p-size', 'Case', 'Estimate the number of intra-city goods trips in Bengaluru in a day.', 'Comfort with estimates and clear assumptions.', ['Pick one approach: number of small goods vehicles × share active × trips a day.', 'State each assumption and round the numbers.', 'Cross-check from the demand side, with shops × deliveries a week.', 'Say which assumption matters most and how you would verify it.']),
      Q('p-own', 'Behavioural', 'Tell me about a time you fixed something that was not your job.', 'Ownership in a fast-moving company.', ['Explain how you noticed it and what it was costing.', 'Say how you involved the actual owner.', 'Give the result, and what stopped it happening again.']),
      Q('p-fast', 'Behavioural', 'Describe a decision you made quickly with incomplete information.', 'Judgement at speed.', ['Say what you knew, what you did not, and the cost of waiting.', 'Explain why the decision could be reversed, or how you limited the risk.', 'Share the outcome honestly.'])
    ]
  },
  amazon: {
    name: 'Amazon', sub: 'Leadership Principles and the loop', site: 'https://www.amazon.jobs/en/principles',
    rounds: [['Recruiter call or online assessment', 'Depends on the role and level'], ['Phone screen', 'Role skills plus one or two behavioural questions'], ['The loop', 'Usually several interviews of about an hour, each covering different Leadership Principles'], ['Bar Raiser', 'One loop interviewer from outside the hiring team, who judges against a company-wide standard']],
    verify: ['The current wording of all 16 Leadership Principles', 'The interview format for your exact role, from your recruiter', 'Which Amazon business the team sits in, and its latest launches', 'Whether a writing sample or online assessment is needed'],
    ask: ['Which Leadership Principle does this team find hardest to live up to?', 'What does the team\'s most important metric look like today, and where should it be in a year?', 'How do documents and reviews shape decisions in this team?'],
    topics: [
      T('a-lps', 'The 16 Leadership Principles', 60, 'Amazon says openly that its interviews are built around them.', [
        'Customer Obsession, Ownership, Invent and Simplify, Are Right A Lot, Learn and Be Curious, Hire and Develop the Best.',
        'Insist on the Highest Standards, Think Big, Bias for Action, Frugality, Earn Trust, Dive Deep.',
        'Have Backbone; Disagree and Commit, Deliver Results, Strive to be Earth\'s Best Employer, Success and Scale Bring Broad Responsibility.',
        'Some pull against each other, such as Bias for Action and Dive Deep. Good answers show you balancing them.'
      ], 'Explain each principle in your own words, in one sentence, without looking.'),
      T('a-map', 'Matching your stories to the principles', 75, 'Different interviewers cover different principles, so you need range.', [
        'Make a grid with your stories down the side and the principles across. Aim for two stories for each principle.',
        'Start with those that come up in most roles: Customer Obsession, Ownership, Dive Deep, Deliver Results, Earn Trust, Bias for Action.',
        'Interviewers compare notes afterwards, so avoid using one story with everyone.',
        'Prefer recent and substantial stories to old or small ones.'
      ], 'Fill in the grid and find the principles with no story. Those are your priority.'),
      T('a-follow', 'Surviving the follow-up questions', 40, 'The probing after your first answer is where many candidates come unstuck.', [
        'Expect: "What was your part exactly?", "How did you measure that?", "What else did you consider?", "What would you change?"',
        'Know the figures in each story: the starting point, the end point, the time taken, the size of the team.',
        'If you do not remember a detail, say so. A vague number does more damage.'
      ], 'Ask a friend to put five "why" or "how" questions to one of your stories.'),
      T('a-work', 'Working backwards and writing', 25, 'It explains how Amazon makes decisions, and gives you good vocabulary for cases.', [
        'Start from the customer and their problem, then work back to the solution. Teams often write a mock press release and FAQ first.',
        'Meetings often open with silent reading of a written document in place of slides.',
        'One-way doors are hard to reverse and need care. Two-way doors can be undone, so decide quickly.',
        'Separate input metrics you control from the output metrics they lead to.'
      ], 'Write a five-line press release for something you have built.')
    ],
    questions: [
      Q('a-why', 'Company', 'Why Amazon?', 'Real motivation, linked to the principles.', ['Choose one principle that matches how you already work, and prove it with an example.', 'Mention the specific team or product.', 'Avoid leaning only on size or brand.']),
      Q('a-cust', 'Behavioural', 'Tell me about a time you went out of your way for a customer.', 'Customer Obsession', ['Define the customer. An internal one counts.', 'Show how you learned what they really needed.', 'Give the result for the customer first, then for the business.']),
      Q('a-dive', 'Behavioural', 'Tell me about a time you had to dig into the details to find a root cause.', 'Dive Deep', ['Describe the symptom and the obvious explanation that proved wrong.', 'Walk through the data you pulled and what each step ruled out.', 'Close with the root cause, the fix and the check you added.']),
      Q('a-back', 'Behavioural', 'Describe a time you disagreed with your manager.', 'Have Backbone; Disagree and Commit', ['Explain the stakes and your evidence.', 'Show that you raised it directly and with respect.', 'Say how you committed fully once it was decided, even if it went against you.']),
      Q('a-bias', 'Behavioural', 'Tell me about a calculated risk you took when speed mattered.', 'Bias for Action', ['State the risk and why waiting was worse.', 'Say what made it reversible.', 'Give the result, including anything that went wrong.']),
      Q('a-deliver', 'Behavioural', 'Tell me about a goal you nearly missed. What did you do?', 'Deliver Results', ['Give the target and how far off you were.', 'Explain what you dropped, and who agreed to it.', 'Finish with the final number against the target.']),
      Q('a-simple', 'Behavioural', 'Tell me about something complicated that you made simple.', 'Invent and Simplify', ['Describe the old process with a number: steps, hours or errors.', 'Explain the idea and what you removed.', 'Say who uses it now and what it saves.']),
      Q('a-trust', 'Behavioural', 'Tell me about critical feedback you received.', 'Earn Trust', ['Quote the feedback plainly.', 'Say how you checked whether it was true.', 'Show the change in your behaviour, and who noticed.'])
    ]
  },
  omnicom: {
    name: 'Omnicom', sub: 'Advertising, media and data group', site: 'https://www.omnicomgroup.com',
    rounds: [['Recruiter call', 'Which agency, client and team the role belongs to'], ['Hiring manager', 'Experience, client handling, tools'], ['Task or case', 'A brief, dataset or campaign to analyse, depending on the role'], ['Senior or client lead', 'Fit, communication, commercial sense']],
    verify: ['The exact agency or unit that is hiring, such as OMD, PHD or a data team', 'How the Interpublic (IPG) acquisition has changed its agencies and brands', 'The clients and recent campaigns of that agency', 'What Omni, the group\'s data and marketing platform, does today'],
    ask: ['Which clients would I work on, and what do they find hardest at the moment?', 'How do the media, creative and data teams work together on one account?', 'How is the team using Omni and AI tools in everyday work?'],
    topics: [
      T('o-group', 'How an agency group is organised', 35, 'You are interviewing with one agency inside a large group, and confusing them looks careless.', [
        'Omnicom is a holding company. Its agencies cover creative, media, data, commerce, health and public relations.',
        'Media agencies plan and buy advertising space. Creative agencies make the ideas and the ads.',
        'Omnicom acquired Interpublic (IPG) in late 2025, which brought more agencies in and led to some brands being merged. Check today\'s structure.',
        'Agencies earn fees for people\'s time, commissions, or payments linked to performance.'
      ], 'Find the agency on your invitation, and write down its parent network and three of its clients.'),
      T('o-metrics', 'Campaign and media metrics', 45, 'This is the shared language of every agency team, including the technical ones.', [
        'Cost: CPM = cost ÷ impressions × 1,000. CPC = cost ÷ clicks. CPA = cost ÷ conversions.',
        'Response: CTR = clicks ÷ impressions. Conversion rate = conversions ÷ clicks. ROAS = revenue ÷ ad spend.',
        'Reach is how many people saw it, and frequency is how often each did. Impressions = reach × average frequency.',
        'Match the metric to the aim: reach and brand lift for awareness, CPA and ROAS for sales.'
      ], 'Spend 200,000, 40 million impressions, 80,000 clicks, 1,600 sales. Work out CPM, CTR, CPC and CPA. (5, 0.2%, 2.50, 125)'),
      T('o-measure', 'Measuring what advertising really did', 45, 'Clients want to know what they would have sold anyway.', [
        'Attribution gives credit to the touchpoints before a sale. Last-click is simple and favours search.',
        'Marketing mix modelling uses total spend and sales over time. It covers TV and outdoor, and needs no individual tracking.',
        'Incrementality tests compare groups or regions with and without the ads. They are the best evidence of cause.',
        'Privacy rules and lost cookies make first-party data, modelling and testing more important.'
      ], 'Explain to a client, in 60 seconds, why platform-reported ROAS can be too high.'),
      T('o-client', 'Working with clients', 25, 'Agency interviews test how you would come across in front of a client.', [
        'Start with the business problem, then the audience, then the channel.',
        'Give bad news early, together with a plan.',
        'Handle scope changes by showing the trade-off between time, cost and quality.'
      ], 'Prepare a two-minute review of a recent campaign you admired: aim, audience, idea, likely measure of success.')
    ],
    questions: [
      Q('o-why', 'Company', 'Why Omnicom, and why this agency?', 'Whether you know which part of the group you are joining.', ['Name the agency, one client and one piece of work.', 'Say why agency life suits you: variety, pace, clients.', 'Connect your skills to that team.']),
      Q('o-camp', 'Company', 'Tell me about a campaign you admired recently. Why did it work?', 'Real interest in the industry, and clear judgement.', ['Cover the aim, the audience, the insight and the channel choice.', 'Say how you would measure it.', 'Add one thing that you would have changed.']),
      Q('o-roas', 'Case', 'A client\'s ROAS dropped from 4.0 to 2.8 in a month. What do you check?', 'Orderly diagnosis across media, site and market.', ['Confirm tracking first: tags, consent changes, attribution window.', 'Split ROAS into CPC, conversion rate and order value to see which moved.', 'Break it down by channel, campaign, audience, device and creative.', 'Look outside: season, competitors, stock, price, site speed.', 'Tell the client what you know, what you do not, and when you will know more.']),
      Q('o-budget', 'Case', 'A client cuts the budget by 30% and wants the same results. How do you respond?', 'Commercial honesty and prioritising.', ['Find out which result matters most.', 'Cut the spend with the lowest marginal return, not the same share everywhere.', 'Protect proven audiences and creative.', 'Give two or three scenarios with expected results, and be clear about the loss.']),
      Q('o-client-q', 'Behavioural', 'Tell me about a difficult client or stakeholder.', 'Calm, empathy and firm boundaries.', ['Explain what was behind their frustration.', 'Say what you changed: contact, expectations, a quick win.', 'Finish with the state of the relationship and the result.']),
      Q('o-multi', 'Behavioural', 'How do you handle several urgent deadlines at once?', 'Organisation in an agency setting.', ['Use one real week as your example.', 'Rank by client impact and real deadline, and check it with your lead.', 'Show that you warned people early about anything that would slip.']),
      Q('o-explain', 'Behavioural', 'Describe a time you explained something technical to a non-technical person.', 'Clear communication.', ['Say who they were and what they needed to decide.', 'Give the actual comparison or picture you used.', 'Say what they did as a result.'])
    ]
  }
};

const ROLES = {
  analyst: {
    name: 'Data or business analyst',
    topics: [
      T('an-sql', 'SQL for interviews', 120, 'It is the most common technical screen for analysts.', [
        'Joins: know which rows each type keeps. A WHERE condition on the right table quietly turns a LEFT JOIN into an inner one.',
        'Aggregation: WHERE filters rows and HAVING filters groups. COUNT(column) skips NULLs.',
        'Window functions: ROW_NUMBER, RANK, DENSE_RANK, LAG, and running totals with SUM() OVER.',
        'Common patterns: top N in each group, second highest, retention, consecutive days, removing duplicates.'
      ], 'Solve ten problems without running them first. Say your logic aloud as you write.'),
      T('an-stats', 'Statistics and A/B tests', 75, 'You need to say whether a change was real.', [
        'Mean against median, spread, and why skewed data such as order value needs care.',
        'A p-value is the chance of a result at least this extreme if there were no real effect. It is not the chance that you are wrong.',
        'Before a test, fix the main metric, the smallest effect worth finding, the sample size and the length.',
        'Common traps: stopping early, testing many metrics, uneven groups, and users in one group affecting the other.'
      ], 'Explain a p-value and statistical power to someone with no maths background.'),
      T('an-metrics', 'Metric cases', 60, 'They show how you think when nobody gives you the formula.', [
        'For "metric X dropped": check the data, define it, split it, list inside and outside causes, then recommend.',
        'For "how would you measure Y": goal, user action, main metric, guardrails.',
        'Write metrics as a tree. Revenue = customers × orders per customer × value per order.'
      ], 'Draw a metric tree for each of your three companies.'),
      T('an-dash', 'Excel, Python and dashboards', 60, 'Many teams test the tools they use every day.', [
        'Excel: pivot tables, XLOOKUP or INDEX with MATCH, SUMIFS, data cleaning.',
        'Python: pandas groupby, merge, missing values and dates.',
        'Dashboards: one question for each page, the main number first, clear comparisons, and filters people really use.'
      ], 'Choose one dashboard you built. Be ready to say who used it and what they decided with it.'),
      T('an-story', 'Presenting an analysis', 30, 'Findings that nobody acts on do not count.', [
        'Lead with the recommendation, then the evidence, then the caveats.',
        'Turn percentages into money, orders or hours.',
        'Say how confident you are and what would change your mind.'
      ], 'Summarise your best project in four sentences: problem, finding, action, impact.')
    ],
    questions: [
      Q('an-second', 'Technical', 'Write SQL to find the second-highest salary in each department.', 'Window functions, and how you treat ties.', ['Ask how ties should count. DENSE_RANK treats equal salaries as one rank.', 'Rank inside each department, then filter outside.', 'Mention departments with only one salary, which return no row.'], 'SELECT DISTINCT department_id, salary\nFROM (\n  SELECT department_id, salary,\n         DENSE_RANK() OVER (PARTITION BY department_id\n                            ORDER BY salary DESC) AS rnk\n  FROM employees\n) ranked\nWHERE rnk = 2;'),
      Q('an-roll', 'Technical', 'Write SQL for a 7-day rolling average of daily orders.', 'Window frames, and awareness of missing days.', ['Aggregate to one row a day first.', 'Use a frame of the current row and the six before it.', 'Point out that ROWS counts rows, so days with no orders need a calendar table.'], 'WITH daily AS (\n  SELECT CAST(created_at AS DATE) AS day, COUNT(*) AS orders\n  FROM orders\n  GROUP BY CAST(created_at AS DATE)\n)\nSELECT day, orders,\n       AVG(orders * 1.0) OVER (ORDER BY day\n         ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS avg_7d\nFROM daily;'),
      Q('an-join', 'Technical', 'How can a LEFT JOIN return more rows than the left table has?', 'Understanding of joins and duplicate keys.', ['Each left row repeats once for every match on the right.', 'It means the key is not unique on the right.', 'Fix it by aggregating or removing duplicates before joining, and compare row counts.']),
      Q('an-ab', 'Technical', 'An A/B test shows a 2% lift with p = 0.08. What do you recommend?', 'Judgement beyond the 0.05 rule.', ['It does not pass the usual 5% threshold, so do not call it proven.', 'Look at the confidence interval, the planned sample size and the guardrail metrics.', 'Weigh the cost of launching against the possible gain.', 'Suggest a new test with enough power. Do not just keep running until it passes.']),
      Q('an-clean', 'Technical', 'You are given a messy dataset. What do you do first?', 'Method, and care with data quality.', ['Ask what one row represents and how the data was collected.', 'Check row counts, duplicates, missing values, ranges and dates.', 'Compare totals with a trusted source.', 'Write down each cleaning decision and its effect.']),
      Q('an-impact', 'Behavioural', 'Tell me about an analysis of yours that changed a decision.', 'Business impact.', ['State the decision and who owned it.', 'Explain the finding in one sentence.', 'Give the measured result, and how sure you are that your work caused it.']),
      Q('an-wrong', 'Behavioural', 'Tell me about a mistake in your analysis.', 'Honesty and quality habits.', ['Say how it was found and who was affected.', 'Explain how quickly you told people.', 'Describe the check you use now.'])
    ]
  },
  swe: {
    name: 'Software engineer',
    topics: [
      T('sw-dsa', 'Data structures and algorithms', 240, 'Coding rounds filter most candidates.', [
        'Patterns: two pointers, sliding window, hash maps, binary search, BFS and DFS, heaps, intervals, basic dynamic programming.',
        'Work in order: clarify, give an example, state a brute-force answer, improve it, code, test by hand.',
        'Always give time and space complexity.'
      ], 'Solve two medium problems a day in 35 minutes each, talking throughout.'),
      T('sw-design', 'System design', 150, 'It carries more weight as you become more senior.', [
        'Order: requirements, scale, API, data model, high-level parts, then one part in depth.',
        'Know caching, queues, replication, partitioning, indexes, and consistency against availability.',
        'Cover failure: retries, idempotency, timeouts, monitoring.'
      ], 'Design a live vehicle-tracking service in 40 minutes on paper.'),
      T('sw-lang', 'Your main language in depth', 60, 'Interviewers test what you claim on your CV.', [
        'Memory, concurrency, error handling and the common collections.',
        'The trade-offs in the framework you use most.',
        'How you test, profile and debug.'
      ], 'List ten follow-ups someone could ask about your CV, and answer them.'),
      T('sw-db', 'Databases and APIs', 60, 'Most product work is here.', [
        'Indexes, transactions, isolation levels, N+1 queries, and when to use SQL or NoSQL.',
        'REST design: resources, status codes, pagination, idempotent writes, versioning.'
      ], 'Take a slow query you once fixed, and explain it from symptom to proof.')
    ],
    questions: [
      Q('sw-lru', 'Technical', 'Design and code an LRU cache with O(1) get and put.', 'Combining data structures.', ['Use a hash map for lookup and a doubly linked list for order.', 'Move an item to the front on each get or put, and drop the tail when full.', 'Test capacity one, updating an existing key, and a missing key.']),
      Q('sw-int', 'Technical', 'Merge a list of overlapping time intervals.', 'Sorting, and care with edge cases.', ['Sort by start time.', 'If the next start is not after the current end, extend the end to the larger one.', 'O(n log n) time. Ask whether touching intervals merge.']),
      Q('sw-k', 'Technical', 'Find the k most frequent items in a large list.', 'Choosing between a heap, a sort and buckets.', ['Count with a hash map.', 'Keep a min-heap of size k: O(n log k).', 'Mention bucket sort for O(n), and what changes for a stream.']),
      Q('sw-rate', 'Technical', 'Design a rate limiter for a public API.', 'Practical system design.', ['Clarify limits, scope and what a blocked client sees.', 'Compare token bucket with sliding window.', 'Keep shared counters in a fast store, with atomic updates.', 'Decide what happens if that store is down.']),
      Q('sw-slow', 'Technical', 'An API endpoint has become slow. How do you find out why?', 'Debugging method.', ['Ask since when, for whom, and which percentile.', 'Check recent releases, traffic and dependencies.', 'Use traces to find the slow part before you change anything.', 'Fix, compare before and after, and add an alert.']),
      Q('sw-inc', 'Behavioural', 'Tell me about a production incident you handled.', 'Ownership under pressure.', ['Give the user impact and duration.', 'Restore the service first, then find the cause.', 'End with what prevents it now.']),
      Q('sw-debt', 'Behavioural', 'Tell me about a technical trade-off you regret.', 'Judgement and learning.', ['Explain why it was reasonable at the time.', 'Say when it began to hurt, with evidence.', 'Say how you decide differently now.'])
    ]
  },
  pm: {
    name: 'Product or program manager',
    topics: [
      T('pm-sense', 'Product design questions', 75, 'They test whether you start from people or from features.', [
        'Order: goal, user groups, choose one, their problems, ideas, prioritise, measure.',
        'Say why you chose that group.',
        'Offer three different ideas, then commit to one.'
      ], 'Improve one everyday app in 20 minutes, aloud.'),
      T('pm-prio', 'Prioritising and roadmaps', 45, 'The job is mostly about saying no well.', [
        'Compare impact, confidence and effort, and say what each score rests on.',
        'Tie each item to one goal for the quarter.',
        'Explain what you would drop, and who would be unhappy.'
      ], 'Defend a real roadmap decision against a sceptical sales lead.'),
      T('pm-exec', 'Metrics and experiments', 60, 'You will be asked to define success.', [
        'One main metric, the inputs that move it, and guardrails.',
        'Know when a test is impossible, and what you would use in its place.',
        'Diagnose a drop by splitting before guessing.'
      ], 'Define success for a feature you shipped, in three metrics.'),
      T('pm-prog', 'Running programs', 45, 'This matters most for program roles and at Amazon.', [
        'Plan backwards from the date, find the critical path, and name one owner for each dependency.',
        'Keep a risk list with a trigger and a plan for each item.',
        'Report status honestly, with the decision you need.'
      ], 'Tell the story of your most complex program in two minutes.')
    ],
    questions: [
      Q('pm-improve', 'Case', 'Choose a product you use every day. How would you improve it?', 'Product sense.', ['State a goal and choose one user group.', 'Describe their problem before any idea.', 'Give three ideas, pick one, and say why.', 'End with a metric and the main risk.']),
      Q('pm-pick', 'Technical', 'You have ten requests and capacity for three. How do you choose?', 'Clear prioritising.', ['Return to the goal for the quarter.', 'Compare impact, confidence and effort.', 'Separate commitments and compliance work from the rest.', 'Explain how you tell the other seven.']),
      Q('pm-metric', 'Technical', 'How would you define success for a new feature?', 'Measurable thinking.', ['Start from the behaviour you want to change.', 'Choose one main metric and two guardrails.', 'Set the target and review date before launch.']),
      Q('pm-late', 'Case', 'A critical dependency will be three weeks late. What do you do?', 'Program judgement.', ['Confirm the size of the delay and the effect on the critical path.', 'Set out options: cut scope, reorder, add help, move the date.', 'Take a recommendation to the decision-maker early.', 'Update the plan and everyone who relies on it.']),
      Q('pm-infl', 'Behavioural', 'Tell me about a time you led without authority.', 'Influence.', ['Say what each side wanted.', 'Explain how you built agreement: data, a prototype, a shared goal.', 'Give the result.']),
      Q('pm-kill', 'Behavioural', 'Tell me about something you decided not to build, or stopped.', 'Courage and evidence.', ['Explain what the evidence showed.', 'Say how you told the people who had worked on it.', 'Share what the freed time achieved.'])
    ]
  },
  ops: {
    name: 'Operations manager',
    topics: [
      T('op-kpi', 'Running an operation by numbers', 60, 'You will be asked how you know that a shift or city is healthy.', [
        'Cover service (on time, fill rate), cost (per order), quality (errors, damage), people (attendance, safety).',
        'Review by day for action, by week for trends, by month for decisions.',
        'Know the unit economics of one order from start to finish.'
      ], 'List the six numbers you would want at 9 am each day, and what you would do if each one were red.'),
      T('op-lean', 'Process improvement', 60, 'It gives your improvement stories a clear structure.', [
        'Map the process, time each step, and find the bottleneck. Improving anything else does not raise output.',
        'Use five whys and Pareto analysis to find the few causes that matter.',
        'DMAIC: define, measure, analyse, improve, control. Many people forget the last one.'
      ], 'Take one process you know and find its bottleneck with real or estimated times.'),
      T('op-plan', 'Capacity and shift planning', 45, 'It is a common numerical question.', [
        'People needed = volume × time per unit ÷ productive time per person.',
        'Allow for breaks, absence and peaks, not only the average.',
        'Compare overtime, temporary staff and moving work to quieter hours.'
      ], '6,000 parcels, 45 seconds each, 6.5 productive hours each: how many people? (11.5, so 12 before absence)'),
      T('op-people', 'Leading front-line teams', 40, 'Operations interviews dig into how you treat people.', [
        'Safety first, without exceptions.',
        'Deal with poor performance early: facts, cause, support, a clear next date.',
        'Spend time where the work happens.'
      ], 'Prepare one story about helping someone improve, and one about a hard conversation.')
    ],
    questions: [
      Q('op-cost', 'Case', 'Cut cost per order by 10% without hurting service. Where do you start?', 'Structured cost thinking.', ['Break the cost down: labour, transport, incentives, returns, support.', 'Attack the largest part that you can change.', 'Set guardrails for on-time rate and complaints.', 'Pilot in one place, then expand.']),
      Q('op-peak', 'Case', 'Volume will double for a festival week. How do you prepare?', 'Planning under pressure.', ['Forecast by hour and place, with a high case.', 'Find the bottleneck at double volume.', 'Arrange people, vehicles and back-ups early, and rehearse.', 'Plan daily reviews, triggers for action and a review afterwards.']),
      Q('op-staff', 'Technical', 'How do you calculate the staff needed for a shift?', 'Practical arithmetic.', ['Volume × time per unit ÷ productive time per person.', 'Add absence and allow for peaks.', 'Check against past throughput.']),
      Q('op-root', 'Technical', 'Delivery errors rose 20% this month. How do you find the cause?', 'Root-cause method.', ['Confirm that the rate rose, not only the volume.', 'Split by site, shift, person, product and error type.', 'Go and watch the process.', 'Fix the main cause and track it for several weeks.']),
      Q('op-under', 'Behavioural', 'Tell me about managing someone who was underperforming.', 'Fairness and clarity.', ['Give the gap in facts.', 'Say what you learned about the cause.', 'Describe the support, the deadline and the outcome.']),
      Q('op-improve', 'Behavioural', 'Describe a process you improved. How did you make it last?', 'Lasting results.', ['Give before and after numbers.', 'Explain how the team was involved.', 'Say what keeps it in place: standard work, training, a daily check.'])
    ]
  },
  media: {
    name: 'Marketing, media or accounts',
    topics: [
      T('me-plan', 'Building a media plan', 75, 'It is the usual task for planning and buying roles.', [
        'Order: business goal, audience, message, channels, budget, timing, measurement.',
        'Give every channel one job, and be able to defend its share.',
        'Keep part of the budget for testing.'
      ], 'Plan 1 million in spend for a new snack brand on one page.'),
      T('me-digital', 'Digital channels and buying', 75, 'You should be able to talk about the main platforms with ease.', [
        'Search captures existing demand. Social and video create it. Retail media sits close to the purchase.',
        'Programmatic terms: DSP, SSP, auctions, brand safety, viewability.',
        'Bidding needs enough conversion data, so do not split campaigns too finely.'
      ], 'Explain in one minute how a display ad reaches a page.'),
      T('me-brand', 'Brand strategy basics', 45, 'It shows you can think past the click.', [
        'Know the difference between long-term brand building and short-term sales activity, and why brands need both.',
        'A good insight explains why people behave as they do.',
        'Positioning: for whom, against what, and with what proof.'
      ], 'Write a one-sentence positioning for each of your three companies.'),
      T('me-account', 'Account management', 40, 'Clients stay with people they trust.', [
        'Write a brief with one aim, one audience, one message, a budget and a date.',
        'Send notes with owners and dates after each meeting.',
        'Know the scope and the margin of your account.'
      ], 'Rewrite a vague request, such as "we want to go viral", as a proper brief.')
    ],
    questions: [
      Q('me-launch', 'Case', 'How would you plan a launch campaign with a limited budget?', 'Focus and sequencing.', ['Fix one goal and one audience.', 'Choose two or three channels and do them properly.', 'Plan before, during and after the launch.', 'Set the measure and a date to move budget.']),
      Q('me-channel', 'Technical', 'How do you decide how to split a budget between channels?', 'Reasoning with evidence.', ['Start from the aim and where the audience is.', 'Use past marginal returns, not only averages.', 'Keep a test budget.', 'Review and move money on a set schedule.']),
      Q('me-ctr', 'Technical', 'An ad has a high click rate and few sales. What might be wrong?', 'Thinking across the whole funnel.', ['A promise in the ad that the page does not keep.', 'The wrong audience, or accidental clicks.', 'Slow page, price, stock or checkout trouble.', 'Broken conversion tracking.']),
      Q('me-brief', 'Technical', 'What makes a good creative brief?', 'Clarity of thought.', ['One problem, one audience, one message.', 'A real insight and a reason to believe it.', 'Clear limits: budget, formats, dates, and how success is judged.']),
      Q('me-under', 'Behavioural', 'Tell me about a campaign that underperformed.', 'Honesty and learning.', ['Give the target and the actual figure.', 'Say what you changed while it was running.', 'Explain what the next campaign did differently.']),
      Q('me-client', 'Behavioural', 'Tell me about giving a client news they did not want.', 'Trust.', ['Say how early you told them.', 'Show that you brought options.', 'Describe the relationship afterwards.'])
    ]
  }
};

/* One case for each company and job. */
const C = (co, role, q, tests, how) => [co + '|' + role, Q('x-' + co + '-' + role, 'Case', q, tests, how)];
const CASES = Object.fromEntries([
  C('porter', 'analyst', 'Which dashboard would you build for a Porter city manager, and why?', 'Choosing metrics that lead to action.', ['Ask which decisions they make each day.', 'Top line: orders, fill rate, contribution, active partners.', 'Then an area by hour view of unfilled orders.', 'Link each number to an action, and leave out the rest.']),
  C('porter', 'swe', 'Design the service that matches an order with a nearby driver partner.', 'Location-based design and concurrency.', ['Take in location updates and index them by geographic cell.', 'Find candidates by vehicle type and distance, then rank them.', 'Stop two orders taking the same partner, with an atomic claim and a timeout.', 'Handle no match by widening the radius, and handle stale locations.']),
  C('porter', 'pm', 'Design a feature that reduces cancellations after a booking is accepted.', 'Handling both sides of a marketplace.', ['Split cancellations by side and by reason.', 'Choose the biggest, such as unclear loading needs.', 'Propose one change, such as asking for goods and floor details before booking.', 'Measure cancellations with conversion as a guardrail.']),
  C('porter', 'ops', 'You are opening a new city for Porter. What is your plan for the first 90 days?', 'Launch planning.', ['Start with one or two dense business areas.', 'Bring on partners just ahead of demand, with guaranteed earnings.', 'Sign up repeat business customers first.', 'Set the fill rate and arrival time you need before expanding.']),
  C('porter', 'media', 'How would you get small shop owners to try Porter for the first time?', 'Practical audience thinking.', ['Understand the transporter they use now, and why.', 'Use local, trusted channels: markets, trade groups, vehicle branding, regional languages.', 'Offer a low-risk first trip.', 'Measure cost for each repeat customer, not for each install.']),
  C('amazon', 'analyst', 'Late deliveries rose in one region. How would you analyse it?', 'Dive Deep, applied to data.', ['Define late, and confirm that the rate has changed.', 'Follow the order: click, pick, pack, sort, last mile. Find where the time was lost.', 'Split by site, carrier, product size and promised date.', 'Recommend a fix and size its effect on customers.']),
  C('amazon', 'swe', 'Design the shopping cart service for a very large shop.', 'Availability and scale.', ['Clarify guest and signed-in carts, size and traffic peaks.', 'Use a key-value store partitioned by customer.', 'Prefer availability, and say how you merge conflicting carts.', 'Check price and stock again at checkout.']),
  C('amazon', 'pm', 'How would you reduce product returns on Amazon?', 'Customer Obsession with commercial sense.', ['Split returns by category and reason.', 'Choose one, such as wrong size in clothing.', 'Work backwards from what that customer needs to know before buying.', 'Measure the return rate with conversion and satisfaction as guardrails.']),
  C('amazon', 'ops', 'A fulfilment centre is missing its daily target by 15%. What do you do in the first week?', 'Dive Deep and Deliver Results.', ['Check safety and quality first.', 'Compare planned and actual figures by process and by hour.', 'Go to the floor, find the bottleneck and speak to the team.', 'Rebalance people today, fix the cause this week, and add an hourly check.']),
  C('amazon', 'media', 'How would you market a new Amazon device to people who already own a rival\'s?', 'Working backwards from a customer.', ['Choose a specific reason to switch, and a specific person.', 'Write the headline of the press release first.', 'Use Amazon\'s own shopping moments and retail media.', 'Measure new customers gained, not only units.']),
  C('omnicom', 'analyst', 'A client runs TV, search and social. How would you show which one drives sales?', 'Measurement beyond last click.', ['Explain why last-click credit is misleading here.', 'Use mix modelling for the overall split.', 'Check it with a regional or holdout test.', 'Give a range and a recommended budget shift, with your confidence.']),
  C('omnicom', 'swe', 'Design a pipeline that collects daily campaign data from many ad platforms.', 'Reliable data engineering.', ['One connector for each platform, with retries and rate limits.', 'Keep raw data, then map it to a common model.', 'Make loads idempotent, and reload recent days because platforms restate figures.', 'Alert on missing or odd data before clients see it.']),
  C('omnicom', 'pm', 'You own an internal reporting tool that agency teams avoid. What do you do?', 'Discovery and adoption.', ['Watch five people do their reporting today.', 'Find why they go back to spreadsheets.', 'Fix one painful job for one team first.', 'Track weekly use and hours saved.']),
  C('omnicom', 'ops', 'Campaigns are often launched with errors. How would you fix the process?', 'Process control in a service business.', ['Log errors by type and by stage.', 'Map the steps and hand-offs from brief to launch.', 'Add a short checklist and a second check at the riskiest step.', 'Track the error rate and the launch time together.']),
  C('omnicom', 'media', 'Present a media recommendation for a car maker launching an electric model.', 'A complete, defensible recommendation.', ['Aim and audience first, including what stops them: range, charging, price.', 'Give each channel a job: video for reach, search for intent, dealers for test drives.', 'Phase the budget across launch and follow-up.', 'Measure test drives booked and brand consideration.'])
]);
