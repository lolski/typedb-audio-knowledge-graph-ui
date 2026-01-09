# Conversation Q&A with TypeDB MCP

## What is it about
A RAG (Retrieval Augmented Generation) application that lets you ask questions about conversations stored in TypeDB.

- Uses TypeDB MCP Server to query diarisation data
- Claude API for natural language to TypeQL conversion
- TypeDB 3.x syntax

## Components
- **User Input**: Natural language questions about the conversation
- **LLM (Claude)**: Converts questions to TypeQL queries
- **Knowledge Base**: Diarisation data in TypeDB (speakers, utterances, topics)
- **TypeDB MCP Server**: Executes TypeQL queries

## Setup

```bash
# 1. Start TypeDB and load schema
cd ../extractor
typedb console --address localhost:1729 --username admin --password password --tls-disabled --script=setup_script.tql

# 2. Run the extractor to populate data
.venv/bin/python3 main.py

# 3. Start MCP server
podman run -p 8001:8001 typedb/typedb-mcp:1.0.0 --typedb-address http://host.docker.internal:8000

# 4. Start this app
.venv/bin/python3 server.py

# 5. Open in browser
# Go to http://localhost:3000/
# Paste your Claude API key in Configuration
```

## Example Questions
- show the speakers
- show the conversation
- show the conversation in a moment by moment style, don't summarise it