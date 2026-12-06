# Forge Knowledge Library — índice global

Biblioteca técnica **privada** consultada pelo Forge. Os PDFs (`books/`) e o texto convertido
(`knowledge/private/`) não são versionados. Este índice guarda só ponteiros.

Use a skill `forge-knowledge`: objetivo → módulo → este índice → índice do livro → capítulo/seção.

## Livros

| Livro | Área | Capítulos | Páginas | Estado |
|---|---|---|---|---|
| C Programming: A Modern Approach | cs | — | — | **ausente** (PDF não fornecido) |
| Grokking Algorithms | cs | — | — | **ausente** (PDF não fornecido) |
| Structure and Interpretation of Computer Programs: JavaScript Edition | cs | 12 | 640 | convertido |
| Computer Systems: A Programmer's Perspective | cs | 15 | 1105 | convertido |
| Operating Systems: Three Easy Pieces | cs | 59 | 675 | convertido |
| Computer Networking: A Top-Down Approach | cs | 10 | 889 | convertido |
| Eloquent JavaScript | programming | 23 | 676 | convertido |
| Effective TypeScript | programming | 13 | 403 | convertido |
| Node.js Design Patterns | software | 16 | 661 | convertido |
| Fluent Python | python-ai | 31 | 1011 | convertido |
| Refactoring: Improving the Design of Existing Code | software | 12 | 455 | convertido |
| Fundamentals of Software Architecture | production | 29 | 422 | convertido |
| Designing Data-Intensive Applications | production | 15 | 491 | convertido |
| AI Engineering | python-ai | 12 | 991 | convertido |
| Hands-On Large Language Models | python-ai | 17 | 428 | convertido |

## Tópicos

| Tópico | Onde consultar |
|---|---|
| Alocação dinâmica (malloc/free, heap) (`memory-allocation-c`) | csapp cap. 10; ostep cap. 14, 14, 14 |
| Ponteiros e endereços (`pointers-c`) | csapp cap. 4, 4, 10; ostep cap. 27, 40, 42; eloquent-javascript cap. 16 |
| Pilha e chamadas de função (`stack-and-call-frames`) | sicp-javascript cap. 10; csapp cap. 4; ostep cap. 16; eloquent-javascript cap. 4 |
| Memória virtual (`virtual-memory`) | csapp cap. 10, 10; ostep cap. 13, 13, 16; nodejs-design-patterns cap. 12 |
| Hierarquia de memória e caches (`memory-hierarchy-cache`) | csapp cap. 2, 7, 7; ostep cap. 41, 41 |
| Representação de dados e inteiros (`data-representation`) | csapp cap. 3, 3, 3 |
| Complexidade e análise de algoritmos (`complexity-analysis`) | sicp-javascript cap. 6 |
| Recursão (`recursion`) | sicp-javascript cap. 6, 6, 10; eloquent-javascript cap. 4; effective-typescript cap. 8; nodejs-design-patterns cap. 7 |
| Closures e escopo (`closures-and-scope`) | sicp-javascript cap. 6, 7, 8; eloquent-javascript cap. 4, 4, 4; effective-typescript cap. 7; nodejs-design-patterns cap. 4 |
| Event loop e programação assíncrona (`event-loop-async`) | ostep cap. 33, 33, 33; eloquent-javascript cap. 12, 12, 12; effective-typescript cap. 5, 5, 10; nodejs-design-patterns cap. 5, 5, 5 |
| Generics e sistema de tipos (`generics-types`) | sicp-javascript cap. 7, 7; ostep cap. 36, 48, 48; computer-networking cap. 1, 1, 2; eloquent-javascript cap. 19 |
| Streams e I/O (`streams-io`) | sicp-javascript cap. 8, 8, 8; ostep cap. 33, 39, 39; eloquent-javascript cap. 21; nodejs-design-patterns cap. 8, 8, 8 |
| Módulos e pacotes (`modules-packaging`) | eloquent-javascript cap. 11, 11, 11; effective-typescript cap. 10, 12, 12; nodejs-design-patterns cap. 4, 4, 4; fluent-python cap. 6, 10, 30 |
| Erros e depuração (`error-handling`) | csapp cap. 9, 9, 9; eloquent-javascript cap. 9, 9, 9; nodejs-design-patterns cap. 5, 7, 8; fluent-python cap. 25, 25 |
| Processos e sistema operacional (`processes-os`) | csapp cap. 9, 9; ostep cap. 4, 4, 5; nodejs-design-patterns cap. 8; fluent-python cap. 18 |
| Escalonamento de CPU (`scheduling`) | ostep cap. 7, 7, 8 |
| Concorrência: threads, locks, semáforos (`concurrency-threads-locks`) | sicp-javascript cap. 8, 8, 8; csapp cap. 13, 13, 13; ostep cap. 25, 26, 26; nodejs-design-patterns cap. 6, 6, 6 |
| Sistemas de arquivos e persistência (`file-systems`) | ostep cap. 37, 38, 38 |
| TCP e camada de transporte (`networking-tcp`) | computer-networking cap. 3, 3, 3; fluent-python cap. 26 |
| HTTP e a Web (`networking-http`) | computer-networking cap. 2, 2, 2; eloquent-javascript cap. 19, 19, 19; nodejs-design-patterns cap. 14, 14, 14; hands-on-llms cap. 4 |
| DNS e programação com sockets (`networking-dns-sockets`) | csapp cap. 12; computer-networking cap. 2, 2, 2; nodejs-design-patterns cap. 11, 15, 15 |
| Segurança em redes e na web (`network-security`) | computer-networking cap. 8, 8, 8; eloquent-javascript cap. 19 |
| Refatoração (`refactoring`) | refactoring cap. 1, 1, 2 |
| Testes automatizados (`testing`) | sicp-javascript cap. 6; eloquent-javascript cap. 9, 10; fluent-python cap. 11; refactoring cap. 2, 4, 4 |
| Padrões de projeto (`design-patterns`) | effective-typescript cap. 11; nodejs-design-patterns cap. 5, 9, 9; fluent-python cap. 12, 12, 12; refactoring cap. 11 |
| Arquitetura de software (`software-architecture`) | fundamentals-of-software-architecture cap. 6, 8, 8 |
| Microsserviços, sagas e integração (`microservices-integration`) | sicp-javascript cap. 8; ostep cap. 8, 10, 10; nodejs-design-patterns cap. 7, 13, 14; fluent-python cap. 4, 24 |
| Armazenamento, índices e modelos de dados (`storage-indexes`) | ddia cap. 4, 4, 5 |
| Transações e isolamento (`transactions`) | fundamentals-of-software-architecture cap. 13, 20, 20; ddia cap. 5, 10, 10 |
| Replicação e particionamento (`replication-partitioning`) | computer-networking cap. 5; fundamentals-of-software-architecture cap. 10, 10, 16; ddia cap. 8, 8, 8 |
| Consistência e consenso distribuídos (`distributed-consistency`) | fundamentals-of-software-architecture cap. 24; ddia cap. 11, 11, 11 |
| Processamento em lote e em fluxo (`batch-stream-processing`) | ddia cap. 4, 14, 14 |
| Modelo de dados do Python (`python-data-model`) | fluent-python cap. 3, 3, 3 |
| Funções, decoradores e closures em Python (`python-functions-decorators`) | fluent-python cap. 9, 10, 12 |
| Concorrência e asyncio em Python (`python-concurrency`) | fluent-python cap. 24, 25, 25 |
| Tokenização (`tokenization`) | hands-on-llms cap. 3, 4, 4 |
| Embeddings (`embeddings`) | ai-engineering cap. 4; hands-on-llms cap. 4, 4, 4 |
| Transformers e funcionamento interno de LLMs (`transformers-llm-internals`) | ai-engineering cap. 2, 2, 2; hands-on-llms cap. 3, 5, 5 |
| RAG e busca semântica (`rag`) | ai-engineering cap. 7, 7, 7; hands-on-llms cap. 11, 11, 11 |
| Agentes e uso de ferramentas (`agents-tools`) | ai-engineering cap. 7, 7, 7; hands-on-llms cap. 10, 10, 10 |
| Avaliação de sistemas de IA (evals) (`ai-evals`) | ai-engineering cap. 4, 4, 4; hands-on-llms cap. 11, 16, 16 |
| Engenharia de prompts e segurança de prompts (`prompt-engineering`) | ai-engineering cap. 6, 6, 6; hands-on-llms cap. 9, 9, 9 |
| Fine-tuning e dados (`fine-tuning-training`) | ai-engineering cap. 8, 8, 8; hands-on-llms cap. 13, 15, 16 |
| Arquitetura de aplicações de IA (`ai-application-architecture`) | ai-engineering cap. 2, 2, 11 |

Mapa com o currículo: `knowledge/curriculum-map.json`. Busca: `kb.py search`.
