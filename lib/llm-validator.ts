import OpenAI from 'openai';
import { ValidationResult } from '@/types';
import { getPayerRules } from './payer-rules';

// Initialize OpenAI client with API key from environment variables
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

/**
 * Validates a clinical note against payer-specific requirements for a given CPT code.
 * 
 * This function uses OpenAI's GPT-4 Turbo model to analyze the clinical note and
 * determine if it meets all the requirements specified by the payer for the given CPT code.
 * 
 * @param payer - The name or identifier of the insurance payer (e.g., "Aetna")
 * @param cpt - The CPT (Current Procedural Terminology) code (e.g., "70551")
 * @param clinicalNote - The clinical note text to validate
 * @returns A Promise that resolves to a ValidationResult containing compliance status,
 *          missing requirements, confidence score, and reasoning
 * @throws Error if API key is missing, network errors occur, or response is invalid
 */
export async function validateClinicalNote(
  payer: string,
  cpt: string,
  clinicalNote: string
): Promise<ValidationResult> {
  console.log(`Validating clinical note for ${payer} ${cpt}`);

  // Check if API key is configured
  if (!process.env.OPENAI_API_KEY) {
    const error = 'OPENAI_API_KEY environment variable is not set';
    console.error('Error:', error);
    throw new Error(error);
  }

  try {
    // Get the payer-specific requirements for this CPT code
    const payerRule = getPayerRules(payer, cpt);
    const requirements = payerRule.requirements;

    // Create system prompt that instructs the model on its role and the validation task
    // We use JSON mode to ensure structured output that matches our ValidationResult type
    const systemPrompt = `You are a clinical documentation auditor. Your job is to check if the clinical note meets these specific requirements: ${JSON.stringify(requirements)}. Be strict but fair - the note must explicitly address each requirement. Output ONLY valid JSON matching this schema: { "is_compliant": boolean, "missing_requirements": string[], "confidence": number, "reasoning": string }`;

    // Create user prompt with the clinical note to review
    const userPrompt = `Review this clinical note: ${clinicalNote}`;

    console.log('System prompt:', systemPrompt);

    // Call OpenAI API with structured JSON output
    // We use JSON mode (response_format: { type: "json_object" }) to ensure the response
    // is always valid JSON that can be parsed reliably, which is critical for our application.
    // We use a low temperature (0.1) to ensure consistent, deterministic responses rather
    // than creative variations, which is important for clinical validation accuracy.
    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        { role: 'system', content: systemPrompt },
        { role: 'user', content: userPrompt },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.1,
    });

    const rawResponse = completion.choices[0]?.message?.content;
    console.log('Raw response:', rawResponse);

    if (!rawResponse) {
      throw new Error('No response content received from OpenAI API');
    }

    // Parse the JSON response
    let parsedResponse: ValidationResult;
    try {
      parsedResponse = JSON.parse(rawResponse);
    } catch (parseError) {
      console.error('Error parsing JSON response:', parseError);
      throw new Error(`Invalid JSON response from OpenAI: ${parseError instanceof Error ? parseError.message : 'Unknown error'}`);
    }

    // Validate that the parsed response has the required fields
    if (
      typeof parsedResponse.is_compliant !== 'boolean' ||
      !Array.isArray(parsedResponse.missing_requirements) ||
      typeof parsedResponse.confidence !== 'number' ||
      typeof parsedResponse.reasoning !== 'string'
    ) {
      console.error('Malformed response data:', parsedResponse);
      throw new Error('Response from OpenAI does not match ValidationResult schema');
    }

    // Ensure confidence is between 0 and 1
    if (parsedResponse.confidence < 0 || parsedResponse.confidence > 1) {
      console.warn(`Confidence value ${parsedResponse.confidence} is outside [0, 1] range, clamping to valid range`);
      parsedResponse.confidence = Math.max(0, Math.min(1, parsedResponse.confidence));
    }

    return parsedResponse;
  } catch (error) {
    // Handle network errors and other API errors
    if (error instanceof Error) {
      console.error('Error during validation:', error.message);
      
      // Check if it's a network error or API error
      if (error.message.includes('fetch') || error.message.includes('network')) {
        throw new Error(`Network error while calling OpenAI API: ${error.message}`);
      }
      
      // Re-throw known errors (e.g., from getPayerRules)
      throw error;
    }
    
    // Handle unknown errors
    console.error('Unknown error during validation:', error);
    throw new Error(`Unexpected error during validation: ${error}`);
  }
}

