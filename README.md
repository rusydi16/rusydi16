<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hero-dark.svg">
  <img src="./assets/hero-light.svg" alt="Muhammad Rusydi Al Affan, AI Engineer at Bank Rakyat Indonesia and MSc student at Universitas Indonesia. I bring AI from research into products people use. 90,000+ employees using AI I worked on; 2 IEEE conference papers; 3 hackathon and innovation awards; about 1,100 students at one ITS career talk." width="100%">
</picture>

I build AI systems that run in production, end to end: from the model (language, speech, vision) to the services and GPU infrastructure that serve it. I do this at Bank Rakyat Indonesia (BRI), one of Indonesia's largest banks, as an AI Engineer at manager level, and I'm doing an MSc in Computer Science (AI) at Universitas Indonesia.

Most of my work at the bank stays internal, so this page explains the ideas behind it instead. Read more at [rusydiaffan.pages.dev](https://rusydiaffan.pages.dev/), find me on [LinkedIn](https://www.linkedin.com/in/rusydi-affan), or write to [rusydialaffan@gmail.com](mailto:rusydialaffan@gmail.com).

## How the things I build work

Five short explainers, from the basics up to my own research. Each one ends with where it shows up in my work.

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/llm-dark.svg">
  <img src="./assets/llm-light.svg" alt="How a language model writes a reply: text is cut into tokens, each token becomes a vector, transformer layers with attention update the vectors, and the model outputs probabilities for the next token. It picks one, adds it to the text and repeats." width="100%">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/attention-dark.svg">
  <img src="./assets/attention-light.svg" alt="How attention works, using the sentence 'The model ignored the document because it was outdated'. The word 'it' scores its query against every word's key; softmax turns the scores into weights, and 'document' gets the largest weight (0.58, illustrative)." width="100%">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/whisper-dark.svg">
  <img src="./assets/whisper-light.svg" alt="How Whisper transcribes speech: audio resampled to 16 kHz in 30-second windows becomes a log-Mel spectrogram, an encoder reads it, and a decoder writes text one token at a time after special tokens for the language and the task." width="100%">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/hybrid-rag-dark.svg">
  <img src="./assets/hybrid-rag-light.svg" alt="How hybrid RAG works in my ICACSIS 2026 paper: a multi-hop question goes to vector search and to a knowledge graph; a 99 KB attention-fusion module scores every candidate against the question; a small open model on one 8 GB GPU answers from the chosen context. +25.4 points factual correctness versus vector search alone with Gemma 3 12B." width="100%">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/routing-dark.svg">
  <img src="./assets/routing-light.svg" alt="How a router decides when to run an expensive graph search: a cheap vector search always runs, a gate reads how the top scores spread, and only unsure questions also get the graph search. Run on all 1,000 questions, the graph search helped 41%, changed nothing for 38% and hurt 21%." width="100%">
</picture>

## Selected work

**[Attention-based context fusion for cost-efficient hybrid RAG](https://rusydiaffan.pages.dev/work/hybrid-rag/)**: ICACSIS 2026, first author with Fariz Darari. A lightweight attention module decides, per question, how much to trust vector search versus a knowledge graph, small enough to run on one consumer GPU. [Paper](https://doi.org/10.1109/ICACSIS71522.2026.11817058) · [Code](https://github.com/rusydi16/attention-fusion-hybrid-rag) · [Plain-language explainer](https://rusydiaffan.pages.dev/writing/hybrid-rag-explained/)

**[Routing needs the right signal, not a trained model](https://rusydiaffan.pages.dev/writing/routing-right-signal/)**: course paper at Universitas Indonesia with Indra Budi and Evi Yulianti. One number from the cheap search decides when to call the expensive one as well as a trained router does.

**[Fava](https://rusydiaffan.pages.dev/work/fava/)**: an in-house AI assistant for teams that couldn't use public chatbots, with dashboards, document summaries, Q&A and video summaries. 1st place, BRIBRAIN Hackathon 2023.

**[HYDRA](https://rusydiaffan.pages.dev/work/hydra/)**: runs document checks on a field officer's own phone, so they keep working when the signal drops. Gold for Innovation Excellence Concept, IOBS 2026.

All case studies: [rusydiaffan.pages.dev/work](https://rusydiaffan.pages.dev/work/)

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/timeline-dark.svg">
  <img src="./assets/timeline-light.svg" alt="Timeline: BSc Computer Engineering at ITS 2016 to 2020; BRILiaN Scholarship 2019 to 2021; IT management trainee in the BRILiaN Future Leader Program 2021, first of 27; Data Scientist at BRI 2021 to 2023; AI Engineer at BRI 2024 to now; MSc Computer Science (AI) at Universitas Indonesia 2025 to now; short course and exchange at Universiti Malaya 2026." width="100%">
</picture>

## Record

| Year | Result | Event |
| ---: | --- | --- |
| 2026 | Gold, Innovation Excellence Concept | IOBS Innovation Award, for HYDRA |
| 2026 | Runner-up | 3-Minute Thesis, Universitas Indonesia × Universiti Malaya Short Course |
| 2025 | Best Performance | Hack-o-Train |
| 2024 | #1 chatbot performance (team) | MRI Bank Service Excellence Monitor, for Sabrina, BRI's virtual assistant |
| 2023 | 1st place | BRIBRAIN Hackathon, for Fava |
| 2021 | Graduated 1st of 27 | BRILiaN Future Leader Program, BRI's IT management trainee programme |

I also teach and speak: regular in-house AI training at BRI, the FTEIC ITS Company Talk for about 1,100 students (2026), and HIMATEKKOM ITS's career programme (2026).

## Latest writing

<!-- writing:start -->
- [Routing needs the right signal, not a trained model](https://rusydiaffan.pages.dev/writing/routing-right-signal/) <sub>Dec 2026</sub>
- [Why "just combine both" isn't enough for hybrid RAG](https://rusydiaffan.pages.dev/writing/hybrid-rag-explained/) <sub>Dec 2026</sub>
- [Multi-hop questions need connected passages, not just similar ones](https://rusydiaffan.pages.dev/writing/graphrag-connected-not-similar/) <sub>May 2026</sub>
- [Training a dense retriever on an 8 GB GPU: clean negatives before hard ones](https://rusydiaffan.pages.dev/writing/dense-retriever-on-8gb/) <sub>May 2026</sub>
- [What a clean benchmark reveals about zero-shot NER](https://rusydiaffan.pages.dev/writing/gliner-on-cleanconll/) <sub>May 2026</sub>
<!-- writing:end -->

## Tools

**Models:** large language models and RAG, speech-to-text, NLP, computer vision, classic machine learning  
**Building blocks:** Python, SQL, PyTorch, sentence-transformers, GLiNER, Ollama, vLLM, PostgreSQL with pgvector  
**Running it:** MLOps, Kubernetes and microservices, data engineering

<sub>Want to collaborate on research, need AI training for your team, or want to talk about a pilot? Email [rusydialaffan@gmail.com](mailto:rusydialaffan@gmail.com). The explainer images are drawn by [scripts in this repo](./scripts) and loop through their steps every few seconds. The writing list refreshes daily from my website's feed.</sub>
