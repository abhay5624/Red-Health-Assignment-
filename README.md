
# Smart Discount Allocation Engine

## Overview
This engine fairly and dynamically allocates a fixed discount kitty among sales agents at a location, based on their performance, seniority, targets achieved, and active clients. The allocation is data-driven, explainable, and robust to edge cases.

## Approach
- Normalize agent attributes (performance, seniority, targets, clients) to a common scale using absolute normalization:
  - Performance and target percent are divided by 100 (e.g., 80% → 0.8).
  - Seniority and active clients are divided by configurable or reasonable maximums (e.g., 24 months, 20 clients).
  - This ensures that low absolute values yield low scores, not just low relative to peers.
- Compute a weighted score for each agent using configurable weights for each attribute.
- Allocate a base amount to all agents, then distribute a bonus pool proportionally to scores.
- Bonus pool shrinks exponentially (quartic scaling) for poor overall performance, so low-performing agents get very little extra.
- Enforce minimum/maximum per-agent allocation if configured.
- Output includes a justification for each agent's allocation, referencing their key strengths.

## Assumptions
- All input fields are present and valid.
- Kitty is a positive integer.
- No agent receives less than min or more than max (if set).
- If the kitty is insufficient for minimum base allocation, no distribution occurs.
- If all agent attributes are low (e.g., all 1s), their scores and bonus allocations will also be low, even if they are equal.

## Input Format
Example (`sample_input.json`):
```json
{
  "siteKitty": 10000,
  "salesAgents": [
    {
      "id": "A1",
      "performanceScore": 90,
      "seniorityMonths": 18,
      "targetAchievedPercent": 85,
      "activeClients": 12
    },
    {
      "id": "A2",
      "performanceScore": 70,
      "seniorityMonths": 6,
      "targetAchievedPercent": 60,
      "activeClients": 8
    }
  ]
}
```

## Output Format
Example:
```json
{
  "Remaining_Kitty": 0,
  "allocations": [
    {
      "id": "A1",
      "assignedDiscount": 6000,
      "justification": "Consistently high performance and long-term contribution"
    },
    {
      "id": "A2",
      "assignedDiscount": 4000,
      "justification": "Moderate performance with potential for growth"
    }
  ]
}
```

## Configuration
- `minBaseAmount`: Minimum allocation per agent (default: 1000)
- `maxBaseAmount`: Maximum allocation per agent (default: 3000)
- `basePercent`: Fraction of kitty for base allocation (default: 0.7)
- `maxSeniorityMonths`: Maximum value for seniority normalization (default: 60)
- `maxActiveClients`: Maximum value for active clients normalization (default: 20)
- Weights for each attribute can be tuned in the config

## How to Run
1. Install Node.js
2. Place your input in `sample_input.json`
3. Run: `node index.js sample_input.json`
4. See output in the console

## How to Test
Run all tests with:
```
npm test
```
or for Jest output:
```
npx jest --silent=false
```

## Notes
- Bonus pool shrinks exponentially (quartic scaling) for poor performance, so low-performing agents get very little extra.
- Absolute normalization ensures that low attribute values (even if all agents are equal) result in low scores and low bonus allocations.
- The system is robust to edge cases (all-same, all-low, rounding, insufficient kitty, etc).