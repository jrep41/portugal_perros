/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  AIEntity,
  LabCostProfile,
  LabId,
  LabMeta,
  PlaybookGuide,
  SetupChecklistItem,
} from './types';

export const LABS: Record<LabId, LabMeta> = {
  anthropic: {
    id: 'anthropic',
    name: 'Anthropic',
    shortName: 'Anthropic',
    tagline: 'Seguridad interpretable, ingeniería agéntica y el estándar abierto MCP.',
    color: '#B45309', // Editorial terracotta / amber
    accentBg: 'bg-amber-900/5',
    accentText: 'text-amber-900',
    accentBorder: 'border-amber-800/30',
    hubCoords: { x: 24, y: 24 },
    docsUrl: 'https://docs.anthropic.com',
  },
  openai: {
    id: 'openai',
    name: 'OpenAI',
    shortName: 'OpenAI',
    tagline: 'Familia GPT-6, Responses API, Codex CLI abierto y pesos GPT-OSS.',
    color: '#047857', // Deep editorial emerald
    accentBg: 'bg-emerald-900/5',
    accentText: 'text-emerald-900',
    accentBorder: 'border-emerald-800/30',
    hubCoords: { x: 76, y: 24 },
    docsUrl: 'https://platform.openai.com/docs',
  },
  deepmind: {
    id: 'deepmind',
    name: 'Google DeepMind',
    shortName: 'DeepMind',
    tagline: 'Gemini 4 multimodal, plataforma Antigravity, Jules, Gemma 3 y ciencia abierta.',
    color: '#1D4ED8', // Editorial cobalt
    accentBg: 'bg-blue-900/5',
    accentText: 'text-blue-900',
    accentBorder: 'border-blue-800/30',
    hubCoords: { x: 24, y: 76 },
    docsUrl: 'https://deepmind.google',
  },
  deepseek: {
    id: 'deepseek',
    name: 'DeepSeek',
    shortName: 'DeepSeek',
    tagline: 'Eficiencia MoE extrema, DeepSeek-V4/R1 bajo licencia MIT e infraestructura abierta.',
    color: '#334155', // Editorial slate
    accentBg: 'bg-slate-900/5',
    accentText: 'text-slate-900',
    accentBorder: 'border-slate-700/30',
    hubCoords: { x: 76, y: 76 },
    docsUrl: 'https://api-docs.deepseek.com',
  },
};

export const LAB_COST_PROFILES: LabCostProfile[] = [
  {
    lab: 'anthropic',
    flagshipModel: 'Claude Opus 5.5',
    efficientModel: 'Claude Haiku 5.5',
    flagshipInputUsd: 4.0,
    flagshipOutputUsd: 20.0,
    efficientInputUsd: 0.1,
    efficientOutputUsd: 0.5,
    cacheDiscount: 'Hasta 95% (lectura caché $0.20/1M)',
    contextMax: '1M tokens',
    bestFor: 'Ingeniería de software autónoma de larga duración, refactorizaciones complejas y agentes MCP.',
  },
  {
    lab: 'openai',
    flagshipModel: 'GPT-6.3 Astra',
    efficientModel: 'GPT-6.2 Sol',
    flagshipInputUsd: 8.0,
    flagshipOutputUsd: 40.0,
    efficientInputUsd: 2.0,
    efficientOutputUsd: 10.0,
    cacheDiscount: 'Hasta 95% (caché $0.10–$0.40/1M)',
    contextMax: '1.05M tokens',
    bestFor: 'Razonamiento arquitectónico profundo, uso nativo de ordenador (Computer Use) y Responses API.',
  },
  {
    lab: 'deepmind',
    flagshipModel: 'Gemini 4 Carbon / Neon',
    efficientModel: 'Gemini 4 Hydrogen',
    flagshipInputUsd: 3.0,
    flagshipOutputUsd: 15.0,
    efficientInputUsd: 1.5,
    efficientOutputUsd: 7.5,
    cacheDiscount: 'Hasta 95% (caché $0.15/1M en Neon)',
    contextMax: '1M tokens',
    bestFor: 'Multimodalidad nativa (vídeo, audio, código), agentes paralelos en Antigravity y ciencia.',
  },
  {
    lab: 'deepseek',
    flagshipModel: 'DeepSeek-V4 Pro',
    efficientModel: 'DeepSeek-V4.1 Flash',
    flagshipInputUsd: 0.66,
    flagshipOutputUsd: 1.98,
    efficientInputUsd: 0.15,
    efficientOutputUsd: 0.6,
    cacheDiscount: 'Hasta 98% ($0.003/1M off-peak)',
    contextMax: '1M tokens',
    bestFor: 'Máxima relación coste-calidad, agentes masivos de terminal y despliegue local con pesos MIT.',
  },
];

export const AI_ENTITIES: AIEntity[] = [
  // ================= ANTHROPIC =================
  {
    id: 'claude-opus-5-5',
    name: 'Claude Opus 5.5 y Familia 5.5',
    lab: 'anthropic',
    category: 'model',
    accessType: 'api_cloud',
    licenseOrTier: 'API Comercial • Batch -50%',
    contextWindow: '1M tokens',
    inputCostPer1M: 4.0,
    outputCostPer1M: 20.0,
    autonomyRating: 5,
    coordinates: { x: 18, y: 15 },
    summary:
      'Línea insignia de Anthropic: Opus 5.5 ($4/$20 por 1M) lidera tareas agénticas prolongadas, acompañado por Sonnet 5.5 ($2/$10) para razonamiento equilibrado, Haiku 5.5 ($0.10/$0.50) ultrarrápido y Fable 5.2 para análisis de sistemas profundos.',
    highlights: ['1M contexto', 'Caché extendido 1h', 'Sandbox de código', 'Tool Search MCP'],
    quickStartCommand: 'pip install anthropic && export ANTHROPIC_API_KEY="sk-ant-..."',
    officialUrl: 'https://docs.anthropic.com',
    playbookId: 'claude-code-cli',
    usageSteps: [
      {
        title: 'Crea una clave en Anthropic Console',
        detail: 'Regístrate en console.anthropic.com, añade saldo o activa un plan y genera tu API Key.',
      },
      {
        title: 'Instala el SDK oficial de Python o TypeScript',
        detail: 'Usa el paquete oficial para acceder a Opus 5.5, Sonnet 5.5 y Haiku 5.5 con caché de prompts.',
        command: 'pip install anthropic',
      },
      {
        title: 'Lanza tu primera consulta con caché activado',
        detail: 'Configura la variable de entorno ANTHROPIC_API_KEY y selecciona el modelo adecuado a tu presupuesto.',
        command: 'python -c "import anthropic; c=anthropic.Anthropic(); print(c.messages.create(model=\'claude-sonnet-5-5\', max_tokens=512, messages=[{\'role\':\'user\',\'content\':\'Resume MCP en 3 puntos\'}]).content[0].text)"',
      },
    ],
  },
  {
    id: 'claude-code',
    name: 'Claude Code CLI & Agent Teams',
    lab: 'anthropic',
    category: 'agent',
    accessType: 'public_free',
    licenseOrTier: 'CLI Pública • npm',
    contextWindow: '1M tokens',
    inputCostPer1M: 2.0,
    outputCostPer1M: 10.0,
    autonomyRating: 5,
    coordinates: { x: 35, y: 18 },
    summary:
      'Agente oficial de ingeniería en terminal. Lee repositorios completos, ejecuta comandos shell, corre tests, coordina equipos paralelos (Agent Teams) y se conecta nativamente a servidores MCP como GitHub o Jira.',
    highlights: ['Terminal nativo', 'Agent Teams paralelos', 'Conexión MCP', 'Hooks configurables'],
    quickStartCommand: 'npm install -g @anthropic-ai/claude-code && claude',
    officialUrl: 'https://docs.anthropic.com/en/docs/claude-code',
    playbookId: 'claude-code-cli',
    usageSteps: [
      {
        title: 'Instala globalmente con Node.js (v18+)',
        detail: 'Descarga el paquete oficial de Anthropic para disponer del comando claude en cualquier repositorio.',
        command: 'npm install -g @anthropic-ai/claude-code',
      },
      {
        title: 'Inicia sesión dentro de tu proyecto',
        detail: 'Navega a la raíz de tu código y ejecuta claude; te guiará en la autenticación OAuth o vía API Key.',
        command: 'cd mi-proyecto && claude',
      },
      {
        title: 'Conecta servidores MCP y comprueba estado',
        detail: 'Añade GitHub u otras herramientas externas y verifica con /mcp dentro de la sesión.',
        command: 'claude mcp add --transport http github https://api.githubcopilot.com/mcp/',
      },
    ],
  },
  {
    id: 'claude-agent-sdk',
    name: 'Claude Agent SDK',
    lab: 'anthropic',
    category: 'tool',
    accessType: 'open_source',
    licenseOrTier: 'Open Source (MIT)',
    contextWindow: '1M tokens',
    inputCostPer1M: 2.0,
    outputCostPer1M: 10.0,
    autonomyRating: 5,
    coordinates: { x: 38, y: 34 },
    summary:
      'Framework oficial en Python y TypeScript que expone el mismo motor agéntico de Claude Code para incrustarlo en tus aplicaciones. Incluye gestión de sesiones, permisos, subagentes, hooks y herramientas MCP en proceso.',
    highlights: ['Python y TypeScript', 'Subagentes integrados', 'MCP in-process', 'Control de permisos'],
    quickStartCommand: 'pip install claude-agent-sdk',
    officialUrl: 'https://github.com/anthropics/claude-agent-sdk-python',
    playbookId: 'mcp-agent-sdk',
    usageSteps: [
      {
        title: 'Instala el SDK (requiere Python 3.10+ o Node 20+)',
        detail: 'El paquete Python empaqueta automáticamente el entorno de ejecución del agente.',
        command: 'pip install claude-agent-sdk',
      },
      {
        title: 'Define herramientas locales con decoradores MCP',
        detail: 'Usa ClaudeSDKClient para exponer funciones Python como herramientas seguras sin levantar microservicios.',
      },
      {
        title: 'Ejecuta bucles autónomos con límites y hooks',
        detail: 'Establece presupuestos máximos, directorios permitidos y callbacks de auditoría antes de pasar a producción.',
      },
    ],
  },
  {
    id: 'anthropic-mcp',
    name: 'Model Context Protocol (MCP)',
    lab: 'anthropic',
    category: 'tool',
    accessType: 'open_source',
    licenseOrTier: 'Estándar Abierto (MIT)',
    contextWindow: 'Protocolo Universal',
    inputCostPer1M: null,
    outputCostPer1M: null,
    autonomyRating: 4,
    coordinates: { x: 16, y: 38 },
    summary:
      'El estándar abierto creado por Anthropic y adoptado por toda la industria (OpenAI, DeepMind, DeepSeek) para conectar agentes con bases de datos, APIs y archivos. Soporta transporte HTTP sin estado y Tool Search bajo demanda.',
    highlights: ['Estándar de industria', 'HTTP Stateless', 'SDKs TS/Python/Go', 'MCP Inspector'],
    quickStartCommand: 'npx @modelcontextprotocol/inspector',
    officialUrl: 'https://modelcontextprotocol.io',
    playbookId: 'mcp-agent-sdk',
    usageSteps: [
      {
        title: 'Instala el SDK oficial de MCP',
        detail: 'Elige Python (mcp / FastMCP) o TypeScript (@modelcontextprotocol/sdk) para crear un servidor.',
        command: 'pip install "mcp[cli]"',
      },
      {
        title: 'Depura herramientas en vivo con MCP Inspector',
        detail: 'Lanza la interfaz web local para probar prompts, recursos y llamadas a herramientas antes de conectar un agente.',
        command: 'npx @modelcontextprotocol/inspector',
      },
      {
        title: 'Regístralo en Claude Code, Antigravity o Codex',
        detail: 'Un mismo servidor MCP funciona en todos los clientes compatibles sin reescribir integraciones.',
      },
    ],
  },

  // ================= OPENAI =================
  {
    id: 'gpt-6-3-astra',
    name: 'GPT-6.3 Astra y Familia GPT-6',
    lab: 'openai',
    category: 'model',
    accessType: 'api_cloud',
    licenseOrTier: 'API Comercial • Batch -40%',
    contextWindow: '1.05M tokens',
    inputCostPer1M: 8.0,
    outputCostPer1M: 40.0,
    autonomyRating: 5,
    coordinates: { x: 84, y: 15 },
    summary:
      'Nueva generación de OpenAI: GPT-6.3 Astra para arquitectura y razonamiento extremo, GPT-6.2 Sol ($2/$10) para aplicaciones diarias a escala, GPT-6.1 Terra para visión y Computer Use, y GPT-6 Luna para alto volumen y compactación.',
    highlights: ['1.05M contexto', 'Computer Use nativo', 'Responses API', 'Búsqueda Web/Archivos'],
    quickStartCommand: 'pip install openai && export OPENAI_API_KEY="sk-..."',
    officialUrl: 'https://platform.openai.com/docs',
    playbookId: 'openai-agents-responses',
    usageSteps: [
      {
        title: 'Configura tu clave en OpenAI Platform',
        detail: 'Genera una API Key en platform.openai.com y expórtala en tu terminal.',
        command: 'export OPENAI_API_KEY="sk-..."',
      },
      {
        title: 'Instala el SDK oficial actualizado',
        detail: 'Asegúrate de usar la versión moderna con soporte completo para la Responses API.',
        command: 'pip install --upgrade openai',
      },
      {
        title: 'Llama a la Responses API con herramientas integradas',
        detail: 'Sustituye la antigua Assistants API por client.responses.create() con web_search o file_search nativos.',
        command: 'python -c "from openai import OpenAI; c=OpenAI(); r=c.responses.create(model=\'gpt-6.2-sol\', input=\'Explica el protocolo MCP\'); print(r.output_text)"',
      },
    ],
  },
  {
    id: 'openai-codex-cli',
    name: 'OpenAI Codex CLI & Agents API',
    lab: 'openai',
    category: 'agent',
    accessType: 'open_source',
    licenseOrTier: 'Open Source (Apache 2.0)',
    contextWindow: '1.05M tokens',
    inputCostPer1M: 2.0,
    outputCostPer1M: 10.0,
    autonomyRating: 5,
    coordinates: { x: 64, y: 19 },
    summary:
      'Agente de programación de código abierto para terminal (Apache 2.0) que inspecciona repositorios, ejecuta pruebas en sandbox y edita código. En la nube, la Agents API gestiona sesiones duraderas sobre el mismo arnés Codex.',
    highlights: ['Licencia Apache 2.0', 'Sandbox configurable', 'Incluido en ChatGPT Plus/Pro', 'Agents API Cloud'],
    quickStartCommand: 'npm install -g @openai/codex && codex',
    officialUrl: 'https://github.com/openai/codex',
    playbookId: 'openai-codex-cli',
    usageSteps: [
      {
        title: 'Instala Codex CLI vía npm o Homebrew',
        detail: 'Disponible públicamente en GitHub bajo licencia Apache 2.0.',
        command: 'npm install -g @openai/codex',
      },
      {
        title: 'Autentica con tu cuenta ChatGPT o API Key',
        detail: 'Ejecuta codex en tu repositorio y elige entre cuota de suscripción ChatGPT o pago por uso vía API.',
        command: 'codex',
      },
      {
        title: 'Controla el nivel de autonomía del sandbox',
        detail: 'Alterna entre modo sugerencia (confirmación manual) o ejecución automática en contenedores seguros.',
        command: 'codex --approval-mode suggest "Audita y corrige los tests rotos"',
      },
    ],
  },
  {
    id: 'openai-agents-sdk',
    name: 'OpenAI Agents SDK',
    lab: 'openai',
    category: 'tool',
    accessType: 'open_source',
    licenseOrTier: 'Open Source (MIT)',
    contextWindow: 'Multi-proveedor',
    inputCostPer1M: null,
    outputCostPer1M: null,
    autonomyRating: 5,
    coordinates: { x: 62, y: 36 },
    summary:
      'SDK abierto en Python (openai-agents) y TypeScript (@openai/agents) para construir sistemas multi-agente en producción con traspasos (handoffs), guardrails multicapa, compactación de sesiones, voz y compatibilidad MCP v2.',
    highlights: ['Handoffs multi-agente', 'Guardrails entrada/salida', 'Soporte Redis y Voz', 'Trazabilidad integrada'],
    quickStartCommand: 'pip install openai-agents',
    officialUrl: 'https://openai.github.io/openai-agents-python/',
    playbookId: 'openai-agents-responses',
    usageSteps: [
      {
        title: 'Instala el SDK en Python o Node.js',
        detail: 'Puedes añadir extras opcionales para voz en tiempo real o sesiones persistentes en Redis.',
        command: 'pip install openai-agents',
      },
      {
        title: 'Define agentes especializados y handoffs',
        detail: 'Declara instrucciones claras, herramientas Python tipadas y qué agente recibe el relevo en cada caso.',
      },
      {
        title: 'Activa trazas y guardrails antes de desplegar',
        detail: 'Inspecciona cada paso del razonamiento en el panel de Traces de OpenAI para depurar latencia y costes.',
      },
    ],
  },
  {
    id: 'openai-gpt-oss-whisper',
    name: 'GPT-OSS (20B/120B) & Whisper',
    lab: 'openai',
    category: 'tool',
    accessType: 'open_source',
    licenseOrTier: 'Pesos Abiertos / MIT',
    contextWindow: 'Local / Edge',
    inputCostPer1M: 0,
    outputCostPer1M: 0,
    autonomyRating: 4,
    coordinates: { x: 86, y: 38 },
    summary:
      'Familia de modelos de pesos abiertos de OpenAI (gpt-oss-20b y gpt-oss-120b) diseñados para inferencia local/edge con razonamiento y uso de herramientas, junto con Whisper, el estándar open source de transcripción de audio.',
    highlights: ['Ejecución 100% local', 'Tool-calling nativo', 'Whisper multilingüe', 'Compatible Ollama'],
    quickStartCommand: 'ollama run gpt-oss',
    officialUrl: 'https://github.com/openai/whisper',
    playbookId: 'openai-gpt-oss-whisper',
    usageSteps: [
      {
        title: 'Ejecuta GPT-OSS localmente con Ollama',
        detail: 'Instala Ollama y descarga el modelo open-weight para usarlo sin enviar datos a la nube.',
        command: 'ollama run gpt-oss',
      },
      {
        title: 'Instala Whisper para transcripción local gratuita',
        detail: 'Requiere Python y ffmpeg instalado en el sistema.',
        command: 'pip install -U openai-whisper',
      },
      {
        title: 'Transcribe audio en español desde terminal',
        detail: 'Genera subtítulos SRT o texto plano directamente con tu GPU o CPU.',
        command: 'whisper entrevista.mp3 --model turbo --language Spanish',
      },
    ],
  },

  // ================= GOOGLE DEEPMIND =================
  {
    id: 'gemini-4-family',
    name: 'Gemini 4 (Carbon, Neon y Hydrogen)',
    lab: 'deepmind',
    category: 'model',
    accessType: 'api_cloud',
    licenseOrTier: 'API + Tier Gratuito AI Studio',
    contextWindow: '1M tokens',
    inputCostPer1M: 3.0,
    outputCostPer1M: 15.0,
    autonomyRating: 5,
    coordinates: { x: 16, y: 66 },
    summary:
      'Arquitectura multimodal nativa de Google DeepMind: Carbon y Argon ($4/$20) para razonamiento avanzado, Neon ($3/$15) optimizado para ingeniería de software y agentes, y Hydrogen ($1.50/$7.50) con acceso gratuito en AI Studio. Se complementa con Veo 3, Lyria 4 y Nano Banana.',
    highlights: ['Multimodalidad nativa', '1M contexto unificado', 'Veo 3 & Nano Banana', 'Google AI Studio'],
    quickStartCommand: 'pip install google-genai && export GEMINI_API_KEY="..."',
    officialUrl: 'https://ai.google.dev',
    playbookId: 'deepmind-antigravity-jules',
    usageSteps: [
      {
        title: 'Obtén una clave gratuita en Google AI Studio',
        detail: 'Accede a aistudio.google.com y crea una API key para empezar con el nivel gratuito.',
      },
      {
        title: 'Instala el SDK unificado google-genai',
        detail: 'Sustituye las antiguas librerías legacy y sirve tanto para AI Studio como para Vertex AI.',
        command: 'pip install google-genai',
      },
      {
        title: 'Envía texto, imágenes, audio o vídeo en una sola petición',
        detail: 'Aprovecha la ventana de 1M de tokens para analizar repositorios o vídeos largos sin trocearlos.',
        command: 'python -c "from google import genai; c=genai.Client(); print(c.models.generate_content(model=\'gemini-4-neon\', contents=\'Resume A2A y MCP\').text)"',
      },
    ],
  },
  {
    id: 'google-antigravity',
    name: 'Google Antigravity & Jules',
    lab: 'deepmind',
    category: 'agent',
    accessType: 'public_free',
    licenseOrTier: 'Plataforma Pública • CLI & SDK',
    contextWindow: '1M tokens',
    inputCostPer1M: 0,
    outputCostPer1M: 0,
    autonomyRating: 5,
    coordinates: { x: 35, y: 64 },
    summary:
      'Ecosistema agent-first de Google: Antigravity unifica aplicación de escritorio, CLI en Go (agy) y SDK Python para planificación y ejecución multi-agente; Jules actúa como agente asíncrono en VMs aisladas que clona repos, corre tests y abre Pull Requests.',
    highlights: ['Multi-agente paralelo', 'Antigravity CLI (Go)', 'Jules PRs asíncronos', 'Skills & MCP nativos'],
    quickStartCommand: 'pip install google-antigravity',
    officialUrl: 'https://antigravity.google',
    playbookId: 'deepmind-antigravity-jules',
    usageSteps: [
      {
        title: 'Instala Antigravity CLI o el SDK de Python',
        detail: 'Disponible mediante instalador oficial para Windows, macOS y Linux, o vía pip para scripting.',
        command: 'curl -fsSL https://antigravity.google/cli/install.sh | bash',
      },
      {
        title: 'Conecta tu cuenta de Google o API Key',
        detail: 'Comparte la configuración en ~/.gemini/ entre el CLI, la app de escritorio y el SDK.',
      },
      {
        title: 'Delega tareas en segundo plano con Jules',
        detail: 'Accede a jules.google, vincula tu repositorio de GitHub y asigna issues para recibir PRs verificados.',
      },
    ],
  },
  {
    id: 'google-adk-a2a',
    name: 'ADK, Protocolo A2A y Gemini CLI',
    lab: 'deepmind',
    category: 'tool',
    accessType: 'open_source',
    licenseOrTier: 'Open Source (Apache 2.0)',
    contextWindow: 'Multi-agente abierto',
    inputCostPer1M: null,
    outputCostPer1M: null,
    autonomyRating: 5,
    coordinates: { x: 38, y: 84 },
    summary:
      'Conjunto abierto de Google para ingeniería de agentes: Agent Development Kit (ADK) para orquestar flujos deterministas/LLM, el protocolo abierto Agent-to-Agent (A2A) para comunicación entre agentes heterogéneos y Gemini CLI (Apache 2.0).',
    highlights: ['Protocolo A2A abierto', 'google-adk Python/TS', 'Gemini CLI Apache 2.0', 'Compatible Ollama/LiteLLM'],
    quickStartCommand: 'pip install google-adk && adk web',
    officialUrl: 'https://google.github.io/adk-docs/',
    playbookId: 'deepmind-adk-a2a',
    usageSteps: [
      {
        title: 'Instala el Agent Development Kit (ADK)',
        detail: 'Crea un entorno virtual e instala google-adk para construir agentes modulares.',
        command: 'pip install google-adk',
      },
      {
        title: 'Lanza la interfaz visual de depuración local',
        detail: 'ADK incluye un servidor web interactivo para inspeccionar eventos, llamadas a herramientas y memoria.',
        command: 'adk web',
      },
      {
        title: 'Expón tu agente mediante el protocolo A2A',
        detail: 'Publica un Agent Card JSON estándar para que otros agentes externos descubran e invoquen sus capacidades.',
      },
    ],
  },
  {
    id: 'deepmind-gemma-alphafold',
    name: 'Gemma 3, MedGemma y AlphaFold 3',
    lab: 'deepmind',
    category: 'tool',
    accessType: 'open_source',
    licenseOrTier: 'Pesos Abiertos / Investigación',
    contextWindow: '128K (Gemma 3)',
    inputCostPer1M: 0,
    outputCostPer1M: 0,
    autonomyRating: 4,
    coordinates: { x: 18, y: 86 },
    summary:
      'Aportes abiertos clave de DeepMind: Gemma 3 y Gemma 3n llevan modelos multimodales ligeros a portátiles y móviles (con derivados clínicos como MedGemma), mientras AlphaFold 3 abre su código e inferencia para modelado molecular de proteínas, ADN y ligandos.',
    highlights: ['Gemma 3 en Ollama', 'Gemma 3n Edge', 'MedGemma Salud', 'AlphaFold 3 Docker'],
    quickStartCommand: 'ollama run gemma3',
    officialUrl: 'https://github.com/google-deepmind/alphafold3',
    playbookId: 'deepmind-gemma-alphafold',
    usageSteps: [
      {
        title: 'Ejecuta Gemma 3 localmente en 1 comando',
        detail: 'Disponible en tamaños compactos y multimodales (visión + texto) sin coste de API.',
        command: 'ollama run gemma3:12b',
      },
      {
        title: 'Clona el repositorio oficial de AlphaFold 3',
        detail: 'Para investigación académica, descarga el código oficial y solicita acceso a los pesos del modelo.',
        command: 'git clone https://github.com/google-deepmind/alphafold3.git',
      },
      {
        title: 'Usa AlphaFold Server gratuito en navegador',
        detail: 'Si no tienes GPU dedicada, ejecuta predicciones moleculares sin coste en alphafoldserver.com.',
      },
    ],
  },

  // ================= DEEPSEEK =================
  {
    id: 'deepseek-v4',
    name: 'DeepSeek-V4 Pro y V4.1 Flash',
    lab: 'deepseek',
    category: 'model',
    accessType: 'api_cloud',
    licenseOrTier: 'API Low-Cost • Off-Peak -50%',
    contextWindow: '1M tokens',
    inputCostPer1M: 0.15,
    outputCostPer1M: 0.6,
    autonomyRating: 5,
    coordinates: { x: 84, y: 65 },
    summary:
      'Generación MoE de frontera con ventana nativa de 1M de tokens y modo de razonamiento conmutable por parámetro. V4.1 Flash destaca en llamadas paralelas a herramientas y Computer Use desde $0.15/$0.60 por millón en horario valle.',
    highlights: ['1M contexto nativo', 'API OpenAI & Anthropic', 'Descuento Off-Peak 50%', 'Tool-calling paralelo'],
    quickStartCommand: 'export DEEPSEEK_API_KEY="sk-..." && curl https://api.deepseek.com/models -H "Authorization: Bearer $DEEPSEEK_API_KEY"',
    officialUrl: 'https://api-docs.deepseek.com',
    playbookId: 'deepseek-r1-v4-local',
    usageSteps: [
      {
        title: 'Genera tu clave en DeepSeek Platform',
        detail: 'Entra en platform.deepseek.com, recarga crédito mínimo y copia tu API Key.',
      },
      {
        title: 'Reutiliza tu SDK de OpenAI o Anthropic',
        detail: 'Solo cambia la base_url a https://api.deepseek.com y elige deepseek-flash o deepseek-v4-pro.',
        command: 'curl https://api.deepseek.com/chat/completions -H "Authorization: Bearer $DEEPSEEK_API_KEY" -H "Content-Type: application/json" -d \'{"model":"deepseek-flash","messages":[{"role":"user","content":"Hola"}]}\'',
      },
      {
        title: 'Aprovecha el caché automático y el horario valle',
        detail: 'El caché de contexto reduce lecturas repetidas hasta $0.003/1M en Flash durante ventanas UTC off-peak.',
      },
    ],
  },
  {
    id: 'deepseek-r1',
    name: 'DeepSeek-R1 y Destilados (MIT)',
    lab: 'deepseek',
    category: 'model',
    accessType: 'open_source',
    licenseOrTier: 'Open Weights (MIT)',
    contextWindow: '128K tokens',
    inputCostPer1M: 0,
    outputCostPer1M: 0,
    autonomyRating: 5,
    coordinates: { x: 65, y: 66 },
    summary:
      'Hito del razonamiento abierto mediante aprendizaje por refuerzo (RL) con cadena de pensamiento transparente. Su licencia MIT permite uso comercial libre, e incluye versiones destiladas (1.5B a 70B) ideales para hardware doméstico.',
    highlights: ['Licencia MIT comercial', 'Chain-of-Thought visible', 'Destilados 1.5B–70B', '100% offline en Ollama'],
    quickStartCommand: 'ollama run deepseek-r1:8b',
    officialUrl: 'https://github.com/deepseek-ai/DeepSeek-R1',
    playbookId: 'deepseek-r1-v4-local',
    usageSteps: [
      {
        title: 'Instala Ollama o llama.cpp en tu equipo',
        detail: 'Descarga Ollama desde ollama.com para gestionar cuantizaciones GGUF automáticamente.',
      },
      {
        title: 'Descarga la talla acorde a tu VRAM/RAM',
        detail: 'Usa 8b para portátiles (8 GB RAM), 14b/32b para GPUs de 16–24 GB o 70b para estaciones de trabajo.',
        command: 'ollama run deepseek-r1:14b',
      },
      {
        title: 'Inspecciona el bloque <think> para auditar la lógica',
        detail: 'El modelo expone sus pasos internos antes de la respuesta final, facilitando la verificación matemática y de código.',
      },
    ],
  },
  {
    id: 'deepseek-infra-stack',
    name: 'Stack Open Source Week (FlashMLA, DeepEP, 3FS)',
    lab: 'deepseek',
    category: 'tool',
    accessType: 'open_source',
    licenseOrTier: 'Open Source (MIT)',
    contextWindow: 'Infraestructura GPU',
    inputCostPer1M: null,
    outputCostPer1M: null,
    autonomyRating: 4,
    coordinates: { x: 84, y: 86 },
    summary:
      'Suite de infraestructura de producción liberada por DeepSeek en GitHub: FlashMLA (kernels de decodificación MLA en Hopper), DeepEP (comunicación Expert-Parallelism), DeepGEMM (multiplicación FP8), 3FS (sistema de archivos distribuido RDMA) y DualPipe.',
    highlights: ['FlashMLA ~3000 GB/s', 'DeepEP para MoE', 'DeepGEMM FP8', '3FS Distribuido RDMA'],
    quickStartCommand: 'git clone https://github.com/deepseek-ai/FlashMLA.git && cd FlashMLA && python setup.py install',
    officialUrl: 'https://github.com/deepseek-ai',
    playbookId: 'deepseek-opensource-week',
    usageSteps: [
      {
        title: 'Verifica requisitos de hardware CUDA',
        detail: 'FlashMLA, DeepGEMM y DeepEP están optimizados para GPUs NVIDIA Hopper (H100/H800) con CUDA 12.3+ y PyTorch 2.0+.',
      },
      {
        title: 'Clona e instala los kernels necesarios',
        detail: 'Integra FlashMLA o DeepGEMM directamente en servidores de inferencia como SGLang o vLLM.',
        command: 'git clone https://github.com/deepseek-ai/DeepGEMM.git && cd DeepGEMM && python setup.py develop',
      },
      {
        title: 'Despliega 3FS para datasets masivos',
        detail: 'Compila deepseek-ai/3FS con soporte NVMe/InfiniBand para eliminar cuellos de botella de lectura en clústeres.',
      },
    ],
  },
  {
    id: 'deepseek-local-agent',
    name: 'DeepSeek en Arneses Agénticos',
    lab: 'deepseek',
    category: 'agent',
    accessType: 'open_source',
    licenseOrTier: 'Integración Abierta',
    contextWindow: '1M tokens (API)',
    inputCostPer1M: 0.15,
    outputCostPer1M: 0.6,
    autonomyRating: 4,
    coordinates: { x: 63, y: 84 },
    summary:
      'Gracias a su compatibilidad nativa con los formatos de API de Anthropic y OpenAI, DeepSeek-V4.1 Flash y V4 Pro se conectan en segundos como motor económico dentro de Claude Code, OpenCode, Codex o DeepSeek Harness.',
    highlights: ['Drop-in Claude Code', 'Compatible OpenCode', 'Ahorro >90% costes', 'Tool Calling nativo'],
    quickStartCommand: 'ANTHROPIC_BASE_URL=https://api.deepseek.com/anthropic ANTHROPIC_AUTH_TOKEN=$DEEPSEEK_API_KEY claude',
    officialUrl: 'https://api-docs.deepseek.com/guides/anthropic_api',
    playbookId: 'deepseek-r1-v4-local',
    usageSteps: [
      {
        title: 'Exporta el endpoint compatible con Anthropic',
        detail: 'Redirige el tráfico de herramientas compatibles directamente hacia los servidores de DeepSeek.',
        command: 'export ANTHROPIC_BASE_URL="https://api.deepseek.com/anthropic"',
      },
      {
        title: 'Define tu clave y el modelo objetivo',
        detail: 'Asigna tu DEEPSEEK_API_KEY como token y selecciona deepseek-flash o deepseek-v4-pro.',
        command: 'export ANTHROPIC_AUTH_TOKEN="$DEEPSEEK_API_KEY" && export ANTHROPIC_MODEL="deepseek-flash"',
      },
      {
        title: 'Ejecuta tu agente de terminal habitual',
        detail: 'Corre claude u OpenCode disfrutando de bucles agénticos largos con una fracción del coste habitual.',
        command: 'claude',
      },
    ],
  },
];

export const TOOL_PLAYBOOKS: PlaybookGuide[] = [
  {
    id: 'claude-code-cli',
    index: 1,
    lab: 'anthropic',
    toolName: 'Claude Code CLI',
    title: 'Agente de Terminal y Agent Teams',
    focus: 'Instalación, permisos seguros y coordinación multi-archivo',
    license: 'CLI Pública (npm)',
    tag: 'cli',
    description:
      'Claude Code convierte tu terminal en un ingeniero de software autónomo capaz de explorar toda la base de código, editar múltiples archivos, ejecutar tests y coordinar equipos de subagentes (Agent Teams) en paralelo.',
    prerequisites: ['Node.js 18 o superior', 'Cuenta Anthropic (Pro/Max) o API Key'],
    installCommand: 'npm install -g @anthropic-ai/claude-code',
    runCommand: 'cd tu-repositorio && claude',
    steps: [
      {
        text: 'Instala el binario global desde npm para invocar `claude` desde cualquier carpeta.',
        code: 'npm install -g @anthropic-ai/claude-code',
      },
      {
        text: 'Inicia Claude Code dentro de tu repositorio y completa el inicio de sesión interactivo.',
        code: 'claude',
      },
      {
        text: 'Inicializa la memoria del proyecto ejecutando `/init` para generar un archivo `CLAUDE.md` con tus convenciones y comandos de test.',
        code: '/init',
      },
      {
        text: 'Conecta un servidor MCP externo (por ejemplo GitHub) y verifica con `/mcp` que esté activo.',
        code: 'claude mcp add --transport http github https://api.githubcopilot.com/mcp/ --header "Authorization: Bearer $GITHUB_PAT"',
      },
    ],
    linkedEntityId: 'claude-code',
    officialUrl: 'https://docs.anthropic.com/en/docs/claude-code',
  },
  {
    id: 'mcp-agent-sdk',
    index: 2,
    lab: 'anthropic',
    toolName: 'MCP + Claude Agent SDK',
    title: 'Protocolo Universal MCP y Agentes Programáticos',
    focus: 'Crear herramientas reutilizables y bucles autónomos en Python/TS',
    license: 'Open Source (MIT)',
    tag: 'protocol',
    description:
      'Combina el estándar abierto Model Context Protocol (MCP) con el Claude Agent SDK para dotar a cualquier agente de acceso controlado a tus bases de datos, APIs internas y flujos de trabajo sin construir orquestación desde cero.',
    prerequisites: ['Python 3.10+ o Node.js 20+', 'ANTHROPIC_API_KEY'],
    installCommand: 'pip install claude-agent-sdk "mcp[cli]"',
    runCommand: 'npx @modelcontextprotocol/inspector',
    steps: [
      {
        text: 'Instala el Agent SDK junto al paquete oficial del protocolo MCP.',
        code: 'pip install claude-agent-sdk "mcp[cli]"',
      },
      {
        text: 'Crea una herramienta MCP en proceso en Python usando decoradores tipados para evitar mantener microservicios aparte.',
        code: 'from mcp.server.fastmcp import FastMCP\nmcp = FastMCP("demo")\n@mcp.tool()\ndef sumar(a: int, b: int) -> int:\n    return a + b',
      },
      {
        text: 'Prueba e inspecciona las llamadas JSON-RPC de tu servidor localmente con MCP Inspector.',
        code: 'npx @modelcontextprotocol/inspector python server.py',
      },
      {
        text: 'Integra `ClaudeSDKClient` en tu backend para lanzar sesiones con herramientas MCP y límites de turnos.',
      },
    ],
    linkedEntityId: 'anthropic-mcp',
    officialUrl: 'https://modelcontextprotocol.io',
  },
  {
    id: 'openai-codex-cli',
    index: 3,
    lab: 'openai',
    toolName: 'OpenAI Codex CLI',
    title: 'Ingeniería en Terminal con Sandbox Abierto',
    focus: 'Revisión de repositorios, ejecución segura y automatización de tests',
    license: 'Open Source (Apache 2.0)',
    tag: 'cli',
    description:
      'Codex CLI es la herramienta de código abierto de OpenAI (Apache 2.0) que ejecuta razonamiento GPT-6 sobre tu repositorio local con políticas de aislamiento configurables para evitar comandos destructivos.',
    prerequisites: ['Node.js 22+ o Homebrew', 'Suscripción ChatGPT Plus/Pro o OPENAI_API_KEY'],
    installCommand: 'npm install -g @openai/codex',
    runCommand: 'codex',
    steps: [
      {
        text: 'Instala Codex CLI de forma global usando npm o Homebrew.',
        code: 'npm install -g @openai/codex',
      },
      {
        text: 'Abre una sesión en tu repositorio y autentícate con tu cuenta de ChatGPT o API Key.',
        code: 'codex',
      },
      {
        text: 'Configura el modo de aprobación según tu nivel de confianza (`suggest` para aprobar cada paso o `auto-edit` para ediciones rápidas).',
        code: 'codex --approval-mode suggest "Explica la arquitectura y arregla los errores de TypeScript"',
      },
      {
        text: 'Revisa los diffs aplicados con `git diff` antes de confirmar tus cambios en el repositorio.',
        code: 'git diff --stat',
      },
    ],
    linkedEntityId: 'openai-codex-cli',
    officialUrl: 'https://github.com/openai/codex',
  },
  {
    id: 'openai-agents-responses',
    index: 4,
    lab: 'openai',
    toolName: 'OpenAI Agents SDK & Responses API',
    title: 'Orquestación Multi-Agente con Handoffs y Guardrails',
    focus: 'Agentes trazables en Python/TS y herramientas nativas de la Responses API',
    license: 'Open Source (MIT)',
    tag: 'sdk',
    description:
      'El OpenAI Agents SDK ofrece primitivas minimalistas y potentes —Agents, Handoffs, Guardrails y Sessions— sobre la nueva Responses API (que reemplaza la antigua Assistants API) con soporte MCP v2 y voz.',
    prerequisites: ['Python 3.10+ o Node 20+', 'OPENAI_API_KEY configurada'],
    installCommand: 'pip install openai-agents',
    runCommand: 'python agent_demo.py',
    steps: [
      {
        text: 'Instala el SDK oficial (opcionalmente añade `[voice]` o `[redis]` para sesiones persistentes).',
        code: 'pip install openai-agents',
      },
      {
        text: 'Define dos agentes especializados y configura un handoff (traspaso) entre ellos en Python.',
        code: 'from agents import Agent, Runner\nespecialista = Agent(name="Soporte", instructions="Resuelve dudas técnicas.")\ntriaje = Agent(name="Triaje", instructions="Deriva soporte.", handoffs=[especialista])',
      },
      {
        text: 'Ejecuta el bucle síncrono o asíncrono y observa el resultado trazado automáticamente.',
        code: 'res = Runner.run_sync(triaje, "Mi contenedor Docker no arranca")\nprint(res.final_output)',
      },
      {
        text: 'Añade guardrails de entrada/salida para bloquear prompts maliciosos o filtración de datos sensibles.',
      },
    ],
    linkedEntityId: 'openai-agents-sdk',
    officialUrl: 'https://openai.github.io/openai-agents-python/',
  },
  {
    id: 'openai-gpt-oss-whisper',
    index: 5,
    lab: 'openai',
    toolName: 'GPT-OSS & Whisper',
    title: 'Pesos Abiertos y Audio Local Sin Nube',
    focus: 'Inferencia privada con gpt-oss (20B/120B) y transcripción con Whisper',
    license: 'Open Weights / MIT',
    tag: 'local',
    description:
      'Despliega los modelos abiertos de OpenAI en tu propia máquina: ejecuta razonamiento y tool-calling local con GPT-OSS vía Ollama y transcribe audio/vídeo en decenas de idiomas con Whisper de código abierto.',
    prerequisites: ['Ollama instalado', 'Python 3.10+ y ffmpeg (para Whisper)'],
    installCommand: 'ollama pull gpt-oss && pip install -U openai-whisper',
    runCommand: 'ollama run gpt-oss',
    steps: [
      {
        text: 'Descarga y arranca el modelo open-weight GPT-OSS localmente mediante Ollama.',
        code: 'ollama run gpt-oss',
      },
      {
        text: 'Consúmelo desde cualquier cliente compatible con OpenAI apuntando a `http://localhost:11434/v1`.',
        code: 'curl http://localhost:11434/v1/chat/completions -d \'{"model":"gpt-oss","messages":[{"role":"user","content":"Genera un JSON de ejemplo"}]}\'',
      },
      {
        text: 'Instala Whisper para transcribir reuniones o podcasts sin coste ni envío a terceros.',
        code: 'pip install -U openai-whisper',
      },
      {
        text: 'Ejecuta la transcripción indicando el idioma y el formato de salida deseado.',
        code: 'whisper reunion.m4a --model turbo --language Spanish --output_format srt',
      },
    ],
    linkedEntityId: 'openai-gpt-oss-whisper',
    officialUrl: 'https://github.com/openai/whisper',
  },
  {
    id: 'deepmind-antigravity-jules',
    index: 6,
    lab: 'deepmind',
    toolName: 'Google Antigravity & Jules',
    title: 'Plataforma Agent-First y Agente Asíncrono Jules',
    focus: 'CLI en Go, SDK Python de agentes y PRs automáticos en segundo plano',
    license: 'Plataforma Pública • CLI & SDK',
    tag: 'cloud_agent',
    description:
      'Google Antigravity unifica el desarrollo impulsado por agentes Gemini 4 en escritorio, terminal (`agy`) y Python (`google-antigravity`), mientras Jules ejecuta tareas en máquinas virtuales aisladas para entregar Pull Requests verificados.',
    prerequisites: ['Cuenta de Google o GEMINI_API_KEY', 'Python 3.10+ (para el SDK)'],
    installCommand: 'pip install google-antigravity',
    runCommand: 'curl -fsSL https://antigravity.google/cli/install.sh | bash',
    steps: [
      {
        text: 'Instala el CLI oficial de Antigravity (en Windows usa PowerShell `irm https://antigravity.google/cli/install.ps1 | iex`).',
        code: 'curl -fsSL https://antigravity.google/cli/install.sh | bash',
      },
      {
        text: 'Instala el SDK Python `google-antigravity` si deseas programar agentes con estado o backends locales.',
        code: 'pip install google-antigravity',
      },
      {
        text: 'Conecta el SDK a Gemini 4 o incluso a un modelo local en Ollama mediante `LocalOpenAIAgentConfig`.',
      },
      {
        text: 'Para trabajo asíncrono sin ocupar tu equipo, entra en `jules.google`, autoriza tu repositorio GitHub y asigna issues para generar PRs completos.',
      },
    ],
    linkedEntityId: 'google-antigravity',
    officialUrl: 'https://antigravity.google',
  },
  {
    id: 'deepmind-adk-a2a',
    index: 7,
    lab: 'deepmind',
    toolName: 'Google ADK, A2A & Gemini CLI',
    title: 'Orquestación Abierta y Comunicación Agent-to-Agent',
    focus: 'Construir sistemas multi-agente interoperables bajo licencia Apache 2.0',
    license: 'Open Source (Apache 2.0)',
    tag: 'protocol',
    description:
      'El Agent Development Kit (ADK) de Google permite diseñar agentes jerárquicos, flujos secuenciales y paralelos, y conectarlos con cualquier ecosistema externo gracias al protocolo abierto A2A (Agent-to-Agent) y MCP.',
    prerequisites: ['Python 3.10+ o Node.js 20+', 'GEMINI_API_KEY (gratuita en AI Studio)'],
    installCommand: 'pip install google-adk',
    runCommand: 'adk web',
    steps: [
      {
        text: 'Crea un entorno virtual e instala el paquete abierto `google-adk`.',
        code: 'python -m venv .venv && pip install google-adk',
      },
      {
        text: 'Genera la plantilla base de tu primer agente y configura tu clave `GEMINI_API_KEY` en `.env`.',
        code: 'adk create mi_agente',
      },
      {
        text: 'Lanza la consola web de inspección local para chatear, depurar llamadas a herramientas y ver trazas.',
        code: 'adk web',
      },
      {
        text: 'Si prefieres terminal puro open source Apache 2.0 con herramientas MCP, también puedes invocar el clásico Gemini CLI.',
        code: 'npx @google/gemini-cli',
      },
    ],
    linkedEntityId: 'google-adk-a2a',
    officialUrl: 'https://google.github.io/adk-docs/',
  },
  {
    id: 'deepmind-gemma-alphafold',
    index: 8,
    lab: 'deepmind',
    toolName: 'Gemma 3 & AlphaFold 3',
    title: 'Modelos Locales Multimodales y Biología Abierta',
    focus: 'Ejecutar Gemma 3 / MedGemma en local y modelado molecular con AlphaFold 3',
    license: 'Pesos Abiertos / Investigación',
    tag: 'local',
    description:
      'Lleva la investigación de Google DeepMind directamente a tu hardware: Gemma 3 ofrece visión y 128K de contexto en portátiles convencionales, y AlphaFold 3 permite predecir complejos biomoleculares en servidor público o clúster propio.',
    prerequisites: ['Ollama (para Gemma 3)', 'Docker + GPU NVIDIA (para AlphaFold 3 local)'],
    installCommand: 'ollama pull gemma3:12b',
    runCommand: 'ollama run gemma3:12b',
    steps: [
      {
        text: 'Descarga y ejecuta Gemma 3 en local con Ollama (elige `4b`, `12b` o `27b` según tu memoria).',
        code: 'ollama run gemma3:12b',
      },
      {
        text: 'Explora variantes especializadas en Hugging Face como `google/medgemma` para prototipos clínicos y biomédicos.',
      },
      {
        text: 'Para predicción molecular inmediata sin instalar nada, utiliza el servicio web gratuito AlphaFold Server (`alphafoldserver.com`).',
      },
      {
        text: 'Para despliegue local de investigación, clona el repositorio oficial de AlphaFold 3 y construye la imagen Docker.',
        code: 'git clone https://github.com/google-deepmind/alphafold3.git && cd alphafold3 && docker build -t alphafold3 -f docker/Dockerfile .',
      },
    ],
    linkedEntityId: 'deepmind-gemma-alphafold',
    officialUrl: 'https://github.com/google-deepmind/alphafold3',
  },
  {
    id: 'deepseek-r1-v4-local',
    index: 9,
    lab: 'deepseek',
    toolName: 'DeepSeek-R1 & API V4',
    title: 'Razonamiento Local MIT y API Compatible Low-Cost',
    focus: 'Ejecutar R1 en Ollama y conectar V4.1 Flash en agentes de código',
    license: 'MIT (R1) / API Comercial (V4)',
    tag: 'local',
    description:
      'Aprovecha lo mejor de ambos mundos con DeepSeek: razonamiento 100% offline con los destilados MIT de DeepSeek-R1 en Ollama, o 1M de contexto en la nube con V4.1 Flash compatible directamente con los SDKs de OpenAI y Anthropic.',
    prerequisites: ['Ollama instalado (local) o DEEPSEEK_API_KEY (nube)'],
    installCommand: 'ollama pull deepseek-r1:8b',
    runCommand: 'ollama run deepseek-r1:8b',
    steps: [
      {
        text: 'Corre DeepSeek-R1 destilado localmente para razonamiento paso a paso privado sin costes por token.',
        code: 'ollama run deepseek-r1:8b',
      },
      {
        text: 'Para potencia de 1M de contexto en la nube, haz una petición OpenAI-compatible a `api.deepseek.com` usando `deepseek-flash` o `deepseek-v4-pro`.',
        code: 'curl https://api.deepseek.com/chat/completions -H "Authorization: Bearer $DEEPSEEK_API_KEY" -H "Content-Type: application/json" -d \'{"model":"deepseek-flash","messages":[{"role":"user","content":"Diseña una API REST"}]}\'',
      },
      {
        text: 'Conecta DeepSeek como motor económico dentro de Claude Code apuntando al endpoint compatible con Anthropic.',
        code: 'ANTHROPIC_BASE_URL=https://api.deepseek.com/anthropic ANTHROPIC_AUTH_TOKEN=$DEEPSEEK_API_KEY claude',
      },
      {
        text: 'Programa trabajos batch en horario valle (UTC noche/madrugada) para obtener el 50% de descuento automático.',
      },
    ],
    linkedEntityId: 'deepseek-r1',
    officialUrl: 'https://github.com/deepseek-ai/DeepSeek-R1',
  },
  {
    id: 'deepseek-opensource-week',
    index: 10,
    lab: 'deepseek',
    toolName: 'DeepSeek Open Source Week',
    title: 'Infraestructura MoE: FlashMLA, DeepEP, DeepGEMM y 3FS',
    focus: 'Kernels CUDA de alto rendimiento y almacenamiento distribuido para IA',
    license: 'Open Source (MIT)',
    tag: 'sdk',
    description:
      'DeepSeek publicó los bloques de ingeniería que sostienen su eficiencia líder: FlashMLA (~3000 GB/s en Hopper), DeepEP para comunicación entre expertos MoE, DeepGEMM para FP8 y 3FS para lectura masiva sobre RDMA.',
    prerequisites: ['Linux + CUDA 12.3+', 'GPUs NVIDIA Hopper (H100/H800) y PyTorch 2.0+'],
    installCommand: 'git clone https://github.com/deepseek-ai/FlashMLA.git',
    runCommand: 'python tests/test_flash_mla.py',
    steps: [
      {
        text: 'Clona y compila **FlashMLA** para acelerar la decodificación con atención latente multicabezal (MLA) y KV caché paginada.',
        code: 'git clone https://github.com/deepseek-ai/FlashMLA.git && cd FlashMLA && python setup.py install',
      },
      {
        text: 'Instala **DeepGEMM** para ejecutar multiplicaciones matriciales FP8 de grano fino en modelos densos y MoE.',
        code: 'git clone --recursive https://github.com/deepseek-ai/DeepGEMM.git && cd DeepGEMM && python setup.py develop',
      },
      {
        text: 'Integra **DeepEP** si entrenas o sirves modelos Mixture-of-Experts distribuidos en múltiples nodos NVLink/RDMA.',
        code: 'git clone https://github.com/deepseek-ai/DeepEP.git',
      },
      {
        text: 'Evalúa **3FS** (Fire-Flyer File System) y **DualPipe** en `github.com/deepseek-ai` para clústeres de entrenamiento masivo.',
      },
    ],
    linkedEntityId: 'deepseek-infra-stack',
    officialUrl: 'https://github.com/deepseek-ai',
  },
];

export const SETUP_CHECKLIST: SetupChecklistItem[] = [
  {
    id: 'env-keys',
    name: 'Variables de entorno seguras (.env)',
    category: 'keys',
    description: 'Guarda ANTHROPIC_API_KEY, OPENAI_API_KEY, GEMINI_API_KEY y DEEPSEEK_API_KEY fuera de Git usando .env y .gitignore.',
  },
  {
    id: 'node-python',
    name: 'Entorno base: Node.js 20+ y Python 3.10+',
    category: 'cli',
    description: 'Requisito común para instalar Claude Code, Codex CLI, Antigravity SDK, google-adk y openai-agents.',
  },
  {
    id: 'cli-agent',
    name: 'Instalar al menos un agente de terminal',
    category: 'cli',
    description: 'Prueba Claude Code, Codex CLI o Antigravity CLI en una rama Git limpia para experimentar ediciones multi-archivo.',
  },
  {
    id: 'mcp-server',
    name: 'Conectar tu primer servidor MCP',
    category: 'cli',
    description: 'Habilita acceso estandarizado a GitHub, PostgreSQL o sistema de archivos en todos tus agentes sin código duplicado.',
  },
  {
    id: 'ollama-local',
    name: 'Runtime local con Ollama (Privacidad 100%)',
    category: 'local',
    description: 'Instala Ollama para ejecutar DeepSeek-R1, Gemma 3 o GPT-OSS en local sin costes por token ni salida de datos.',
  },
  {
    id: 'budget-sandbox',
    name: 'Límites de gasto y modo Sandbox',
    category: 'security',
    description: 'Fija topes mensuales en cada consola API y ejecuta agentes autónomos con aprobación manual o contenedores aislados.',
  },
];
