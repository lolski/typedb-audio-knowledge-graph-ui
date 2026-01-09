// TypeDB Diarisation Schema Context
// Provides LLM with knowledge of available entity and relationship types

export const DIARISATION_SCHEMA = `
## Diarisation Schema for TypeDB

### Attributes
- id: String - unique identifier for speakers
- start_time: Double - start time in seconds
- end_time: Double - end time in seconds  
- text: String - transcribed speech content
- name: String - name for topics

### Entity Types
- speaker: People in the conversation, owns id (@key)
- utterance: A spoken segment with start_time, end_time, and text
- topic: Topics discussed in the conversation, owns name (@key)

### Relationship Types
- spoke: Links a speaker to their utterances
  - speaker_role: the speaker who spoke
  - utterance_role: the utterance that was spoken
- discusses: Links an utterance to topics it discusses
  - utterance_role: the utterance
  - topic_role: the topic being discussed
`;
