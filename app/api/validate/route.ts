import { NextResponse } from 'next/server';
import { validateClinicalNote } from '@/lib/llm-validator';

export async function POST(request: Request) {
  try {
    console.log('Validation request received');

    // Parse JSON body
    const { payer, cptCode, clinicalNote } = await request.json();

    // Log inputs (truncate clinical note for brevity)
    const truncatedNote = clinicalNote ? clinicalNote.substring(0, 50) + (clinicalNote.length > 50 ? '...' : '') : '';
    console.log('Inputs:', {
      payer,
      cptCode,
      clinicalNote: truncatedNote,
    });

    // Validate inputs
    if (!payer || !cptCode || !clinicalNote) {
      return NextResponse.json(
        { error: 'Missing required fields. Please provide payer, cptCode, and clinicalNote.' },
        { status: 400 }
      );
    }

    if (typeof clinicalNote !== 'string' || clinicalNote.length < 20) {
      return NextResponse.json(
        { error: 'Clinical note must be at least 20 characters long.' },
        { status: 400 }
      );
    }

    // Call validation function
    const result = await validateClinicalNote(payer, cptCode, clinicalNote);

    console.log('Validation completed successfully');

    // Return the result
    return NextResponse.json(result);
  } catch (error) {
    // Handle errors
    console.error('Error in validation endpoint:', error);

    const errorMessage = error instanceof Error 
      ? error.message 
      : 'An unexpected error occurred during validation.';

    return NextResponse.json(
      { error: errorMessage },
      { status: 500 }
    );
  }
}

