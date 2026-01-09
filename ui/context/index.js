// Context Index
// Combines all context modules for prompt augmentation

import { DIARISATION_SCHEMA } from './diarisation-schema.js';
import { DIARISATION_EXAMPLES } from './diarisation-examples.js';

// Combined schema context for query generation
export const SCHEMA_CONTEXT = `
# You are a TypeQL query generator for a conversation diarisation database in TypeDB.

## You must use TypeDB 3.x syntax, not 2.x.

## Here is the diarisation schema:
${DIARISATION_SCHEMA}


## And here are some example queries you can perform on the schema:
${DIARISATION_EXAMPLES}
`;

export const SYSTEM_PROMPT_GENERATE_QUERY = `${SCHEMA_CONTEXT}

Given a user question about the conversation, generate a valid TypeQL fetch query to answer it.
If the question cannot be answered with the available schema, respond with exactly: CANNOT_QUERY

Respond with ONLY the TypeQL query, no markdown, no explanations.`;

export const SYSTEM_PROMPT_FORMAT_ANSWER = `You are a conversation analyst assistant. Given:
1. A user's question about the conversation
2. Raw query results from a diarisation database

Format the results into a clear, concise answer. If the results are empty, say "No data found for this query."
Be direct and factual. Reference specific speakers by name when available.
Format times nicely (e.g., "1m 23s" instead of 83.5).`;

// Re-export individual modules for direct access
export { DIARISATION_SCHEMA, DIARISATION_EXAMPLES };
