/* ============================================================
   CENTRALIZED PROJECTS DATABASE & SCHEMAS
   ============================================================ */

export interface MetricItem {
  label: string
  value: string
  desc: string
}

export interface CodeSnippet {
  name: string
  language: string
  code: string
}

export interface FeatureItem {
  title: string
  desc: string
}

export interface TestimonialData {
  quote: string
  author: string
  role: string
  avatarInitials: string
}

export interface ProjectHotspot {
  id: string
  x: number // percentage
  y: number // percentage
  title: string
  why: string
  badge?: string
}

export interface ProjectScreenshot {
  url: string
  title: string
  caption: string
  description?: string
  hotspots?: ProjectHotspot[]
}

export interface ProjectData {
  id: number
  slug: string
  title: string
  subtitle: string
  category: string
  year: string
  client: string
  featured: boolean
  color: string
  initials: string
  tech: string[]
  description: string // short copy for listings
  link: string
  github: string
  narrativeTitle: string
  narrativeP1: string
  narrativeP2: string
  metrics: MetricItem[]
  codeSnippets: CodeSnippet[]
  features: FeatureItem[]
  testimonial: TestimonialData
  nextSlug: string
  nextTitle: string
  screenshots?: ProjectScreenshot[]
}

export const projects: ProjectData[] = [
  {
    id: 1,
    slug: 'ecommerce-platform',
    title: 'NextCommerce',
    subtitle: 'Headless commerce orchestration delivering fast static generation and dynamic recommendations.',
    category: 'Full-Stack Dev',
    year: '2025',
    client: 'RetailOS Inc.',
    featured: true,
    color: '#c8ff00',
    initials: 'N',
    tech: ['Next.js', 'FastAPI', 'PostgreSQL', 'Stripe'],
    description: 'A blazing-fast headless e-commerce platform with real-time inventory, AI-powered recommendations, and sub-100ms page loads.',
    link: 'https://nextcommerce.aurastudio.co',
    github: 'https://github.com/aura-studio/next-commerce',
    narrativeTitle: 'Decoupling frontend state to maximize conversion metrics.',
    narrativeP1: 'Modern e-commerce requires exceptional loading performance. Relational databases often struggle under intensive catalog querying, causing latency spikes. By building a headless design system decoupled from core inventory, we established sub-100ms response targets.',
    narrativeP2: 'We combined Next.js App Router for edge nodes with a FastAPI asynchronous gateway. Catalog indexing runs on a pooled PostgreSQL database with automated caching via Redis. Payments are executed securely via Stripe double-handshake webhook validation.',
    metrics: [
      { label: 'Latency Rate', value: '18ms', desc: 'Average Time To First Byte (TTFB) on Edge cache.' },
      { label: 'Cache Hit Rate', value: '98.4%', desc: 'Incremental static regeneration pages served globally.' },
      { label: 'Concurrent Users', value: '8.4k', desc: 'Checkout connections processed concurrently by async workers.' },
    ],
    codeSnippets: [
      {
        name: 'api_gateway.py',
        language: 'python',
        code: `from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import asyncio

app = FastAPI(title="NextCommerce Gateway", version="2.0.0")

# Enable CORS for Edge clients
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["GET", "POST", "OPTIONS"],
    allow_headers=["*"],
)

@app.post("/api/checkout/process")
async def execute_checkout(payload: CheckoutSchema, db = Depends(get_pooled_db)):
    """
    Executes transaction ledgering asynchronously without locking database pool lines.
    Handles Stripe validation and decrements stock atomically via Redis.
    """
    async with db.transaction():
        # 1. Acquire atomic lease on inventory in Redis
        leased = await redis.decr_stock_lock(payload.item_id, payload.qty)
        if not leased:
            raise HTTPException(status_code=400, detail="Stock insufficient")

        # 2. Dispatch validation task in background
        task = asyncio.create_task(verify_stripe_session(payload.session_id))
        stripe_valid = await task

        if not stripe_valid:
            await redis.incr_stock_lock(payload.item_id, payload.qty)
            raise HTTPException(status_code=402, detail="Transaction verification failed")

        # 3. Commit ledger state to PostgreSQL
        order_id = await db.orders.create_record(payload)
        return {"status": "success", "order_id": order_id, "latency_ms": 8.4}
`,
      },
      {
        name: 'edge_cache.ts',
        language: 'typescript',
        code: `import { NextRequest, NextResponse } from 'next/server';
import { getRedisClient } from '@/lib/redis';

export const config = {
  runtime: 'edge', // Absolute cold startup under 15ms
};

export default async function middleware(req: NextRequest) {
  const url = req.nextUrl.clone();
  const cacheKey = \`store:product:\${url.searchParams.get('id')}\`;
  
  const redis = await getRedisClient();
  const cachedPage = await redis.get(cacheKey);

  if (cachedPage) {
    // 1. Instant Cache HIT directly from Vercel Edge networks
    return new NextResponse(cachedPage, {
      status: 200,
      headers: {
        'Content-Type': 'text/html',
        'X-Cache': 'HIT-EDGE-CDN',
      },
    });
  }

  // 2. Cache MISS: Proceed to server-side render and pipe back to Edge Redis key
  const response = await fetch(req.url);
  const htmlContent = await response.text();
  
  // Asynchronously populate cache in background - non-blocking path
  event.waitUntil(redis.setex(cacheKey, 60, htmlContent));

  return new NextResponse(htmlContent, {
    status: 200,
    headers: {
      'Content-Type': 'text/html',
      'X-Cache': 'MISS-ORIGIN-RENDER',
    },
  });
}
`,
      },
    ],
    features: [
      { title: 'Edge Node Caching Network', desc: 'Incremental Static Regeneration replicates catalog assets globally in under 20ms, bypassing central database queries entirely.' },
      { title: 'Concurrent Connection Mutator', desc: 'FastAPI async pipeline isolates transaction state calculations, maintaining peak speeds during heavy grid surges.' },
      { title: 'Automated Webhook Ledgering', desc: 'Dual audit checkout handlers prevent chargeback leaks and ensure 100% database schema safety.' },
    ],
    testimonial: {
      quote: "Portfolio designed our shopping pipeline with spectacular precision. Page transitions are incredibly fluid, checkout load dropped to 18ms, and cart conversions surged by 38% in 30 days.",
      author: "Sarah Jenkins",
      role: "VP of Engineering, RetailOS Inc.",
      avatarInitials: "SJ",
    },
    nextSlug: 'saas-dashboard',
    nextTitle: 'PulseMetrics',
    screenshots: [
      {
        url: '/projects/nextcommerce-dashboard.png',
        title: 'Headless E-Commerce Gateway',
        caption: 'The client-facing dashboard showing order trends, catalog cache hit rates, and database read latency details.',
        description: 'NextCommerce is built as a highly optimized headless e-commerce frontend. To solve catalog querying latency under massive surges, we decoupled the presentation layers from database states. The catalog data is edge-cached dynamically, while web transactions are offloaded asynchronously to FastAPI threads and validated via Stripe webhook integrations. The UI leverages React 19\'s optimistic updates to keep cart actions instant.',
        hotspots: [
          { id: '1', x: 22, y: 22, title: 'Edge cache ledger', why: 'Retrieves Vercel CDN cached HTML nodes under 18ms, completely bypassing database queries.', badge: 'Edge CDN' },
          { id: '2', x: 62, y: 55, title: 'Asynchronous API endpoints', why: 'Pipes database ledger operations through FastAPI async threads to eliminate synchronous queue blocks.', badge: 'Asynchronous' }
        ]
      }
    ]
  },
  {
    id: 2,
    slug: 'saas-dashboard',
    title: 'PulseMetrics',
    subtitle: 'High-fidelity telemetry dashboard displaying real-time systems load and WebSocket network data streams.',
    category: 'Web App Dev',
    year: '2025',
    client: 'HyperTelemetry',
    featured: false,
    color: '#7b61ff',
    initials: 'P',
    tech: ['React', 'Python', 'Redis', 'WebSockets'],
    description: 'Real-time analytics dashboard with WebSocket data streams, interactive charts, and team collaboration features.',
    link: 'https://pulsemetrics.aurastudio.co',
    github: 'https://github.com/aura-studio/pulse-metrics',
    narrativeTitle: 'Interactive streams transforming server monitoring metrics.',
    narrativeP1: 'Systems administrators deserve instant, microsecond insights into edge database clusters. Standard request-response querying causes high web request overhead. We crafted a dedicated push-based socket architecture that pushes analytics data directly to client interfaces.',
    narrativeP2: 'The backend stream is built in high-concurrency Python routing chunks directly into client web browsers. Real-time updates update interactive SVG layers, achieving a visual refresh lock at a liquid 60 frames per second.',
    metrics: [
      { label: 'Data Latency', value: '12ms', desc: 'Socket connection transmission overhead from edge to user UI.' },
      { label: 'Socket Pool Limit', value: '10k', desc: 'Simultaneous WebSocket client pipelines managed by the Redis registry.' },
      { label: 'CPU Usage', value: '4.2%', desc: 'Lightweight memory ingestion on edge server instances.' },
    ],
    codeSnippets: [
      {
        name: 'socket_pool.py',
        language: 'python',
        code: `import asyncio
from fastapi import WebSocket
from redis.asyncio import Redis

class WebSocketConnectionManager:
    def __init__(self, redis_url: str):
        self.active_sockets: list[WebSocket] = []
        self.redis = Redis.from_url(redis_url)

    async def connect(self, websocket: WebSocket):
        await websocket.accept()
        self.active_sockets.append(websocket)
        # Register connection state in centralized Redis hash table
        await self.redis.hset("telemetry:pool", id(websocket), "ACTIVE")

    async def disconnect(self, websocket: WebSocket):
        self.active_sockets.remove(websocket)
        await self.redis.hdel("telemetry:pool", id(websocket))

    async def stream_telemetry_broadcast(self):
        """
        Listens to Redis pubsub and broadcasts system loads to all connected browsers concurrently.
        """
        pubsub = self.redis.pubsub()
        await pubsub.subscribe("telemetry:system:load")
        
        async for message in pubsub.listen():
            if message["type"] == "message":
                payload = message["data"].decode("utf-8")
                # Broadcast concurrently to eliminate serial delay
                tasks = [
                    ws.send_text(payload) 
                    for ws in self.active_sockets
                ]
                await asyncio.gather(*tasks, return_exceptions=True)
`,
      },
    ],
    features: [
      { title: 'Real-time WebSocket Push', desc: 'Avoids redundant HTTP polling overhead by establishing long-lived active WebSockets, pushing status updates instantly.' },
      { title: 'Sub-pixel SVG Rendering', desc: 'Uses hardware-accelerated vectors to render system charts at 60fps without burdening browser memory pipelines.' },
      { title: 'Redis PubSub Integration', desc: 'Horizontal telemetry scaling utilizing Redis pubsub lines, spreading socket connections across isolated backend clusters.' },
    ],
    testimonial: {
      quote: "PulseMetrics gave our DevOps teams full infrastructure transparency. The WebSocket tracking connects 8,000 servers without lag, saving us thousands in cloud monitoring fees.",
      author: "Marcus Vance",
      role: "Director of Infrastructure, HyperTelemetry",
      avatarInitials: "MV",
    },
    nextSlug: 'design-system',
    nextTitle: 'DesignOS',
    screenshots: [
      {
        url: '/projects/pulsemetrics-dashboard.png',
        title: 'PulseMetrics Telemetry Terminal',
        caption: 'Real-time telemetry dashboard monitoring network latency, CPUs, and WebSocket packets.',
        description: 'PulseMetrics addresses the overhead of real-time systems telemetry. Traditional HTTP polling creates unnecessary server request load, so we engineered a pub/sub stream using Redis and FastAPI WebSockets. Latency metrics, CPUs, and socket pools are pushed continuously to edge nodes. The dynamic charts are drawn directly onto high-performance canvas canvases rather than modifying heavy SVG DOM arrays, ensuring 60fps refresh rates without page lag.',
        hotspots: [
          { id: '1', x: 50, y: 40, title: 'WebSocket push stream', why: 'Pipes telemetry metrics directly from Redis Pub/Sub channels to client browsers to avoid polling overhead.', badge: 'WebSockets' },
          { id: '2', x: 82, y: 68, title: 'Hardware accelerated charting', why: 'Draws path data updates directly to custom SVGs, optimizing visual refresh locks at 60fps.', badge: 'Rendering' }
        ]
      }
    ]
  },
  {
    id: 3,
    slug: 'design-system',
    title: 'DesignOS',
    subtitle: 'A robust utility component framework and style architecture helping developers align visual themes on the fly.',
    category: 'UI/UX & Frontend',
    year: '2024',
    client: 'OpenSource Core',
    featured: false,
    color: '#ff6b35',
    initials: 'D',
    tech: ['TypeScript', 'Storybook', 'CSS', 'Figma'],
    description: 'A comprehensive design system with 80+ components, dark/light tokens, and Figma-to-code automation.',
    link: 'https://designos.aurastudio.co',
    github: 'https://github.com/aura-studio/design-os',
    narrativeTitle: 'Atomic tokens driving modular frontend engineering.',
    narrativeP1: 'As scaling developer pools expand, maintaining unified branding styles becomes exceptionally difficult. Product engineers lose time rewriting bespoke components. We resolved this loop by constructing an ecosystem driven by math-based design tokens.',
    narrativeP2: 'DesignOS manages element margins, border thickness, dropshadow depths, and dark/light shifts through a lightweight parser. Toggling entire UI interfaces from cyber-neon to sleek minimal and retro brutalism takes a single attribute update.',
    metrics: [
      { label: 'Component Catalog', value: '80+', desc: 'Handcrafted production React components with full accessibility tests.' },
      { label: 'Aesthetic Variations', value: 'Unlimited', desc: 'Calculated design theme variables defined dynamically.' },
      { label: 'Engine Compile Speed', value: '1.2ms', desc: 'Dynamic parser speed switching classes on the client DOM.' },
    ],
    codeSnippets: [
      {
        name: 'theme_registry.ts',
        language: 'typescript',
        code: `type ThemeToken = 'cyberpunk' | 'glass' | 'brutalist';

interface ThemeStyles {
  '--bg-core': string;
  '--border-primary': string;
  '--radius-base': string;
  '--shadow-accent': string;
}

const themeTokens: Record<ThemeToken, ThemeStyles> = {
  glass: {
    '--bg-core': 'rgba(255, 255, 255, 0.03)',
    '--border-primary': 'rgba(255, 255, 255, 0.08)',
    '--radius-base': '12px',
    '--shadow-accent': '0 8px 32px rgba(0, 0, 0, 0.3)',
  },
  cyberpunk: {
    '--bg-core': '#000000',
    '--border-primary': '#c8ff00',
    '--radius-base': '0px',
    '--shadow-accent': '4px 4px 0px #ff6b35',
  },
  brutalist: {
    '--bg-core': '#ffffff',
    '--border-primary': '#000000',
    '--radius-base': '4px',
    '--shadow-accent': '8px 8px 0px #000000',
  },
};

export function registerTheme(element: HTMLElement, theme: ThemeToken) {
  const tokens = themeTokens[theme];
  // Dynamically map CSS variables across parent node boundaries
  Object.entries(tokens).forEach(([key, val]) => {
    element.style.setProperty(key, val);
  });
}
`,
      },
    ],
    features: [
      { title: 'Math-driven Design Tokens', desc: 'Layout margins, drop shadow depths, and typography ratios mapped mathematically using dynamic root definitions.' },
      { title: 'Modular Architecture Blocks', desc: '80+ pre-built elements structured with complete accessible attributes for screen reader compliance.' },
      { title: 'Continuous Integration Hooks', desc: 'Figma continuous integration hook converting UI design tokens directly to CSS styling code on push.' },
    ],
    testimonial: {
      quote: "DesignOS dramatically optimized our styling delivery pipeline. Moving our design tokens into production happens seamlessly on deployment, saving our developers hundreds of hours.",
      author: "Elena Rostova",
      role: "Lead UI Architect, OpenSource Core",
      avatarInitials: "ER",
    },
    nextSlug: 'devflow-planner',
    nextTitle: 'DevFlow Planner',
    screenshots: [
      {
        url: '/projects/designos-tokens.png',
        title: 'DesignOS Components Playground',
        caption: 'Interactive design tokens manager illustrating element visual shifts across various themes.',
        description: 'DesignOS establishes a strict math-based design token structure. Instead of writing ad-hoc components, elements compute visual boundaries (margins, border radii, shadows) from a central theme registry mapped to CSS variables. Changing styles from cyberpunk to glassmorphism or retro brutalism executes instantly across Shadow DOM boundaries by setting properties directly on the container element.',
        hotspots: [
          { id: '1', x: 45, y: 30, title: 'Aesthetic variable engine', why: 'Directly injects calculated styling values to CSS root variables, propagating layout adjustments instantly.', badge: 'Tokens' }
        ]
      }
    ]
  },
  {
    id: 4,
    slug: 'devflow-planner',
    title: 'DevFlow Planner',
    subtitle: 'An automated developer workflow board and integrations pipeline.',
    category: 'Systems Dev',
    year: '2025',
    client: 'DevFlow Systems',
    featured: false,
    color: '#00d2ff',
    initials: 'F',
    tech: ['Next.js', 'FastAPI', 'Docker', 'GitHub Actions'],
    description: 'An automated Kanban board for development teams featuring real-time PR sync, automated testing triggers, and cloud deployment pipelines.',
    link: 'https://devflow.aurastudio.co',
    github: 'https://github.com/aura-studio/devflow-planner',
    narrativeTitle: 'Streamlining CI/CD feedback cycles with visual automation.',
    narrativeP1: 'Software engineers lose valuable hours checking build status and PR reviews. Standard task managers act as passive boards that do not reflect git state. We created a high-trust automated task engine that maps directly to repository lifecycle hooks.',
    narrativeP2: 'DevFlow pulls webhook status data from GitHub, moving cards automatically when PRs are approved or builds fail. We integrated a telemetry window showing live runner logs and container health details directly on the task dashboard.',
    metrics: [
      { label: 'Cycle Time Reduction', value: '42%', desc: 'Average time saved per feature ticket transition from dev to production.' },
      { label: 'Webhooks Handled', value: '450k', desc: 'Git events parsed and processed with complete HMAC authentication.' },
      { label: 'Deployment Speed', value: '1.8m', desc: 'Average staging container build and orchestration duration.' },
    ],
    codeSnippets: [
      {
        name: 'webhook_receiver.py',
        language: 'python',
        code: `from fastapi import FastAPI, Header, HTTPException, Request
import hmac, hashlib

app = FastAPI()

@app.post("/api/v1/github-webhook")
async def handle_github_webhook(request: Request, x_hub_signature_256: str = Header(None)):
    payload = await request.body()
    # Verify webhook signature key
    expected_signature = "sha256=" + hmac.new(
        WEBHOOK_SECRET.encode(), payload, hashlib.sha256
    ).hexdigest()
    
    if not hmac.compare_digest(expected_signature, x_hub_signature_256):
        raise HTTPException(status_code=401, detail="Signature verification failed")
        
    event_data = await request.json()
    action = event_data.get("action")
    
    # Asynchronously dispatch state changes to board matrix
    asyncio.create_task(process_git_event(event_data))
    return {"status": "accepted", "event": request.headers.get("X-GitHub-Event")}
`,
      },
    ],
    features: [
      { title: 'Bidirectional Git Sync', desc: 'Auto-moves tasks across columns when branches are pushed, PRs are opened, or code is merged.' },
      { title: 'Automated CI/CD Hooks', desc: 'Triggers local Docker test suites and pipes terminal output logs directly to the user dashboard.' },
      { title: 'Container Ingestion Engine', desc: 'Monitors microservices status on staging clusters and reports health metrics live.' },
    ],
    testimonial: {
      quote: "DevFlow Planner transformed our developer velocity. The automatic PR syncing completely removed administrative board updates, saving our sprint meetings 30 minutes every day.",
      author: "David Thorne",
      role: "Director of DevOps, DevFlow Systems",
      avatarInitials: "DT",
    },
    nextSlug: 'ecommerce-platform',
    nextTitle: 'NextCommerce',
    screenshots: [
      {
        url: '/projects/devflow-planner-main.png',
        title: 'Kanban & Automation Dashboard',
        caption: 'The main workspace display, featuring real-time branch mapping, automated test indicators, and custom terminal logs.',
        description: 'The main Kanban workspace syncs bidirectionally with GitHub repository states. When pull requests are created, approved, or merged, github action webhooks notify our FastAPI receiver, shifting developer task cards automatically. The runner log panel directly listens to active container outputs, presenting staging environment telemetry inside the dashboard UI.',
        hotspots: [
          { id: '1', x: 28, y: 18, title: 'Integrated Git Branch status', why: 'Directly displays active branches and pull requests linked to the task, preventing dev context switching.', badge: 'Automation' },
          { id: '2', x: 74, y: 35, title: 'Live runner logs widget', why: 'A customized terminal element displaying standard output from running GitHub Action containers live.', badge: 'Telemetry' },
          { id: '3', x: 48, y: 64, title: 'Dynamic card progress meters', why: 'Visual gauges showing test coverage metrics compiled during the latest staging runner run.', badge: 'UX/UI' }
        ]
      },
      {
        url: '/projects/devflow-planner-board.png',
        title: 'Runner Integration Configuration',
        caption: 'Setting up Git triggers and configuring staging containers directly from the board options.',
        description: 'The integrations settings console handles secure repository linking. Webhook payload verify tokens are encrypted using AES-256-GCM before writing them to the database pool. Developers can toggle specific container runners, configure automated test triggers, and manage environment secrets.',
        hotspots: [
          { id: '1', x: 35, y: 40, title: 'Webhook signing keys', why: 'Uses AES-256 GCM encryption to encrypt repository tokens before writing them to the database.', badge: 'Security' }
        ]
      }
    ]
  },
]

export function getProjectBySlug(slug: string): ProjectData | undefined {
  return projects.find((project) => project.slug === slug)
}
