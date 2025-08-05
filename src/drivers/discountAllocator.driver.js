import  normalizeAgent  from "../utils/normalization.js";
function getMaxValues(agents) {
  return {
    maxPerformance: Math.max(...agents.map(a => a.performanceScore)) || 1,
    maxSeniority: Math.max(...agents.map(a => a.seniorityMonths)) || 1,
    maxTarget: Math.max(...agents.map(a => a.targetAchievedPercent)) || 1,
    maxClients: Math.max(...agents.map(a => a.activeClients)) || 1
  };
}


function allocateDiscounts(siteKitty, salesAgents, config = {}) {
  const n = salesAgents.length;
  const basePercent = config.basePercent ?? 0.5;  
  const minBaseAmount = config.minBaseAmount ?? 1000;
  const maxBaseAmount = config.maxBaseAmount ?? 3000;
  let baseAllocation = (siteKitty * basePercent) / n;
  baseAllocation = Math.min(baseAllocation, maxBaseAmount);
  baseAllocation = Math.max(baseAllocation, minBaseAmount);
  const weights = {
    performance: config.performance ?? 0.4,
    seniority: config.seniority ?? 0.2,
    target: config.target ?? 0.3,
    clients: config.clients ?? 0.1
  };
   if (siteKitty < n * minBaseAmount) {
    return 'Not enough kitty is present for distribution';
  }

  let baseTotal = baseAllocation * n;

  const maxValues = getMaxValues(salesAgents);
  const normalizedAgents = salesAgents.map(agent => normalizeAgent(agent, maxValues));
  const scores = normalizedAgents.map(a =>
    Number(weights.performance) * (a.performance) +
    Number(weights.seniority) * (a.seniority) +
    Number(weights.target) * (a.target) +
    Number(weights.clients) * (a.clients)
  );

  const maxScorePerAgent = Number(weights.performance) + Number(weights.seniority) + Number(weights.target) + Number(weights.clients);
  const maxTotalScore = maxScorePerAgent * n;
  const totalScore = scores.reduce((a, b) => a + b, 0);
  const bonusPool = (siteKitty - baseTotal) * Math.pow((totalScore / (maxTotalScore || 1)),1);
  console.log(`totalScore: ${totalScore}, maxTotalScore: ${maxTotalScore}, bonusPool: ${bonusPool}`);

  const allocations = salesAgents.map((agent, i) => {
    let bonus = 0;
    if (totalScore > 0 && bonusPool > 0) {
      bonus = (scores[i] / totalScore) * bonusPool;
    }
    return {
      id: agent.id,
      assignedDiscount: Math.round(baseAllocation + bonus),
      justification: "Allocation based on performance, seniority, targets, and active clients."
    };
  });
  const returnAnswer = {
    Remaining_Kitty: siteKitty - allocations.reduce((sum, a) => sum + a.assignedDiscount, 0),
    allocations: allocations
  }
  return returnAnswer;
}

export default allocateDiscounts;