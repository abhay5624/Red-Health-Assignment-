function normalizeAgent(agent, maxValues) {
  return {
    performance: agent.performanceScore / 100,
    seniority: agent.seniorityMonths /( process.env.maxSeniorityMonths ?  Number(process.env.maxSeniorityMonths)  : 60),
    target: agent.targetAchievedPercent / 100,
    clients: agent.activeClients / (process.env.maxActiveClients ? Number(process.env.maxActiveClients) : 20)
  };
}

export default normalizeAgent;