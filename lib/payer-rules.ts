import { PayerRule } from '@/types';

/**
 * Payer Rules Database
 * 
 * This module contains a hardcoded database of payer-specific rules for CPT codes.
 * 
 * NOTE: This is a demonstration implementation with hardcoded rules. In a production
 * environment, this data would typically be stored in a database (e.g., PostgreSQL,
 * MongoDB) or retrieved from an external API. The hardcoded approach is used here
 * for simplicity and to demonstrate the data structure and lookup patterns.
 * 
 * Structure: PAYER_RULES[payer_name][cpt_code] = PayerRule
 * 
 * This nested Record structure allows for efficient O(1) lookups by payer name
 * and CPT code combination.
 */
export const PAYER_RULES: Record<string, Record<string, PayerRule>> = {
  Aetna: {
    '70551': {
      payer: 'Aetna',
      cpt: '70551',
      requirements: [
        'Neurological deficit documented (e.g., weakness, numbness, altered sensation)',
        'Symptoms present for at least 6 weeks',
        'Conservative treatment attempted (e.g., physical therapy, medication)',
      ],
    },
  },
};

/**
 * Retrieves a payer rule for a specific payer and CPT code combination.
 * 
 * This function performs a lookup in the PAYER_RULES database and returns
 * the corresponding PayerRule if found. If no rule exists for the given
 * payer/CPT combination, it throws a descriptive error.
 * 
 * @param payer - The name or identifier of the insurance payer (e.g., "Aetna")
 * @param cpt - The CPT (Current Procedural Terminology) code (e.g., "70551")
 * @returns The PayerRule object containing payer, CPT, and requirements
 * @throws Error if no rule is found for the given payer/CPT combination
 * 
 * @example
 * ```typescript
 * const rule = getPayerRules('Aetna', '70551');
 * console.log(rule.requirements); // Array of requirement strings
 * ```
 */
export function getPayerRules(payer: string, cpt: string): PayerRule {
  const payerRules = PAYER_RULES[payer];
  
  if (!payerRules) {
    throw new Error(`No rules found for payer: ${payer}`);
  }
  
  const rule = payerRules[cpt];
  
  if (!rule) {
    throw new Error(`No rules found for ${payer} CPT ${cpt}`);
  }
  
  return rule;
}

