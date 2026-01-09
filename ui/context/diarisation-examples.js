// Example TypeQL queries for diarisation data

export const DIARISATION_EXAMPLES = `
## Example Queries

### List all speakers
\`\`\`typeql
match $s isa speaker;
fetch { "speaker": $s.id };
\`\`\`

### List all utterances with speakers
\`\`\`typeql
match
$s isa speaker;
$u isa utterance;
(speaker_role: $s, utterance_role: $u) isa spoke;
fetch {
  "speaker": $s.id,
  "start": $u.start_time,
  "end": $u.end_time,
  "text": $u.text
};
\`\`\`

### Get all topics discussed
\`\`\`typeql
match $t isa topic;
fetch { "topic": $t.name };
\`\`\`

### Find what a specific speaker said
\`\`\`typeql
match
$s isa speaker, has id "SPEAKER_00";
$u isa utterance;
(speaker_role: $s, utterance_role: $u) isa spoke;
fetch {
  "text": $u.text,
  "start": $u.start_time
};
\`\`\`

### Get conversation timeline (all utterances ordered)
\`\`\`typeql
match
$s isa speaker;
$u isa utterance;
(speaker_role: $s, utterance_role: $u) isa spoke;
fetch {
  "speaker": $s.id,
  "start": $u.start_time,
  "end": $u.end_time,
  "text": $u.text
};
\`\`\`

### Find utterances containing specific words
\`\`\`typeql
match
$s isa speaker;
$u isa utterance, has text $text;
(speaker_role: $s, utterance_role: $u) isa spoke;
$text contains "hello";
fetch {
  "speaker": $s.id,
  "text": $text
};
\`\`\`
`;
