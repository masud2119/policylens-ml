# PolicyLens: grounded IT policy Q&A

A portable, AI-assisted ML and LLM portfolio project. PolicyLens uses a fictional IT knowledge base. It retrieves and ranks evidence before generating anything, and shows the source policy IDs and excerpts for inspection.

## Run it
- Static hosting works without a backend or API key.
- Local: run `python3 -m http.server 8000` here and open `http://localhost:8000`.
- Tests: `node --test policy.test.mjs` (Node.js 20+).

Use **Find evidence** on any modern browser. Use **Generate with on-device LLM** on supported desktop Chrome with [Prompt API](https://developer.chrome.com/docs/ai/prompt-api) availability. The first model download can take time. Unsupported browsers retain the source-excerpt mode. The shipped app does not upload questions.

## Pipeline
1. Tokenize a question and ten policies, then compute TF-IDF features.
2. Fit a regularized logistic ranker in the browser from 20 labeled questions. Score each policy using cosine similarity, term coverage, and title/tag coverage.
3. Abstain at an evidence threshold. Otherwise show up to three ranked documents and a clearly labeled extractive result.
4. On eligible devices, call the local model with only the selected evidence and constrain output to JSON. Drop any response with a made-up source ID or a quote that is not an exact substring of its cited policy.

Citation validation is not an entailment check. A real quote does not guarantee that every generated claim is correct. No policy shown is real or official.

## Evaluation
The checked-in benchmark has 10 answerable and 4 unsupported questions, separate from the 20 training questions. On this small synthetic set, TF-IDF achieved 10/10 top-1 and the learned ranker achieved 9/10, missing the VPN paraphrase by abstaining. Both abstained on all four unrelated questions. The dashboard shows each prediction, recall@3 and MRR@3. These results do not estimate production accuracy or evaluate generation. The integration test for the model API uses a mock and is not evidence of real on-device inference.
