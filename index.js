import fs from 'fs';
import { configDotenv } from 'dotenv';
import  allocateDiscounts  from './src/drivers/discountAllocator.driver.js';

configDotenv();

function getInput() {
  const inputPath = process.argv[2] || 'src/IO/sampleInput.json';
  return JSON.parse(fs.readFileSync(inputPath, 'utf-8'));
}

function main() {
  const input = getInput();
  const allocations = allocateDiscounts(input.siteKitty, input.salesAgents,
    {
      minBaseAmount: process.env.minBaseAmount,
      maxBaseAmount: process.env.maxBaseAmount,
      performance: process.env.performance,
      seniority: process.env.seniority,
      target: process.env.target,
      clients: process.env.clients,
      basePercent: process.env.basePercent
    });
  console.log(allocations)
  fs.writeFileSync("src/IO/sampleOutput.json",JSON.stringify(allocations,null,2))
};
main();