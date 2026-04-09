import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // Clear existing data
  await prisma.liveSession.deleteMany();
  await prisma.preparedBrief.deleteMany();
  await prisma.scheduledConversation.deleteMany();

  const now = new Date();
  const timezone = Intl.DateTimeFormat().resolvedOptions().timeZone;

  // 1. Scheduled ~2 hours from now
  const twoHoursFromNow = new Date(now.getTime() + 2 * 60 * 60 * 1000);
  await prisma.scheduledConversation.create({
    data: {
      topic: "The Future of Space Exploration",
      topicNotes:
        "Interested in private space companies vs. government programs. What's realistic in the next 10 years?",
      scheduledAt: twoHoursFromNow,
      timezone,
      conversationStyle: "brainstorm",
      deliveryMode: "browser",
      status: "scheduled",
    },
  });

  // 2. Scheduled ~30 min from now with PreparedBrief (status: ready)
  const thirtyMinFromNow = new Date(now.getTime() + 30 * 60 * 1000);
  const readyConvo = await prisma.scheduledConversation.create({
    data: {
      topic: "Understanding the Housing Market",
      topicNotes:
        "First-time buyer perspective. What are the real factors driving prices right now?",
      scheduledAt: thirtyMinFromNow,
      timezone,
      conversationStyle: "coach",
      deliveryMode: "browser",
      status: "ready",
    },
  });

  await prisma.preparedBrief.create({
    data: {
      conversationId: readyConvo.id,
      sourceQueries: JSON.stringify([
        "current US housing market trends 2026",
        "first-time home buyer challenges 2026",
        "housing affordability index latest data",
      ]),
      synthesizedBrief:
        "The U.S. housing market in early 2026 shows continued pressure on affordability, with median home prices hovering around $420,000 nationally. Mortgage rates have stabilized in the 5.5-6% range after the Fed's recent adjustments. Inventory remains tight in most metro areas, though new construction starts have picked up modestly. First-time buyers face particular challenges: the median down payment has risen to 8% of purchase price, and student loan debt continues to constrain buying power for younger demographics. Notable trends include the growing popularity of assumable mortgages, increased interest in secondary markets (smaller cities with remote work appeal), and several state-level programs expanding down payment assistance.",
    },
  });

  // 3. Completed yesterday with PreparedBrief + LiveSession
  const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000);
  const completedConvo = await prisma.scheduledConversation.create({
    data: {
      topic: "Is AI Art Actually Art?",
      topicNotes:
        "Want to explore both sides. I lean toward yes, but want my assumptions challenged.",
      scheduledAt: yesterday,
      timezone,
      conversationStyle: "challenger",
      deliveryMode: "browser",
      status: "completed",
    },
  });

  await prisma.preparedBrief.create({
    data: {
      conversationId: completedConvo.id,
      sourceQueries: JSON.stringify([
        "AI art debate 2026",
        "copyright AI generated artwork legal status",
        "artists perspectives on AI tools",
      ]),
      synthesizedBrief:
        "The debate around AI-generated art has intensified in 2026. Key developments: several major art competitions now have separate AI-assisted categories. The U.S. Copyright Office has refined its stance — works with substantial human creative direction can receive partial copyright protection. Major artists remain divided: some have embraced AI as a collaborating tool (comparable to digital photography's emergence), while others argue it fundamentally undermines creative labor. The economic impact is measurable: commercial illustration rates have dropped 20-30% in sectors where AI tools are prevalent, but demand for high-end, human-only work has actually increased as a premium category.",
    },
  });

  await prisma.liveSession.create({
    data: {
      conversationId: completedConvo.id,
      startedAt: new Date(yesterday.getTime() + 1000),
      endedAt: new Date(yesterday.getTime() + 18 * 60 * 1000),
      status: "ended",
    },
  });

  // 4. Missed last week
  const lastWeek = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
  await prisma.scheduledConversation.create({
    data: {
      topic: "Learning to Play Chess Better",
      topicNotes: "I know the basics but plateau around 1200 ELO. What should I focus on?",
      scheduledAt: lastWeek,
      timezone,
      conversationStyle: "direct",
      deliveryMode: "browser",
      status: "missed",
    },
  });

  // 5. Scheduled for tomorrow
  const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
  await prisma.scheduledConversation.create({
    data: {
      topic: "The Psychology of Procrastination",
      topicNotes:
        "Why do smart people procrastinate? What does the latest research say about overcoming it?",
      scheduledAt: tomorrow,
      timezone,
      conversationStyle: "natural_segue",
      deliveryMode: "browser",
      status: "scheduled",
    },
  });

  console.log("Seed data created successfully.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
