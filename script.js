(function () {
  // ---------------------------------------------------------------------
  // Team configuration — drives copy, prompts, checklist, and downloads.
  // ---------------------------------------------------------------------
  const TEAM_STORAGE_KEY = "client-claude-team";

  const teams = {
    sales: {
      id: "sales",
      label: "Sales",
      kicker: "Account Executives",
      eyebrow: "Sales tutorial guide",
      headline: "into sales workflows.",
      sub: "Set up the desktop app, connect the right tools, organize each account in a Project, and practice with workflows shaped around prospecting, discovery, proposals, and renewals.",
      note: "Selection saved. Prompts and downloads below are tuned for AEs working complex B2B accounts.",
      step4: "Create persistent workspaces for territories, accounts, renewals, proposals, and recurring sales motions.",
      step6: "Practice with starter, intermediate, and advanced prompts shaped around prospect discovery, RFP response, and renewal prep.",
      overview: "Each step is short, practical, and tied to a real sales motion. Work straight through, then use the checklist before booking a 1-on-1.",
      projectExample: "Northstar Systems Pursuit",
      projectInstruction: "I am an Account Executive working enterprise accounts in [region]. Outputs go to executive buyers or stay internal for pipeline review. Tone: consultative AE — frame everything in terms of customer outcomes first, not product features. Flag any claim that would need evidence."
    },
    psm: {
      id: "psm",
      label: "CS",
      kicker: "Customer Success Managers",
      eyebrow: "Customer success tutorial guide",
      headline: "into customer success.",
      sub: "Set up the desktop app, connect Microsoft 365, build a Project per customer, and practice with workflows for check-ins, adoption narratives, follow-ups, and QBRs.",
      note: "Selection saved. Prompts and downloads below are tuned for CSMs running mid-to-large customer partnerships.",
      step4: "Create one Project per customer with custom instructions, account notes, call logs, and adoption reports as the persistent context.",
      step6: "Practice with starter, intermediate, and advanced prompts shaped around customer check-ins, adoption narratives, risk briefs, and QBRs.",
      overview: "Each step is short, practical, and tied to a real CSM deliverable. Work straight through, then use the checklist before booking a 1-on-1.",
      projectExample: "Riverbend Logistics",
      projectInstruction: "I am a Customer Success Manager working with Riverbend Logistics. Outputs are customer-facing or for internal review. Tone: trusted partner who knows the customer’s context — warm, specific, and grounded in their adoption data. Lead with business outcomes and end users, not product features."
    },
    gr: {
      id: "gr",
      label: "Policy",
      kicker: "Policy & Public Sector",
      eyebrow: "Policy tutorial guide",
      headline: "into policy work.",
      sub: "Set up the desktop app, enable web search, build a Project per priority issue, and practice with workflows for stakeholder one-pagers, hearing summaries, agency talking points, and weekly policy briefs.",
      note: "Selection saved. Prompts and downloads below are tuned for policy work — analyst voice, evidence-aware, no marketing language.",
      step4: "Create one Project per priority state with the team’s standing positions, your tracker, past briefs, and any state-specific context as the memory layer.",
      step6: "Practice with prompts shaped around the policy voice — neutral, factual, audience-tuned for legislators, agency staff, and public-sector partners.",
      overview: "Each step is short, practical, and tied to a real policy deliverable. Work straight through, then use the checklist before booking a 1-on-1.",
      projectExample: "AI Governance Policy Tracker",
      projectInstruction: "I’m on the Policy team. Outputs are for agency officials, legislative staff, and public-sector partners. Tone: policy analyst, neutral and factual. Avoid superlatives. Flag any outcome claim that needs evidence sourcing. Use plain prose unless I ask for a leave-behind format."
    },
    general: {
      id: "general",
      label: "General",
      kicker: "All other teams",
      eyebrow: "AI tutorial guide",
      headline: "into everyday work.",
      sub: "Set up the desktop app, connect the right tools, organize your work in Projects, and practice with broadly useful Claude workflows every employee can lean on.",
      note: "Selection saved. Prompts below cover general work — email, documents, meetings, and project tasks. Pick a team-specific track later if you change roles.",
      step4: "Create persistent workspaces for any recurring work — a project, an initiative, a vendor evaluation, or a planning cycle.",
      step6: "Practice with starter, intermediate, and advanced prompts shaped around the everyday work of employees.",
      overview: "Each step is short, practical, and connected to a specific setup outcome. Work straight through, then use the checklist before booking a 1-on-1.",
      projectExample: "Q3 Initiative Planning",
      projectInstruction: "I work on [team / function]. Outputs are typically internal documents, status updates, and meeting prep. Tone: clear, professional, and grounded in the team's goals. Surface assumptions explicitly and flag anything that would need verification before going external."
    }
  };

  // ---------------------------------------------------------------------
  // Prompt libraries per team — fed into step-6 dynamically.
  // ---------------------------------------------------------------------
  const promptLibraries = {
    sales: [
      { difficulty: "starter", title: "Summarize and prioritize your inbox",
        blurb: "Use Microsoft 365 context to turn unread email into action buckets.",
        text: "Using my Microsoft 365 connector, review unread emails from the past 48 hours. Organize the items into urgent, follow-up needed, and FYI. For each urgent item, draft one sentence I can edit before sending." },
      { difficulty: "starter", title: "Draft a follow-up from discovery notes",
        blurb: "Turn the Northstar Systems discovery call notes into a polished email with clear next steps.",
        text: "Using the Northstar Systems discovery call notes in my working folder (April 24, 2026), draft a follow-up email to Alex Rivera and Priya Shah. Two to three short paragraphs. Open with something specific from the call. Acknowledge the security review question and confirm the May 1 ROI model. Close with the two most important next steps and dates. No marketing language — write it so a busy executive reads it in 30 seconds." },
      { difficulty: "starter", title: "Compare two vendor quotes",
        blurb: "Upload or attach two PDFs and ask Claude to create a clear comparison table.",
        text: "Here are two quotes for [product or service]. Compare them side by side across total price, contract length, included features, support terms, and fees that are not immediately obvious. Conclude with which you recommend and one sentence explaining why." },
      { difficulty: "starter", title: "Explain a product to a non-technical audience",
        blurb: "Translate product details into executive-friendly language.",
        text: "Explain an AI workflow platform to a non-technical executive sponsor. Focus on the operational problem it solves, how teams use it, and what changes in the day-to-day workflow. Use three short paragraphs and avoid jargon." },
      { difficulty: "intermediate", title: "Build a presentation from a transcript",
        blurb: "Use Cowork with a transcript and the company template to draft a complete deck.",
        text: "Using the meeting transcript in my local working folder and the company PowerPoint template named [template file name], create a [X]-slide presentation for [customer or account]. Include an executive summary, key topics, recommended next steps with owners and due dates, and a final contact slide." },
      { difficulty: "intermediate", title: "Create a territory planning template",
        blurb: "Have Claude structure a reusable monthly or quarterly planning document.",
        text: "Create a quarterly territory planning template for a sales rep covering [region]. Include account names, renewal dates, contract values, prospect pipeline, quarterly goals versus actuals, role-based contact placeholders, relationship status, risks, and next actions." },
      { difficulty: "intermediate", title: "Prepare for a renewal conversation",
        blurb: "Turn account context into objections, talking points, and a call flow.",
        text: "I have a renewal conversation coming up with [customer name]. Here is an account summary: [paste notes or account summary]. Prepare me with likely objections and responses, data or outcomes to reference, a suggested conversation flow, and two relevant expansion angles." },
      { difficulty: "intermediate", title: "Search SharePoint and OneDrive",
        blurb: "Use connected Microsoft 365 context to find and summarize relevant resources.",
        text: "Using my Microsoft 365 connectors, search SharePoint and OneDrive for documents related to [topic]. List the most relevant results, summarize the strongest pieces, and tell me which two or three files I should read before a meeting with an executive sponsor." },
      { difficulty: "advanced", title: "Draft an RFP response section",
        blurb: "Use the Northstar Systems RFP excerpt to practice drafting Section 5.2 with mirrored language.",
        text: "Using the Northstar Systems RFP-2026-08 excerpt in my working folder, draft Section 5.2 (implementation approach narrative) for a response that pairs an AI assistant rollout with workflow transformation support. Mirror the RFP’s own language. 8 pages max, structured with the same headings the RFP uses." },
      { difficulty: "advanced", title: "Pursuit / no-pursuit recommendation",
        blurb: "Build a one-pager that helps you and your manager decide whether to respond to an RFP.",
        text: "Using the Northstar Systems prospect background, discovery call notes, and RFP-2026-08 excerpt in my working folder, draft a one-page pursuit/no-pursuit recommendation for my sales manager. Include: scope and fit, win probability with a one-sentence rationale, required company resources to respond, key risks, and a clear go/no-go recommendation with the reasoning behind it." },
      { difficulty: "advanced", title: "Set up a Monday morning briefing",
        blurb: "Use Cowork scheduled tasks to create a repeatable weekly digest.",
        text: "Every Monday at 7:30am, using Microsoft 365 access, check my calendar for the upcoming week and list meetings with agenda details. Review unread emails from Friday through this morning. Flag the top 3 urgent items and list open follow-ups due this week. Format as a 2-minute briefing." },
      { difficulty: "advanced", title: "Design a new AI workflow for your team",
        blurb: "Move beyond automating current habits and design a better workflow.",
        text: "I am a sales rep covering [region]. I want to use Claude to improve how I work, not just automate the same tasks. Based on prospecting, account management, customer meetings, and internal reporting, suggest three specific workflow ideas and show what Claude would produce for each." }
    ],
    psm: [
      { difficulty: "starter", title: "Personalized check-in agenda",
        blurb: "Use the Riverbend Logistics account docs to build a customer-facing agenda for an upcoming meeting.",
        text: "Using the account documents in this Project, create a check-in agenda for my upcoming meeting with Morgan Lee at Riverbend Logistics. This is a mid-spring check-in focused on implementation progress and QBR planning. The agenda should: (1) open with an adoption highlight from the usage data — something specific to Riverbend that Morgan can share with their leadership team; (2) include three focused discussion points tied to their Year 2 goals and current implementation priorities; (3) include one question that surfaces what frontline teams need most right now; (4) close with space to confirm next steps together. Format as a clean one-page agenda I can share before the meeting." },
      { difficulty: "starter", title: "Partner newsletter or product update email",
        blurb: "Communicate a product update or upcoming PD event in a way that feels personal, not broadcast.",
        text: "Draft a short customer newsletter or email for [CUSTOMER NAME or a group of customer contacts] about [TOPIC — e.g., new resource, upcoming enablement session, product update, QBR data availability]. The audience is [business owners / team leads / operations managers] who are busy and get a lot of email. Lead with what this means for their teams, not with what the company is releasing. Include one concrete next step. Two to three short paragraphs. Include a subject line. Tone: warm, specific, and immediately useful." },
      { difficulty: "starter", title: "Translate a data report for a board audience",
        blurb: "Take a customer data report and rewrite it for an executive audience.",
        text: "Here is a recent customer data report for [customer name]: [paste]. Rewrite the key findings as a one-page narrative the business owner could use with their leadership team. Lead with operational impact, not product metrics. Use plain language." },
      { difficulty: "intermediate", title: "Adoption data narrative",
        blurb: "Write the narrative section of a customer-facing adoption report grounded in real numbers.",
        text: "I’m preparing the data section of Riverbend Logistics’ midyear partner report. Using the adoption data in the account background document, write a two-paragraph narrative for Morgan Lee that: (1) describes what the customer’s data shows about workflow adoption and time saved this year — be specific with teams, numbers, and use cases; (2) explains what these patterns mean for frontline teams and managers in plain language Morgan can share with leadership. Lead with business impact, not product metrics. Flag any claim that goes beyond what the data directly shows." },
      { difficulty: "intermediate", title: "Follow-up email + internal action log",
        blurb: "Turn raw call notes into the customer email AND the action log that keeps you accountable.",
        text: "Using the April 22 call notes in this Project, produce two things and save both as a Word doc named “Riverbend_Followup_April22.docx” in my working folder: (1) A follow-up email to Morgan Lee — two to three short paragraphs, warm and efficient. Open with something positive from the call. Acknowledge the enablement commitment and confirm it’s our priority. Close with the two most important next steps and dates. (2) An internal CSM action log: a bulleted list of every action item with owner and due date, plus a one-sentence account risk flag for my manager." },
      { difficulty: "intermediate", title: "New-account onboarding implementation plan",
        blurb: "Use after a BOY kickoff to document the year-one partnership plan.",
        text: "I’m creating an implementation plan for [CUSTOMER NAME], a new [or Year N] account. They are implementing [PRODUCT(S)] for [TEAM / WORKFLOW], serving approximately [N] users across [N] business units. Key contact roles: [ROLES/TITLES]. Draft a Year 1 implementation plan with: (1) three to four measurable goals tied to adoption and impact targets; (2) a milestone timeline with key checkpoints at kickoff, midpoint, and QBR; (3) CSM and customer action items for the first 60 days; (4) how we’ll measure success at each checkpoint. Format as a one-to-two page document I can review before sharing." },
      { difficulty: "intermediate", title: "Expansion opportunity brief for Sales",
        blurb: "Hand off a real expansion signal to the Sales team with the right context and framing.",
        text: "Based on the account context in this Project, draft a one-page internal expansion opportunity brief for the Sales team regarding [PRODUCT/OPPORTUNITY] at [CUSTOMER NAME]. Include: (1) the specific opportunity — what the customer has signaled interest in and what’s motivating them; (2) the relationship context — who the champion is, their level of trust, and any sensitivities; (3) the recommended approach — how to frame the conversation around business outcomes, not features; (4) timing — when to engage and why." },
      { difficulty: "advanced", title: "At-risk intervention brief",
        blurb: "Build the structured internal brief you’d bring to a risk review.",
        text: "Based on the Riverbend Logistics account documents in this Project, draft a one-page internal at-risk intervention brief for the three teams with low adoption: Dispatch, Claims, and Customer Care. This is for CS leadership review — not for the customer. Include: (1) a one-to-two sentence implementation status for each team, with the specific usage and workflow data; (2) root cause analysis; (3) what we committed to at the October QBR and what’s overdue; (4) a recommended intervention plan with specific actions, owners, and timelines — include a clear recommendation on whether enablement support should be engaged and in what form. Lead with what business outcomes these teams are missing." },
      { difficulty: "advanced", title: "EOY partner meeting deck outline",
        blurb: "Build a five-slide outline that tells a coherent year-in-review story.",
        text: "Using all the context in this Project for Riverbend Logistics, create a five-slide outline for our year-in-review customer meeting with Morgan Lee and their leadership team. For each slide include: a title, two to three specific talking points I can expand into speaker notes, and the Riverbend data or evidence I should pull for that slide. The deck should tell this story in order: what we set out to do this year, where adoption improved and why, where implementation fell short and what we learned, what we’re doing to close the gaps, and what next year looks like. Morgan should be able to use slides 2 and 3 directly in their leadership update." }
    ],
    gr: [
      { difficulty: "starter", title: "Stakeholder one-pager",
        blurb: "Build a leave-behind for a public-sector meeting — audience-specific, fact-based, no superlatives.",
        text: "Draft a one-page leave-behind for a state legislator or agency official who is new to technology governance. Topic: [TOPIC]. State: [STATE]. Plain prose, not bullets, except for a three-item “what this means for [STATE] organizations” section at the bottom. Lead with a ‘so what’ headline. Avoid superlatives. Flag any outcome claim that would need evidence sourcing. Tone: policy analyst, not marketer." },
      { difficulty: "starter", title: "Agency check-in talking points",
        blurb: "Prep for a state agency relationship meeting — concise, audience-tuned, and grounded.",
        text: "Generate three talking points for a check-in with [CONTACT, TITLE] at [STATE] agency on [DATE]. Audience: agency staff, not a marketing audience. Each talking point is one short paragraph with a clear lead. Add one open-ended question to surface their priorities. Flag any claim that needs a source. Background: [PASTE]" },
      { difficulty: "starter", title: "Evidence flag check",
        blurb: "Pre-flight check on any draft going external. Catches claims that need sourcing before you ship.",
        text: "Read the draft below and flag every factual or outcome claim that would need sourcing before going external. For each flagged claim, tell me what kind of source would support it and suggest a more cautious alternative wording I could use if I don’t have evidence ready. Draft: [PASTE]" },
      { difficulty: "intermediate", title: "State-specific policy brief",
        blurb: "Two-page background brief tuned to the audience — agency staff, governor’s office, or legislative staff.",
        text: "Write a state-specific policy brief on [TOPIC] for [STATE]. Audience: [agency staff / governor’s office / legislative staff]. Three sections: current state of the issue in [STATE], the company's relevant product or perspective, and recommended considerations. Two pages max. Include footnoted sources for every factual claim." },
      { difficulty: "intermediate", title: "Legislative hearing summary",
        blurb: "Turn rough hearing notes into a neutral internal summary your team can circulate.",
        text: "Notes from a public [STATE] [chamber] [committee] hearing on [TOPIC], [DATE], pasted below. Produce a two-paragraph internal summary: paragraph one is what was said and by whom, no editorializing; paragraph two is implications for the company's positioning. End with a three-item 30-day watch list. Neutral and factual. Notes: [PASTE]" },
      { difficulty: "intermediate", title: "Regulatory landscape update",
        blurb: "A quick brief for a state — useful for public-sector prep, agency meetings, or internal updates.",
        text: "Brief me on the current [AI governance / workforce automation / public-sector technology] regulatory landscape in [STATE]. Cover: recent appropriations or rulemaking changes, available public-sector funding signals, competitive grant opportunities, and any state-level actions in the last 90 days. Cite sources. Two pages max. Flag anything relevant to a public-sector response." },
      { difficulty: "intermediate", title: "RFP / grant response starter",
        blurb: "Draft a specific section of an RFP or grant response, mirroring the RFP’s own language.",
        text: "Draft a response to the [RFP/grant title] for [STATE/agency]. Section requested: [SECTION NAME]. Word limit: [N]. Use plain prose, not marketing language. Cite sources for any product impact claim. Mirror the language and priorities from the RFP itself. Background materials are in this Project." },
      { difficulty: "advanced", title: "Weekly state legislative brief",
        blurb: "Monday-morning brief on what’s moving in your priority states. Requires web search to be on.",
        text: "Using web search, brief me on AI, data privacy, workforce, and public-sector technology legislation moving in [STATE] this week. For each bill: number, sponsor, status, one-sentence summary, one-sentence relevance to the company. Cite sources. If unsure, say so. One page." },
      { difficulty: "advanced", title: "Schedule the weekly brief in Cowork",
        blurb: "Turn the legislative brief from a one-time output into a recurring workflow.",
        text: "Every Monday at 8:00am, run the [STATE] legislative brief prompt in my [STATE] Policy Project using public sources. Save the output as a Word doc named “[STATE]_LegBrief_[DATE].docx” in my local Policy Weekly Briefs working folder. After I review it, I can move a copy to OneDrive or email the headline summary." }
    ],
    general: [
      { difficulty: "starter", title: "Triage your unread email",
        blurb: "Turn an inbox into action buckets you can actually act on.",
        text: "Using my Microsoft 365 connector, review unread emails from the past 48 hours. Organize the items into urgent, follow-up needed, and FYI. For each urgent item, draft one sentence I can edit before sending." },
      { difficulty: "starter", title: "Summarize a long document",
        blurb: "Turn a 20-page report into the gist a busy colleague can read in 60 seconds.",
        text: "Read the attached document and produce: (1) a 3-sentence executive summary; (2) the five most important points, each one sentence; (3) one open question I should ask the author or owner before acting on this. Use plain prose, no jargon." },
      { difficulty: "starter", title: "Draft a meeting agenda",
        blurb: "Build a focused agenda for a recurring or one-off meeting.",
        text: "Draft a 30-minute meeting agenda on [topic] for a group of [audience]. Three discussion items max. Each item gets a clear question, an owner, and a target outcome. Reserve five minutes at the end for action items. Output as a clean one-pager I can paste into the calendar invite." },
      { difficulty: "starter", title: "Brainstorm with constraints",
        blurb: "Get fresh ideas without the usual generic list — give Claude real constraints to work with.",
        text: "I need ideas for [problem]. Constraints: [budget / timeline / audience / format / tools]. Give me 8 ideas, ranked by how well they fit the constraints. For the top 3, add one sentence on the trade-off each one carries." },
      { difficulty: "intermediate", title: "Compare two documents side by side",
        blurb: "Two PDFs, two proposals, two policy drafts — surface the meaningful differences.",
        text: "Here are two documents on [topic]. Compare them across: scope, key claims, supporting evidence, gaps, and tone. Output as a comparison table followed by a one-paragraph recommendation on which to use as the starting point and why." },
      { difficulty: "intermediate", title: "Build a PowerPoint from a doc",
        blurb: "Use Cowork with a Word doc and the company template to draft a presentation.",
        text: "Using the Word doc in my local working folder and the company PowerPoint template named [template file name], create a [X]-slide presentation summarizing the key points for a [audience]. Include an executive summary, three to five content slides, recommended next steps, and a final contact slide." },
      { difficulty: "intermediate", title: "Search SharePoint and OneDrive",
        blurb: "Use connected Microsoft 365 context to find and summarize relevant resources.",
        text: "Using my Microsoft 365 connectors, search SharePoint and OneDrive for documents related to [topic]. List the most relevant results, summarize the strongest pieces, and tell me which two or three files I should read before a meeting with [audience]." },
      { difficulty: "intermediate", title: "Project kickoff brief",
        blurb: "Translate a fresh assignment into a clean kickoff brief for the team.",
        text: "I’m kicking off a project on [topic] with a team of [size and roles]. Goal: [goal]. Deadline: [date]. Draft a one-page kickoff brief with: context and why now, scope and out-of-scope, success criteria, key risks, and a 30/60/90-day milestone list. Tone: clear and grounded, no buzzwords." },
      { difficulty: "advanced", title: "Set up a Monday morning briefing",
        blurb: "Use Cowork scheduled tasks to create a repeatable weekly digest.",
        text: "Every Monday at 7:30am, using Microsoft 365 access, check my calendar for the upcoming week and list meetings with agenda details. Review unread emails from Friday through this morning. Flag the top 3 urgent items and list open follow-ups due this week. Format as a 2-minute briefing." },
      { difficulty: "advanced", title: "Build a topic-specific Project",
        blurb: "Stand up a Project that lets you query a body of reference material conversationally.",
        text: "I am uploading reference documents for [topic] to this Project. After you process them, answer: what are the three most important takeaways, what disagreements exist across the documents, and what should I read first if I have 15 minutes? Save the answer as a one-page brief named “[Topic]_Brief_[DATE].docx” in my working folder." },
      { difficulty: "advanced", title: "Design a new AI workflow for your role",
        blurb: "Go beyond automating current habits and design a better workflow for the work you actually do.",
        text: "I work on [team / function]. I want to use Claude to improve how I work, not just automate the same tasks. Based on the recurring work I do — [meetings / documents / reporting / research / decisions] — suggest three specific workflow ideas and show what Claude would produce for each." }
    ]
  };

  // ---------------------------------------------------------------------
  // Checklist items per team — extends the universal core checklist.
  // ---------------------------------------------------------------------
  const teamChecklistItems = {
    sales: [
      { id: "northstar-pack", label: "Downloaded the Northstar Systems test pack (background, discovery notes, RFP excerpt) for prompt practice." },
      { id: "pursuit-project", label: "Created a Pursuit-style Project for one real prospect account." },
      { id: "rfp-watch", label: "Picked one open RFP I want to practice drafting a section against." }
    ],
    psm: [
      { id: "riverbend-pack", label: "Downloaded both Riverbend Logistics test documents (account background and April call notes)." },
      { id: "customer-project", label: "Created a Project for one real customer I manage, with notes and the latest adoption report uploaded." },
      { id: "followup-pattern", label: "Practiced the dual-output prompt: customer email + internal action log from a single set of notes." }
    ],
    gr: [
      { id: "web-search-on", label: "Confirmed the web search tool is enabled in Settings (required for the weekly legislative brief)." },
      { id: "state-project", label: "Created a state-specific Policy Project for one priority state, with custom instructions saved." },
      { id: "evidence-flag", label: "Ran the evidence flag prompt on one draft I might send externally." }
    ],
    general: [
      { id: "test-doc-tried", label: "Downloaded one test document and ran a prompt against it to feel how Claude works with files." },
      { id: "general-project", label: "Created at least one Project for a real recurring work area." }
    ]
  };

  // ---------------------------------------------------------------------
  // Test documents per team — drives the downloads page.
  // ---------------------------------------------------------------------
  const testDocsByTeam = {
    sales: [
      { file: "test-documents/Northstar_Systems_Prospect_Background.docx", title: "Northstar Systems — Prospect Account Background", note: "Fictional enterprise prospect account. Use for prospecting, discovery prep, account research, and pursuit briefs." },
      { file: "test-documents/Northstar_Systems_Discovery_Call_Notes_April2026.docx", title: "Northstar Systems — Discovery Call Notes (April 24, 2026)", note: "First-call notes with Alex Rivera and Priya Shah. Use for follow-up emails, internal call summaries, and manager risk briefs." },
      { file: "test-documents/Northstar_Systems_RFP_Excerpt.docx", title: "Northstar Systems — RFP-2026-08 Excerpt", note: "Fictional public RFP excerpt. Use for drafting Section 5.2, Section 5.3, or a pursuit/no-pursuit recommendation." }
    ],
    psm: [
      { file: "test-documents/Riverbend_Logistics_Account_Background.docx", title: "Riverbend Logistics — Account Background", note: "Year 2 customer account with adoption goals, midpoint data, and three at-risk teams: Dispatch, Claims, and Customer Care." },
      { file: "test-documents/Riverbend_Logistics_Call_Notes_April2026.docx", title: "Riverbend Logistics — Call Notes (April 22, 2026)", note: "Mid-spring check-in with Morgan Lee. Use for the dual-output follow-up prompt and at-risk intervention brief." },
      { file: "test-documents/Customer_Success_Claude_Training_Agenda.docx", title: "Customer Success — Training Agenda", note: "The full CSM training agenda — prompts, structure, and post-session prompts you can run on your own customers." }
    ],
    gr: [
      { file: "test-documents/Policy_Team_Claude_Training_Agenda.docx", title: "Policy Team — Training Agenda", note: "The full policy training agenda — demo prompts, regulatory tracking deep dive, and the eight-prompt library." },
      { file: "test-documents/Policy_Training_Attendee_Guide.docx", title: "Policy Training — Attendee Guide", note: "Interactive attendee guide for the live session. Use the prompt-by-prompt walkthrough for solo practice." },
      { file: "test-documents/Policy_Training_Facilitator_Guide.docx", title: "Policy Training — Facilitator Guide", note: "Facilitator-only guide. Use this if you’re leading the policy session for a regional team." }
    ],
    general: [
      { file: "test-documents/Northstar_Systems_Prospect_Background.docx", title: "Northstar Systems — Prospect Account Background (sample doc)", note: "A realistic, lengthy company-style document. Use it to practice summarization, extraction, and Project setup — even if you’re not in sales." },
      { file: "test-documents/Riverbend_Logistics_Account_Background.docx", title: "Riverbend Logistics — Account Background (sample doc)", note: "A second realistic document for cross-comparison or summarization practice." }
    ]
  };

  // ---------------------------------------------------------------------
  // Page metadata
  // ---------------------------------------------------------------------
  const pages = [
    { file: "step-1.html", label: "Install", title: "Download and Install" },
    { file: "step-2.html", label: "Settings", title: "Configure Settings" },
    { file: "step-3.html", label: "Connect", title: "Connect Your Tools" },
    { file: "step-4.html", label: "Projects", title: "Projects" },
    { file: "step-5.html", label: "Cowork", title: "Cowork" },
    { file: "step-6.html", label: "Practice", title: "Skill Challenges" }
  ];

  const currentFile = location.pathname.split("/").pop() || "index.html";
  const currentStep = pages.findIndex((page) => page.file === currentFile);

  // ---------------------------------------------------------------------
  // Team helpers
  // ---------------------------------------------------------------------
  function getTeam() {
    const stored = localStorage.getItem(TEAM_STORAGE_KEY);
    return stored && teams[stored] ? teams[stored] : null;
  }

  function setTeam(id) {
    if (!teams[id]) return;
    localStorage.setItem(TEAM_STORAGE_KEY, id);
    applyTeamCopy();
    renderTeamChip();
    renderTeamPicker();
    renderChallenges();
    renderTeamChecklistItems();
    renderTestDocs();
  }

  function clearTeam() {
    localStorage.removeItem(TEAM_STORAGE_KEY);
    applyTeamCopy();
    renderTeamChip();
    renderTeamPicker();
    renderChallenges();
    renderTeamChecklistItems();
    renderTestDocs();
  }

  function applyTeamCopy() {
    const team = getTeam();
    const fields = ["eyebrow", "headline", "sub", "note", "step4", "step6", "overview"];
    fields.forEach((field) => {
      const nodes = document.querySelectorAll(`[data-team-${field}]`);
      nodes.forEach((node) => {
        if (team) {
          node.textContent = team[field];
        }
      });
    });

    const projectExampleNodes = document.querySelectorAll("[data-team-project-example]");
    projectExampleNodes.forEach((node) => {
      if (team) node.textContent = team.projectExample;
    });
    const projectInstructionNodes = document.querySelectorAll("[data-team-project-instruction]");
    projectInstructionNodes.forEach((node) => {
      if (team) node.textContent = team.projectInstruction;
    });

    document.body.dataset.team = team ? team.id : "none";
  }

  // ---------------------------------------------------------------------
  // Header rendering
  // ---------------------------------------------------------------------
  function renderHeader() {
    const header = document.querySelector(".site-header");
    if (!header) return;

    const dots = pages.map((page, index) => {
      const state = currentStep >= 0 && index < currentStep ? " done" : currentStep === index ? " current" : "";
      return `<a class="nav-step-dot${state}" href="${page.file}" title="Step ${index + 1}: ${page.title}"></a>`;
    }).join("");

    const stepLabel = currentStep >= 0 ? `Step ${currentStep + 1} of ${pages.length}` : "Start here";
    const navActive = (file) => currentFile === file ? " active" : "";

    header.innerHTML = `
      <div class="brand-stripe"></div>
      <div class="nav-inner">
        <a class="nav-brand" href="index.html" aria-label="Claude tutorial home">
          <span class="brand-mark" aria-hidden="true">Claude</span>
          <span class="brand-divider" aria-hidden="true"></span>
          <span class="brand-copy">
            <strong>Claude Tutorial Guide</strong>
            <span>Setup steps and practice workflows</span>
          </span>
        </a>
        <div class="nav-actions">
          <div class="nav-links" aria-label="Primary">
            <a class="nav-link${navActive("index.html")}" href="index.html">Overview</a>
            <a class="nav-link${navActive("test-documents.html")}" href="test-documents.html">Test docs</a>
            <a class="nav-link${navActive("tips.html")}" href="tips.html">Tips</a>
            <a class="nav-link${navActive("checklist.html")}" href="checklist.html">Checklist</a>
          </div>
          <div class="nav-team-slot" id="nav-team-slot"></div>
          <div class="nav-progress" aria-label="Tutorial progress">
            ${dots}
            <span class="nav-step-label">${stepLabel}</span>
          </div>
        </div>
      </div>`;
  }

  function renderTeamChip() {
    const slot = document.getElementById("nav-team-slot");
    if (!slot) return;
    const team = getTeam();
    if (!team) {
      slot.innerHTML = `<a class="team-chip team-chip-empty" href="index.html#team-picker">
        <span class="team-chip-dot"></span>
        Pick your team
      </a>`;
      return;
    }
    slot.innerHTML = `<div class="team-chip team-chip-${team.id}" title="${team.kicker}">
      <span class="team-chip-dot"></span>
      <span>${team.label}</span>
      <a class="team-chip-start" href="step-1.html">Start</a>
      <a class="team-chip-edit" href="index.html#team-picker" aria-label="Change team">change</a>
    </div>`;
  }

  // ---------------------------------------------------------------------
  // Team picker (landing page)
  // ---------------------------------------------------------------------
  function renderTeamPicker() {
    const picker = document.getElementById("team-picker");
    if (!picker) return;
    const team = getTeam();
    const cards = picker.querySelectorAll(".team-card");
    cards.forEach((card) => {
      const isActive = team && card.dataset.team === team.id;
      card.classList.toggle("active", !!isActive);
      card.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
    const foot = document.getElementById("team-picker-foot");
    if (foot) {
      if (team) {
        foot.hidden = false;
        const status = foot.querySelector("[data-team-status]");
        if (status) {
          status.innerHTML = `<strong>You’re set as ${team.label}.</strong> Tutorial copy, prompts, checklist, and downloads are now tuned for your work.`;
        }
      } else {
        foot.hidden = true;
      }
    }
  }

  function initTeamPickerEvents() {
    const picker = document.getElementById("team-picker");
    if (!picker) return;
    picker.querySelectorAll(".team-card").forEach((card) => {
      card.addEventListener("click", () => setTeam(card.dataset.team));
    });
    const clear = document.getElementById("team-clear");
    if (clear) clear.addEventListener("click", clearTeam);
  }

  // ---------------------------------------------------------------------
  // Stepper
  // ---------------------------------------------------------------------
  function renderStepper() {
    const slot = document.getElementById("stepper-slot");
    if (!slot || currentStep < 0) return;

    slot.innerHTML = `<div class="stepper" aria-label="Tutorial steps">
      ${pages.map((page, index) => {
        const state = index < currentStep ? " done" : index === currentStep ? " current" : "";
        return `<a class="stepper-item${state}" href="${page.file}">
          <span class="stepper-num">${index + 1}</span>
          <span class="stepper-label">${page.label}</span>
        </a>`;
      }).join("")}
    </div>`;
  }

  // ---------------------------------------------------------------------
  // Footer
  // ---------------------------------------------------------------------
  function renderFooter() {
    const footer = document.querySelector(".site-footer");
    if (!footer) return;

    footer.innerHTML = `
      <div class="footer-inner">
        <div class="footer-copy">
          <p>A practical Claude tutorial path for teams adopting AI at work.</p>
          <p class="footer-note">Practice files are fictional and designed for hands-on learning.</p>
        </div>
        <div class="footer-links">
          <a class="footer-booking-btn" href="mailto:goodallben4@gmail.com?subject=Claude%20workflow%20coaching">Schedule coaching</a>
          <a href="https://claude.com/download" target="_blank" rel="noopener">Claude download</a>
          <a href="https://support.claude.com/en/articles/10065433-install-claude-desktop" target="_blank" rel="noopener">Install help</a>
          <a href="test-documents.html">Test documents</a>
          <a href="tips.html">Field notes</a>
        </div>
      </div>`;
  }

  // ---------------------------------------------------------------------
  // Scroll progress + reveal
  // ---------------------------------------------------------------------
  function initScrollProgress() {
    const bar = document.getElementById("scroll-progress");
    if (!bar) return;

    const update = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.width = total > 0 ? `${(window.scrollY / total) * 100}%` : "0%";
    };

    window.addEventListener("scroll", update, { passive: true });
    update();
  }

  function initReveal() {
    const items = document.querySelectorAll(".reveal, .step-card, .overview-card, .feature-card, .challenge-card, .check-item, .callout, .info-box, .warn-box, .tip-box, .enterprise-box, .schedule-card, .download-card, .team-card");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach((item) => item.classList.add("visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.12 });

    items.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index * 45, 260)}ms`;
      observer.observe(item);
    });
  }

  // ---------------------------------------------------------------------
  // Tabs / filters / copy / accordions (preserved from original)
  // ---------------------------------------------------------------------
  function initTabs() {
    const buttons = document.querySelectorAll("[data-tab-target]");
    if (!buttons.length) return;

    const storageKey = "claude-tutorial-os";
    const defaultTab = sessionStorage.getItem(storageKey) || buttons[0].dataset.tabTarget;

    function activate(id) {
      buttons.forEach((button) => {
        button.classList.toggle("active", button.dataset.tabTarget === id);
        button.setAttribute("aria-selected", button.dataset.tabTarget === id ? "true" : "false");
      });
      document.querySelectorAll("[data-tab-panel]").forEach((panel) => {
        panel.classList.toggle("active", panel.dataset.tabPanel === id);
      });
      sessionStorage.setItem(storageKey, id);
    }

    buttons.forEach((button) => button.addEventListener("click", () => activate(button.dataset.tabTarget)));
    activate(defaultTab);
  }

  function initFilters() {
    const buttons = document.querySelectorAll("[data-filter]");
    if (!buttons.length) return;

    buttons.forEach((button) => {
      button.addEventListener("click", () => {
        buttons.forEach((item) => item.classList.remove("active"));
        button.classList.add("active");
        const filter = button.dataset.filter;
        const cards = document.querySelectorAll(".challenge-card");
        cards.forEach((card) => {
          const show = filter === "all" || card.dataset.difficulty === filter;
          card.classList.toggle("hidden", !show);
        });
      });
    });
  }

  function initCopyButtons(scope) {
    const root = scope || document;
    root.querySelectorAll(".copy-btn:not([data-copy-bound])").forEach((button) => {
      button.dataset.copyBound = "true";
      button.addEventListener("click", async () => {
        const prompt = button.closest(".prompt-block").querySelector(".prompt-text");
        if (!prompt) return;

        try {
          await navigator.clipboard.writeText(prompt.textContent.trim());
          button.textContent = "Copied";
          button.classList.add("copied");
        } catch (error) {
          button.textContent = "Try again";
        }

        window.setTimeout(() => {
          button.textContent = "Copy";
          button.classList.remove("copied");
        }, 1800);
      });
    });
  }

  function initAccordions() {
    document.querySelectorAll(".accordion-header").forEach((button) => {
      button.addEventListener("click", () => {
        const item = button.closest(".accordion-item");
        const parent = button.closest(".accordion");
        const wasOpen = item.classList.contains("open");

        parent.querySelectorAll(".accordion-item").forEach((other) => {
          other.classList.remove("open");
          other.querySelector(".accordion-header").setAttribute("aria-expanded", "false");
        });

        if (!wasOpen) {
          item.classList.add("open");
          button.setAttribute("aria-expanded", "true");
        }
      });
    });
  }

  // ---------------------------------------------------------------------
  // Step 6 challenge rendering
  // ---------------------------------------------------------------------
  function renderChallenges() {
    const slot = document.getElementById("challenges-slot");
    if (!slot) return;
    const team = getTeam() || teams.general;
    const library = promptLibraries[team.id] || promptLibraries.general;
    const headline = document.getElementById("challenges-headline");
    if (headline) {
      headline.textContent = `${team.label} prompt library`;
    }
    const blurb = document.getElementById("challenges-blurb");
    if (blurb) {
      blurb.textContent = `Built around ${team.kicker.toLowerCase()} workflows. Copy, paste, and adapt the bracketed details. Filter by difficulty, or scroll the whole list.`;
    }
    slot.innerHTML = library.map((p, idx) => {
      const badgeClass = `badge-${p.difficulty}`;
      const badgeLabel = p.difficulty.charAt(0).toUpperCase() + p.difficulty.slice(1);
      return `<article class="challenge-card" data-difficulty="${p.difficulty}">
        <span class="badge ${badgeClass}">${badgeLabel}</span>
        <h3>${escapeHtml(p.title)}</h3>
        <p>${escapeHtml(p.blurb)}</p>
        <div class="prompt-block">
          <div class="prompt-label">Prompt ${idx + 1}</div>
          <p class="prompt-text">${escapeHtml(p.text)}</p>
          <button class="copy-btn" type="button">Copy</button>
        </div>
      </article>`;
    }).join("");
    initCopyButtons(slot);
    // Re-apply current filter if user already chose one
    const activeFilter = document.querySelector("[data-filter].active");
    if (activeFilter && activeFilter.dataset.filter !== "all") {
      const filter = activeFilter.dataset.filter;
      slot.querySelectorAll(".challenge-card").forEach((card) => {
        card.classList.toggle("hidden", card.dataset.difficulty !== filter);
      });
    }
    // Animate newly inserted cards
    if ("IntersectionObserver" in window) {
      slot.querySelectorAll(".challenge-card").forEach((c) => c.classList.add("visible"));
    }
  }

  // ---------------------------------------------------------------------
  // Checklist (universal + team-specific) and progress
  // ---------------------------------------------------------------------
  function renderTeamChecklistItems() {
    const slot = document.getElementById("team-checklist-slot");
    if (!slot) return;
    const team = getTeam();
    const items = team ? (teamChecklistItems[team.id] || []) : [];
    if (!items.length) {
      slot.innerHTML = "";
    } else {
      slot.innerHTML = `
        <div class="checklist-subhead">
          <p class="section-kicker">${team.label} extras</p>
          <h3>${team.label}-specific setup</h3>
        </div>
        <div class="checklist">
          ${items.map((item) => `
            <div class="check-item" data-id="team-${team.id}-${item.id}">
              <span class="check-box">&#10003;</span>
              <span class="check-label">${escapeHtml(item.label)}</span>
            </div>
          `).join("")}
        </div>
      `;
    }
    initChecklist();
  }

  function initChecklist() {
    const items = document.querySelectorAll(".check-item");
    if (!items.length) return;

    const fill = document.getElementById("progress-fill");
    const count = document.getElementById("progress-count");
    const total = document.getElementById("progress-total");
    const schedule = document.querySelector(".schedule-card");
    const storagePrefix = "claude-ca-check-";
    const totalCountNode = document.getElementById("progress-total-count");

    function update() {
      const allItems = document.querySelectorAll(".check-item");
      const done = document.querySelectorAll(".check-item.checked").length;
      const totalItems = allItems.length;
      if (fill) fill.style.width = totalItems ? `${(done / totalItems) * 100}%` : "0%";
      if (count) count.textContent = `${done} of ${totalItems} complete`;
      if (totalCountNode) totalCountNode.textContent = String(totalItems);
      const readyThreshold = Math.max(8, Math.ceil(totalItems * 0.7));
      if (total) total.textContent = done >= readyThreshold ? "Ready for workflow coaching" : "Keep going before the 1-on-1";
      if (schedule) schedule.dataset.ready = done >= readyThreshold ? "true" : "false";
    }

    items.forEach((item) => {
      if (item.dataset.bound === "true") return;
      item.dataset.bound = "true";
      const key = storagePrefix + item.dataset.id;
      if (localStorage.getItem(key) === "true") item.classList.add("checked");

      item.addEventListener("click", () => {
        item.classList.toggle("checked");
        localStorage.setItem(key, item.classList.contains("checked") ? "true" : "false");
        update();
      });
    });

    update();
  }

  // ---------------------------------------------------------------------
  // Test documents page rendering
  // ---------------------------------------------------------------------
  function renderTestDocs() {
    const slot = document.getElementById("test-docs-slot");
    if (!slot) return;
    const team = getTeam();
    const headline = document.getElementById("test-docs-headline");
    const blurb = document.getElementById("test-docs-blurb");
    if (headline) {
      headline.textContent = team ? `${team.label} test documents` : "Test documents by team";
    }
    if (blurb) {
      blurb.textContent = team
        ? `These files are sized to feel like real ${team.label} work. Download what you need, drop it into a folder Claude can see, and use the prompts in Step 6.`
        : "Pick a team on the home page to see the right downloads. The full set is listed below.";
    }
    if (team) {
      const docs = testDocsByTeam[team.id] || [];
      slot.innerHTML = renderDocSection(`${team.label} pack`, docs);
    } else {
      const sections = ["sales", "psm", "gr", "general"].map((id) => {
        return renderDocSection(`${teams[id].label} — ${teams[id].kicker}`, testDocsByTeam[id] || []);
      });
      slot.innerHTML = sections.join("");
    }
  }

  function renderDocSection(title, docs) {
    if (!docs.length) return "";
    return `<div class="download-section">
      <h2>${escapeHtml(title)}</h2>
      <div class="download-grid">
        ${docs.map((doc) => `
          <a class="download-card" href="${doc.file}" download>
            <span class="download-card-icon" aria-hidden="true">DOCX</span>
            <div class="download-card-body">
              <strong>${escapeHtml(doc.title)}</strong>
              <span>${escapeHtml(doc.note)}</span>
            </div>
            <span class="download-card-action">Download</span>
          </a>
        `).join("")}
      </div>
    </div>`;
  }

  // ---------------------------------------------------------------------
  // Tiny helpers
  // ---------------------------------------------------------------------
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/\"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  // ---------------------------------------------------------------------
  // Boot
  // ---------------------------------------------------------------------
  renderHeader();
  renderTeamChip();
  renderStepper();
  renderFooter();
  initScrollProgress();
  applyTeamCopy();
  renderTeamPicker();
  initTeamPickerEvents();
  renderChallenges();
  renderTeamChecklistItems();
  renderTestDocs();
  initReveal();
  initTabs();
  initFilters();
  initCopyButtons();
  initAccordions();
  initChecklist();
})();
