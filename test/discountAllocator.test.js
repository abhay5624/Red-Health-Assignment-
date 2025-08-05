

import allocateDiscounts from '../src/drivers/discountAllocator.driver.js';

describe('allocateDiscounts', () => {
  test('Normal case: higher performer gets more', () => {
    const result = allocateDiscounts(10000, [
      { id: 'A1', performanceScore: 90, seniorityMonths: 18, targetAchievedPercent: 85, activeClients: 12 },
      { id: 'A2', performanceScore: 70, seniorityMonths: 6, targetAchievedPercent: 60, activeClients: 8 }
    ]);
    expect(result).toHaveProperty('Remaining_Kitty');
    expect(result).toHaveProperty('allocations');
    expect(Array.isArray(result.allocations)).toBe(true);
    expect(result.allocations).toHaveLength(2);
    expect(result.allocations[0].assignedDiscount).toBeGreaterThan(result.allocations[1].assignedDiscount);
    expect(result.allocations[0].id).toBe('A1');
    expect(result.allocations[1].id).toBe('A2');
    expect(result.allocations[0].assignedDiscount + result.allocations[1].assignedDiscount + result.Remaining_Kitty).toBeLessThanOrEqual(10000);
    expect(typeof result.allocations[0].justification).toBe('string');
  });

  test('All-same scores: should split equally', () => {
    const result = allocateDiscounts(10000, [
      { id: 'B1', performanceScore: 50, seniorityMonths: 12, targetAchievedPercent: 50, activeClients: 5 },
      { id: 'B2', performanceScore: 50, seniorityMonths: 12, targetAchievedPercent: 50, activeClients: 5 }
    ]);
    expect(result.allocations).toHaveLength(2);
    expect(result.allocations[0].assignedDiscount).toBe(result.allocations[1].assignedDiscount);
    expect(result.allocations[0].assignedDiscount + result.allocations[1].assignedDiscount + result.Remaining_Kitty).toBeLessThanOrEqual(10000);
  });

 

  test('Insufficient kitty for minimum base allocation', () => {
    const result = allocateDiscounts(10, [
      { id: 'E1', performanceScore: 80, seniorityMonths: 10, targetAchievedPercent: 80, activeClients: 5 },
      { id: 'E2', performanceScore: 80, seniorityMonths: 10, targetAchievedPercent: 80, activeClients: 5 }
    ], { minBaseAmount: 100 });
    expect(result).toBe('Not enough kitty is present for distribution');
  });

  test('Poor performance: low points, low bonus pool', () => {
    const result = allocateDiscounts(10000, [
      { id: 'D1', performanceScore: 1, seniorityMonths: 1, targetAchievedPercent: 1, activeClients: 1 },
      { id: 'D2', performanceScore: 1, seniorityMonths: 1, targetAchievedPercent: 1, activeClients: 1 }
    ]);
    expect(result.allocations).toHaveLength(2);
    expect(result.allocations[0].assignedDiscount + result.allocations[1].assignedDiscount + result.Remaining_Kitty).toBeLessThanOrEqual(10000);
    expect(result.allocations[0].assignedDiscount + result.allocations[1].assignedDiscount).toBeLessThan(7000);
  });
});