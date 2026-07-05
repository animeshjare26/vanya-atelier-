import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, Hand, Scissors, Wind, RefreshCw, 
  ChevronRight, ChevronLeft, Volume2, Info, Compass, MousePointerClick, Move 
} from 'lucide-react';

// ─── Sound Synthesizer Helper ───
// A self-contained luxury sitar-pluck synth for direct canvas feedback
class CoutureSynth {
  private ctx: AudioContext | null = null;

  constructor() {
    // Initialized on first user interaction to comply with browser autoplay policies
  }

  private init() {
    if (this.ctx) return;
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    this.ctx = new AudioContextClass();
  }

  public playPluck(frequency: number, type: 'sine' | 'triangle' | 'sawtooth' = 'sine', volume = 0.02, decay = 1.5) {
    try {
      this.init();
      if (!this.ctx || this.ctx.state === 'suspended') return;

      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gainNode = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();

      osc.type = type;
      osc.frequency.setValueAtTime(frequency, now);

      // Sitar pluck simulation filter settings
      filter.type = 'lowpass';
      filter.frequency.setValueAtTime(500, now);
      filter.frequency.exponentialRampToValueAtTime(100, now + decay);

      // Gain shape: fast attack, slow decay
      gainNode.gain.setValueAtTime(0, now);
      gainNode.gain.linearRampToValueAtTime(volume, now + 0.03);
      gainNode.gain.exponentialRampToValueAtTime(0.0001, now + decay);

      osc.connect(filter);
      filter.connect(gainNode);
      gainNode.connect(this.ctx.destination);

      osc.start(now);
      osc.stop(now + decay + 0.1);
    } catch (e) {
      // Audio failed silently
    }
  }

  public playRustle(volume = 0.005) {
    // Generate a soft organic friction sound
    try {
      this.init();
      if (!this.ctx || this.ctx.state === 'suspended') return;
      
      const now = this.ctx.currentTime;
      const bufferSize = this.ctx.sampleRate * 0.2; // 200ms buffer
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      
      for (let i = 0; i < bufferSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }

      const noiseNode = this.ctx.createBufferSource();
      noiseNode.buffer = buffer;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(400, now);
      filter.Q.setValueAtTime(1.5, now);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(volume, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.2);

      noiseNode.connect(filter);
      filter.connect(gain);
      gain.connect(this.ctx.destination);
      noiseNode.start(now);
    } catch (e) {}
  }
}

const synth = new CoutureSynth();

// ─── Interfaces for Canvas Elements ───

interface Particle {
  x: number;
  y: number;
  oldX: number;
  oldY: number;
  pinned: boolean;
  inGown: boolean;
  u: number;
  v: number;
  // For dress rendering
  restX: number;
  restY: number;
}

interface Constraint {
  p1: number;
  p2: number;
  restLength: number;
}

interface DustParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
  life: number;
}

interface ThreadNode {
  x: number;
  y: number;
  vy: number;
  targetY: number;
}

interface EmbroiderySite {
  x: number;
  y: number;
  type: 'zardozi' | 'pearl' | 'sequin';
  embroidered: boolean;
  scale: number;
  angle: number;
}

// ─── Dress Silhouette Geometry ───
// Matches the Phase 3 chalk blueprint silhouette exactly
// Returns the half-width of the dress at a given y position (0 if outside)
function getDressHalfWidth(y: number, w: number, h: number): number {
  const yTop   = h * 0.14;   // top (shoulder line)
  const yWaist = h * 0.38;   // waist
  const yHem   = h * 0.86;   // bottom hem

  if (y < yTop || y > yHem) return 0;

  if (y <= yWaist) {
    // Bodice: linear taper from shoulders down to waist
    const shoulderW = w * 0.13;
    const waistW    = w * 0.065;
    const t = (y - yTop) / (yWaist - yTop);
    return shoulderW + (waistW - shoulderW) * t;
  }

  // Skirt: elegant exponential flare from waist to hem
  const waistW = w * 0.065;
  const hemW   = w * 0.35;
  const t = (y - yWaist) / (yHem - yWaist);
  return waistW + (hemW - waistW) * Math.pow(t, 1.6);
}

function isPointInGown(x: number, y: number, w: number, h: number): boolean {
  const cx = w / 2;
  const halfW = getDressHalfWidth(y, w, h);
  if (halfW <= 0) return false;
  return Math.abs(x - cx) <= halfW;
}

// ─── Narrative Content ───
const PHASES = [
  {
    title: "The Golden Strand",
    tagline: "Phase 1: Sourcing & Spinning",
    desc: "Every couture creation begins with the raw elements. We source the finest mulberry silk fibers, spun together with pure silver and gold-plated wire (Zari) to create a thread that is exceptionally strong yet visually radiant.",
    instructions: "Sweep your cursor across the golden threads to pluck them and hear their sitar notes.",
    icon: Hand,
    interactionType: 'hover' as const,
    details: [
      { label: "Material", value: "Double-twisted mulberry silk" },
      { label: "Wire Core", value: "24k Gold-gilded pure silver strand" },
      { label: "Artisan Skill", value: "Hand-spun to micro-precision thickness" }
    ]
  },
  {
    title: "Weaving the Brocade",
    tagline: "Phase 2: The Handloom Weave",
    desc: "On traditional wooden handlooms, our weavers cross warp and weft threads to build a sturdy, glowing fabric. The threads lock together to generate a rich, thick crimson silk textured with golden brocade motifs.",
    instructions: "Click & drag to weave — move horizontally for warp threads, vertically for weft threads.",
    icon: MousePointerClick,
    interactionType: 'drag' as const,
    details: [
      { label: "Fabric Type", value: "Pure Katan Silk Banarasi Brocade" },
      { label: "Weave Density", value: "400+ threads per square inch" },
      { label: "Production Speed", value: "Just 2 inches woven per day" }
    ]
  },
  {
    title: "Sculpting the Line",
    tagline: "Phase 3: The Canvas Blueprint",
    desc: "Using the bride's bespoke measurements, the silhouette is drawn onto drafting paper. This paper is perforated, and a charcoal/chalk dust rub (pounce) transfers the outline lines directly onto the woven crimson silk.",
    instructions: "Click & drag along the dotted dress template to chalk out the structural seams.",
    icon: MousePointerClick,
    interactionType: 'drag' as const,
    details: [
      { label: "Blueprint Type", value: "Bespoke Royal Kalidaar Silhouette" },
      { label: "Fit Guarantee", value: "Perfect draping contouring" },
      { label: "Seam Panels", value: "16 panel structure for maximum flare" }
    ]
  },
  {
    title: "Weaving the Soul",
    tagline: "Phase 4: Imperial Zardozi Embroidery",
    desc: "Artisans hand-embroider the chalk outline with gold-plated spring coils (dabka), sequins, and freshwater pearls. This hand-stitching injects dimensional life and sparkles onto the crimson fabric.",
    instructions: "Move your cursor over the gown to paint embroidery — watch zardozi coils and pearls appear.",
    icon: Hand,
    interactionType: 'hover' as const,
    details: [
      { label: "Embroidery style", value: "Dabka, Zardozi, and Moti (Pearl) handwork" },
      { label: "Time Commitment", value: "450+ hours of continuous hand-stitching" },
      { label: "Materials Set", value: "Metallic coils & certified freshwater pearls" }
    ]
  },
  {
    title: "The Finished Masterpiece",
    tagline: "Phase 5: The Draped Silhouette",
    desc: "The panels are hand-stitched, structural corsetry is inserted, and the gown is fully assembled. Suspended inside the palace atelier, it behaves as a living artwork—ready to capture the light and flow with every movement.",
    instructions: "Click & drag the fabric to feel its weight. Toggle the palace breeze to see it sway.",
    icon: Move,
    interactionType: 'drag' as const,
    details: [
      { label: "Finished Weight", value: "approx. 12 Kilograms" },
      { label: "Sanitization", value: "120°C Professional Steam sanitization" },
      { label: "Atelier Fitting", value: "White-glove private suite delivery" }
    ]
  }
];

export default function CoutureMetamorphosis() {
  const [activePhase, setActivePhase] = useState(0);
  const [loomProgress, setLoomProgress] = useState(0);
  const [chalkProgress, setChalkProgress] = useState(0);
  const [embroideryProgress, setEmbroideryProgress] = useState(0);
  const [windActive, setWindActive] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showOnboarding, setShowOnboarding] = useState(true);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [hasStartedViewing, setHasStartedViewing] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  // Start auto-playing only when the section is in view
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasStartedViewing) {
          setHasStartedViewing(true);
          setActivePhase(0);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasStartedViewing]);

  // Auto-switch phases
  useEffect(() => {
    if (!isAutoPlaying || hasInteracted || !hasStartedViewing) return;

    const interval = setInterval(() => {
      setActivePhase((prev) => {
        if (prev >= 4) {
          setIsAutoPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 4500);

    return () => clearInterval(interval);
  }, [isAutoPlaying, hasInteracted, hasStartedViewing]);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: -100, y: -100, lastX: -100, lastY: -100, isDown: false, speed: 0, lastWeaveX: -999, lastWeaveY: -999 });
  const animRef = useRef<number>(0);
  const texRef = useRef<HTMLImageElement | null>(null);
  const onboardingTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ─── Simulation Data Structures ───
  
  // Phase 0: Threads
  const p1Threads = useRef<ThreadNode[][]>([]);
  
  // Phase 1: Loom Weaving
  const p2WarpLines = useRef<{ x: number; progress: number; targetY: number }[]>([]);
  const p2WeftLines = useRef<{ y: number; progress: number; targetX: number }[]>([]);
  
  // Phase 2: Chalk Blueprint Points
  const p3TemplatePoints = useRef<{ x: number; y: number; marked: boolean }[]>([]);
  const p3ChalkDust = useRef<DustParticle[]>([]);
  
  // Phase 3: Embroidery Target Sites
  const p4EmbroiderySites = useRef<EmbroiderySite[]>([]);
  
  // Phase 4: Cloth physics
  const p5Particles = useRef<Particle[]>([]);
  const p5Constraints = useRef<Constraint[]>([]);
  const p5Cols = useRef(50);
  const p5Rows = useRef(40);
  const p5Embellishments = useRef<{ x: number; y: number; type: 'zardozi'|'pearl'|'sequin'; angle: number; size: number }[]>([]);

  // General Sparkles
  const generalParticles = useRef<DustParticle[]>([]);

  // Load fabric texture once on mount
  useEffect(() => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      texRef.current = img;
    };
    img.src = '/images/indian_bridal_fabric_detail_1783245580266.png';
  }, []);

  // Auto-dismiss onboarding after first interaction or 6 seconds
  useEffect(() => {
    if (showOnboarding) {
      onboardingTimerRef.current = setTimeout(() => {
        setShowOnboarding(false);
      }, 6000);
    }
    return () => {
      if (onboardingTimerRef.current) clearTimeout(onboardingTimerRef.current);
    };
  }, [showOnboarding, activePhase]);

  // Reset onboarding when phase changes
  useEffect(() => {
    setShowOnboarding(true);
    setHasInteracted(false);
  }, [activePhase]);

  // ─── Sound Play Wrapper ───
  const triggerSound = useCallback((frequency: number, type: 'sine' | 'triangle' | 'sawtooth' = 'sine', volume = 0.02, decay = 1.5) => {
    // Sound effects are disabled as per music functionality removal
  }, []);

  // ─── Initialize States for each Phase ───
  // CRITICAL FIX: phase parameter is now 0-indexed to match activePhase
  const initPhaseData = useCallback((phase: number, w: number, h: number) => {
    if (w === 0 || h === 0) return;

    if (phase === 0) {
      // Phase 1: 12 vertical strands of golden thread
      const threadCount = 12;
      const spacingX = w / (threadCount + 1);
      const nodesPerThread = 25;
      const spacingY = h / (nodesPerThread - 1);
      
      const tempThreads: ThreadNode[][] = [];
      for (let t = 0; t < threadCount; t++) {
        const threadNodes: ThreadNode[] = [];
        const posX = spacingX * (t + 1);
        for (let n = 0; n < nodesPerThread; n++) {
          const y = n * spacingY;
          threadNodes.push({
            x: posX,
            y: y,
            vy: 0,
            targetY: y
          });
        }
        tempThreads.push(threadNodes);
      }
      p1Threads.current = tempThreads;
    } 
    else if (phase === 1) {
      // Phase 2: Handloom setup
      p2WarpLines.current = [];
      p2WeftLines.current = [];
      mouseRef.current.lastWeaveX = -999;
      mouseRef.current.lastWeaveY = -999;
      setLoomProgress(0);
    } 
    else if (phase === 2) {
      // Phase 3: Generate blueprint tracing points along the gown silhouette
      const points: { x: number; y: number; marked: boolean }[] = [];
      const cx = w / 2;
      const yMin = h * 0.14;
      const yMax = h * 0.86;
      const steps = 120;

      for (let i = 0; i <= steps; i++) {
        const y = yMin + (yMax - yMin) * (i / steps);
        const halfW = getDressHalfWidth(y, w, h);

        // Left outline point
        points.push({ x: cx - halfW, y, marked: false });
        // Right outline point
        points.push({ x: cx + halfW, y, marked: false });
        
        // Add neck curves & bottom hem curves
        if (i === 0) {
          for (let nx = -halfW; nx <= halfW; nx += 10) {
            points.push({ x: cx + nx, y: yMin + Math.sin((nx/halfW)*Math.PI)*12, marked: false });
          }
        }
        if (i === steps) {
          for (let hx = -halfW; hx <= halfW; hx += 12) {
            points.push({ x: cx + hx, y: yMax - Math.cos((hx/halfW)*(Math.PI/2))*20, marked: false });
          }
        }
      }
      p3TemplatePoints.current = points;
      p3ChalkDust.current = [];
      setChalkProgress(0);
    } 
    else if (phase === 3) {
      // Phase 4: Generate target embroidery sites inside the dress silhouette
      const sites: EmbroiderySite[] = [];
      const density = 250;
      const wPad = w * 0.4;
      const hPad = h * 0.8;
      
      const types: ('zardozi' | 'pearl' | 'sequin')[] = ['zardozi', 'pearl', 'sequin'];

      for (let i = 0; i < density; i++) {
        const rx = w/2 + (Math.random() - 0.5) * wPad * 1.8;
        const ry = h * 0.15 + Math.random() * hPad * 0.85;
        
        if (isPointInGown(rx, ry, w, h)) {
          sites.push({
            x: rx,
            y: ry,
            type: types[Math.floor(Math.random() * types.length)],
            embroidered: false,
            scale: 0,
            angle: Math.random() * Math.PI * 2
          });
        }
      }
      p4EmbroiderySites.current = sites;
      setEmbroideryProgress(0);
    } 
    else if (phase === 4) {
      // Phase 5: Dress-shaped cloth physics
      const cols = p5Cols.current;
      const rows = p5Rows.current;
      const yTop = h * 0.14;
      const yHem = h * 0.86;
      const clothH = yHem - yTop;
      const spacingY = clothH / (rows - 1);

      const particles: Particle[] = [];
      const constraints: Constraint[] = [];

      const cx = w / 2;

      // Create particles mapped to the dress silhouette
      for (let row = 0; row < rows; row++) {
        const y = yTop + row * spacingY;
        const halfW = getDressHalfWidth(y, w, h);
        // Spread cols across the dress width at this y
        const dressW = halfW * 2;
        const spacingX = dressW > 0 ? dressW / (cols - 1) : 0;
        const startX = cx - halfW;

        for (let col = 0; col < cols; col++) {
          const x = dressW > 0 ? startX + col * spacingX : cx;
          const inGown = halfW > 0;

          // Pin the top 2 rows (hanger/shoulders)
          const pinned = row < 2 && inGown;

          particles.push({
            x,
            y,
            oldX: x,
            oldY: y,
            pinned,
            inGown,
            u: col / (cols - 1),
            v: row / (rows - 1),
            restX: x,
            restY: y
          });
        }
      }

      // Add structural constraints
      for (let row = 0; row < rows; row++) {
        for (let col = 0; col < cols; col++) {
          const i = row * cols + col;
          const p1 = particles[i];
          // Horizontal constraints (within same row)
          if (col < cols - 1) {
            const p2 = particles[i + 1];
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const restLen = Math.sqrt(dx * dx + dy * dy);
            if (p1.inGown && p2.inGown && restLen > 0) {
              constraints.push({ p1: i, p2: i + 1, restLength: restLen });
            }
          }
          // Vertical constraints (between rows)
          if (row < rows - 1) {
            const p2 = particles[i + cols];
            const dx = p2.x - p1.x;
            const dy = p2.y - p1.y;
            const restLen = Math.sqrt(dx * dx + dy * dy);
            if (p1.inGown && p2.inGown && restLen > 0) {
              constraints.push({ p1: i, p2: i + cols, restLength: restLen });
            }
          }
          // Diagonal constraints for structural rigidity in bodice
          if (col < cols - 1 && row < rows - 1) {
            const pDiag = particles[i + cols + 1];
            const dx = pDiag.x - p1.x;
            const dy = pDiag.y - p1.y;
            const restLen = Math.sqrt(dx * dx + dy * dy);
            if (p1.inGown && pDiag.inGown && restLen > 0 && row < rows * 0.4) {
              constraints.push({ p1: i, p2: i + cols + 1, restLength: restLen });
            }
          }
        }
      }

      // Generate embellishments scattered on the dress
      const embellishments: { x: number; y: number; type: 'zardozi'|'pearl'|'sequin'; angle: number; size: number }[] = [];
      for (let i = 0; i < 180; i++) {
        const ry = yTop + Math.random() * clothH;
        const hw = getDressHalfWidth(ry, w, h);
        if (hw <= 0) continue;
        const rx = cx + (Math.random() - 0.5) * hw * 1.8;
        if (!isPointInGown(rx, ry, w, h)) continue;
        const types: ('zardozi'|'pearl'|'sequin')[] = ['zardozi', 'pearl', 'sequin'];
        // More pearls in bodice, more zardozi in skirt
        const typeIdx = ry < h * 0.38 ? (Math.random() < 0.5 ? 1 : 0) : Math.floor(Math.random() * 3);
        embellishments.push({
          x: rx,
          y: ry,
          type: types[typeIdx],
          angle: Math.random() * Math.PI * 2,
          size: 0.6 + Math.random() * 0.8
        });
      }
      p5Embellishments.current = embellishments;

      p5Particles.current = particles;
      p5Constraints.current = constraints;
    }
  }, []);

  // ─── Setup and Canvas resize listener ───
  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const setup = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = rect.width;
      const h = rect.height;
      
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      const ctx = canvas.getContext('2d');
      if (ctx) {
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }

      initPhaseData(activePhase, w, h);
    };

    setup();
    window.addEventListener('resize', setup);
    return () => window.removeEventListener('resize', setup);
  }, [activePhase, initPhaseData]);

  // ─── Simulation and Drawing Main Loop ───
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const loop = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;
      if (w === 0 || h === 0) {
        animRef.current = requestAnimationFrame(loop);
        return;
      }

      // Clear screen with rich dark royal wine tone
      ctx.fillStyle = '#210811';
      ctx.fillRect(0, 0, w, h);

      // Draw subtle background grid/guides
      ctx.strokeStyle = 'rgba(198, 140, 152, 0.03)';
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
      }

      // Mouse speed calculation
      const dx = mouseRef.current.x - mouseRef.current.lastX;
      const dy = mouseRef.current.y - mouseRef.current.lastY;
      mouseRef.current.speed = Math.sqrt(dx * dx + dy * dy);
      mouseRef.current.lastX = mouseRef.current.x;
      mouseRef.current.lastY = mouseRef.current.y;

      // Update general glitter sparkles
      generalParticles.current = generalParticles.current.filter((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.05; // soft gravity
        p.alpha -= 0.015;
        p.life -= 1;
        
        ctx.save();
        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
        
        return p.life > 0 && p.alpha > 0;
      });

      // ─── EXECUTE ACTIVE PHASE LOGIC ───

      if (activePhase === 0) {
        // ─── PHASE 1: Golden Thread (Spinning) ───
        const threads = p1Threads.current;
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;

        threads.forEach((thread, tIdx) => {
          const tLen = thread.length;
          
          // Apply physics to string nodes
          for (let i = 1; i < tLen - 1; i++) {
            const node = thread[i];
            
            // Spring force pulling node back to its rest position
            const springForce = (node.targetY - node.y) * 0.08;
            
            // Shear forces from neighbor nodes
            const neighborForce = ((thread[i-1].y - node.y) + (thread[i+1].y - node.y)) * 0.12;
            
            // Apply damping & update
            node.vy = (node.vy + springForce + neighborForce) * 0.92;
            node.y += node.vy;

            // Mouse pluck collision — works on hover (no click required)
            const dist = Math.abs(mx - node.x);
            if (dist < 40 && my > node.y - 20 && my < node.y + 20) {
              const speed = mouseRef.current.speed;
              if (speed > 0.5) {
                // Apply a pluck force
                const force = (mx - node.x) * 0.5 * Math.min(2.0, speed * 0.15);
                node.vy += force;
                node.y += force;
                
                if (!hasInteracted) {
                  setHasInteracted(true);
                  setShowOnboarding(false);
                }
                
                // Sound trigger
                if (Math.abs(node.vy) > 8 && Math.random() < 0.06) {
                  const pentatonic = [130.81, 146.83, 164.81, 196.00, 220.00, 261.63, 293.66, 329.63, 392.00, 440.00];
                  const idx = Math.floor((node.y / h) * pentatonic.length);
                  const freq = pentatonic[Math.min(pentatonic.length - 1, Math.max(0, idx))];
                  triggerSound(freq, 'sine', 0.02, 1.2);
                  
                  // Spawn metallic sparkles
                  for (let s = 0; s < 5; s++) {
                    generalParticles.current.push({
                      x: node.x,
                      y: node.y,
                      vx: (Math.random() - 0.5) * 4,
                      vy: (Math.random() - 0.5) * 4,
                      alpha: 1,
                      color: 'rgba(235, 180, 110, 0.9)',
                      size: Math.random() * 2 + 1,
                      life: 40 + Math.random() * 20
                    });
                  }
                }
              }
            }
          }

          // Draw thread line using Bezier Curves for supreme smoothness
          ctx.beginPath();
          ctx.moveTo(thread[0].x, thread[0].y);
          for (let i = 1; i < tLen - 1; i++) {
            const xc = (thread[i].x + thread[i + 1].x) / 2;
            const yc = (thread[i].y + thread[i + 1].y) / 2;
            ctx.quadraticCurveTo(thread[i].x, thread[i].y, xc, yc);
          }
          ctx.lineTo(thread[tLen - 1].x, thread[tLen - 1].y);
          
          // Core thread (rich golden color)
          // Add a glow effect based on mouse distance
          const distToMouse = Math.abs(mx - thread[Math.floor(tLen/2)].x);
          const isHovered = distToMouse < 60 && my > 0;
          
          if (isHovered) {
            ctx.strokeStyle = '#fff0c2';
            ctx.lineWidth = 2.5;
            ctx.shadowBlur = 20;
            ctx.shadowColor = 'rgba(255, 230, 150, 0.9)';
          } else {
            ctx.strokeStyle = '#dfb56c';
            ctx.lineWidth = 1.8;
            ctx.shadowBlur = 12;
            ctx.shadowColor = 'rgba(223, 181, 108, 0.7)';
          }
          ctx.stroke();
          ctx.shadowBlur = 0; // reset shadow
        });

        // Draw subtle cursor glow for thread interaction
        if (mx > 0 && my > 0) {
          const gradient = ctx.createRadialGradient(mx, my, 0, mx, my, 50);
          gradient.addColorStop(0, 'rgba(223, 181, 108, 0.15)');
          gradient.addColorStop(1, 'rgba(223, 181, 108, 0)');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(mx, my, 50, 0, Math.PI * 2);
          ctx.fill();
        }
      } 
      else if (activePhase === 1) {
        // ─── PHASE 2: Weaving the Brocade (Weaving loom) ───
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        // User moves mouse to weave (hover instead of drag)
        if (mx > 0 && my > 0) {
          const limit = 80;
          const distToLastWarp = Math.abs(mx - mouseRef.current.lastWeaveX);
          const distToLastWeft = Math.abs(my - mouseRef.current.lastWeaveY);
          
          if (distToLastWarp > 15 && p2WarpLines.current.length < limit) {
            p2WarpLines.current.push({ x: mx, progress: 0, targetY: h });
            mouseRef.current.lastWeaveX = mx;
            triggerSound(200 + Math.random() * 300, 'triangle', 0.005, 0.3);
            if (!hasInteracted) {
              setHasInteracted(true);
              setShowOnboarding(false);
            }
          }
          if (distToLastWeft > 15 && p2WeftLines.current.length < limit) {
            p2WeftLines.current.push({ y: my, progress: 0, targetX: w });
            mouseRef.current.lastWeaveY = my;
            triggerSound(180 + Math.random() * 250, 'triangle', 0.005, 0.3);
          }
        }

        // Draw warp vertical lines
        p2WarpLines.current.forEach((line) => {
          if (line.progress < 1) line.progress += 0.08;
          const currY = h * line.progress;

          ctx.beginPath();
          ctx.moveTo(line.x, 0);
          ctx.lineTo(line.x, currY);
          ctx.strokeStyle = 'rgba(223, 181, 108, 0.35)'; // gold
          ctx.lineWidth = 1.2;
          ctx.stroke();
        });

        // Draw weft horizontal lines
        p2WeftLines.current.forEach((line) => {
          if (line.progress < 1) line.progress += 0.08;
          const currX = w * line.progress;

          ctx.beginPath();
          ctx.moveTo(0, line.y);
          ctx.lineTo(currX, line.y);
          ctx.strokeStyle = 'rgba(184, 74, 91, 0.45)'; // crimson red silk thread
          ctx.lineWidth = 1.5;
          ctx.stroke();
        });

        // Render intersections as tiny golden diamond knots
        p2WarpLines.current.forEach((vl) => {
          p2WeftLines.current.forEach((hl) => {
            const ix = vl.x;
            const iy = hl.y;
            if (vl.progress >= 0.95 && hl.progress >= 0.95) {
              ctx.fillStyle = 'rgba(235, 180, 110, 0.75)';
              ctx.beginPath();
              ctx.arc(ix, iy, 1.2, 0, Math.PI * 2);
              ctx.fill();
            }
          });
        });

        // Calculate progress percentage
        const totalReq = 60;
        const currentCount = p2WarpLines.current.length + p2WeftLines.current.length;
        const progress = Math.min(100, Math.floor((currentCount / totalReq) * 100));
        setLoomProgress(progress);

        // Blend in fabric texture as progress increases
        if (progress > 5 && texRef.current && texRef.current.complete) {
          ctx.save();
          ctx.globalAlpha = Math.min(0.85, (progress / 100) * 0.85);
          ctx.drawImage(texRef.current, 0, 0, w, h);
          ctx.restore();
        }

        // Draw loom crosshair guidelines
        if (mx > 0 && my > 0) {
          ctx.strokeStyle = 'rgba(223, 181, 108, 0.15)';
          ctx.lineWidth = 1.5;
          ctx.setLineDash([8, 12]);
          ctx.beginPath();
          ctx.moveTo(mx, 0); ctx.lineTo(mx, h);
          ctx.moveTo(0, my); ctx.lineTo(w, my);
          ctx.stroke();
          ctx.setLineDash([]); // reset
        }
      } 
      else if (activePhase === 2) {
        // ─── PHASE 3: Sculpting the Line (Chalk marking) ───
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        const isDown = mouseRef.current.isDown;
        const points = p3TemplatePoints.current;

        // Render faint gown outline template (dotted guide)
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 1;
        ctx.setLineDash([5, 8]);
        
        ctx.beginPath();
        drawGownOutlinePath(ctx, w, h);
        ctx.stroke();
        ctx.setLineDash([]); // reset

        // Collision detection for drawing chalk line
        if (isDown && mx > 0 && my > 0) {
          let newlyMarked = false;
          points.forEach((p) => {
            if (!p.marked) {
              const pdx = mx - p.x;
              const pdy = my - p.y;
              const dist = Math.sqrt(pdx * pdx + pdy * pdy);
              if (dist < 30) {
                p.marked = true;
                newlyMarked = true;
                
                if (!hasInteracted) {
                  setHasInteracted(true);
                  setShowOnboarding(false);
                }
                
                // Spawn chalk dust particles
                for (let d = 0; d < 3; d++) {
                  p3ChalkDust.current.push({
                    x: p.x,
                    y: p.y,
                    vx: (Math.random() - 0.5) * 1.5,
                    vy: Math.random() * 2 + 0.5,
                    alpha: 1.0,
                    color: 'rgba(250, 240, 243, 0.8)',
                    size: Math.random() * 2.5 + 0.5,
                    life: 50 + Math.random() * 30
                  });
                }
              }
            }
          });

          if (newlyMarked) {
            triggerSound(400 + Math.random() * 600, 'sine', 0.003, 0.1);
          }
        }

        // Draw marked solid chalk lines
        ctx.fillStyle = 'rgba(250, 230, 234, 0.9)';
        ctx.shadowBlur = 8;
        ctx.shadowColor = 'rgba(250, 230, 234, 0.6)';
        points.forEach((p) => {
          if (p.marked) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
            ctx.fill();
          }
        });
        ctx.shadowBlur = 0; // reset

        // Draw chalk dust particles
        p3ChalkDust.current = p3ChalkDust.current.filter((dp) => {
          dp.x += dp.vx;
          dp.y += dp.vy;
          dp.alpha -= 0.02;
          dp.life -= 1;

          ctx.fillStyle = `rgba(250, 240, 243, ${Math.max(0, dp.alpha)})`;
          ctx.beginPath();
          ctx.arc(dp.x, dp.y, dp.size, 0, Math.PI * 2);
          ctx.fill();

          return dp.life > 0 && dp.alpha > 0;
        });

        // Calculate progress percentage
        const markedCount = points.filter(p => p.marked).length;
        const chalkProg = Math.min(100, Math.floor((markedCount / Math.max(1, points.length)) * 100));
        setChalkProgress(chalkProg);

        // Render chalk tool indicator
        if (isDown && mx > 0 && my > 0) {
          ctx.strokeStyle = 'rgba(255,255,255,0.4)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(mx, my, 30, 0, Math.PI * 2);
          ctx.stroke();
        }
      } 
      else if (activePhase === 3) {
        // ─── PHASE 4: Weaving the Soul (Zardozi Embroidery) ───
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        const sites = p4EmbroiderySites.current;

        // Hover over stencil sites to paint embroidery (no click needed)
        let siteEmbroideredThisFrame = false;
        if (mx > 0 && my > 0) {
          sites.forEach((site) => {
            if (!site.embroidered) {
              const sdx = mx - site.x;
              const sdy = my - site.y;
              const dist = Math.sqrt(sdx*sdx + sdy*sdy);
              if (dist < 35) {
                site.embroidered = true;
                siteEmbroideredThisFrame = true;
                
                if (!hasInteracted) {
                  setHasInteracted(true);
                  setShowOnboarding(false);
                }
                
                // Spawn shiny golden sparkles
                for (let s = 0; s < 4; s++) {
                  generalParticles.current.push({
                    x: site.x,
                    y: site.y,
                    vx: (Math.random() - 0.5) * 3,
                    vy: (Math.random() - 0.5) * 3,
                    alpha: 1,
                    color: site.type === 'pearl' ? 'rgba(255, 230, 235, 0.95)' : 'rgba(223, 181, 108, 0.95)',
                    size: Math.random() * 2 + 1,
                    life: 30 + Math.random() * 20
                  });
                }
              }
            }
          });
        }

        if (siteEmbroideredThisFrame) {
          triggerSound(600 + Math.random() * 700, 'sine', 0.008, 0.4);
        }

        // Draw dress background fabric
        ctx.save();
        ctx.beginPath();
        drawGownOutlinePath(ctx, w, h);
        ctx.clip();
        
        if (texRef.current && texRef.current.complete) {
          ctx.globalAlpha = 0.55;
          ctx.drawImage(texRef.current, 0, 0, w, h);
        }

        // Render embroidery elements that are active
        sites.forEach((site, i) => {
          if (!site.embroidered) return;
          
          if (site.scale < 1.0) site.scale += 0.06;

          ctx.save();
          ctx.translate(site.x, site.y);
          ctx.scale(site.scale, site.scale);
          ctx.rotate(site.angle);

          if (site.type === 'zardozi') {
            ctx.strokeStyle = '#e0b870';
            ctx.lineWidth = 1.5;
            ctx.beginPath();
            
            // Generate different patterns based on index
            const patternType = i % 3;
            
            if (patternType === 0) {
              // Classic Spiral
              let radius = 0.5;
              ctx.moveTo(0, 0);
              for (let a = 0; a < Math.PI * 4; a += 0.2) {
                radius += 0.35;
                const px = Math.cos(a) * radius;
                const py = Math.sin(a) * radius;
                ctx.lineTo(px, py);
              }
            } else if (patternType === 1) {
              // Flower
              for (let a = 0; a < Math.PI * 2; a += Math.PI / 4) {
                ctx.moveTo(0, 0);
                const r = 6;
                ctx.quadraticCurveTo(Math.cos(a - 0.3)*r, Math.sin(a - 0.3)*r, Math.cos(a)*r*1.5, Math.sin(a)*r*1.5);
                ctx.quadraticCurveTo(Math.cos(a + 0.3)*r, Math.sin(a + 0.3)*r, 0, 0);
              }
            } else {
              // Diamond Leaf
              ctx.moveTo(0, -8);
              ctx.lineTo(4, 0);
              ctx.lineTo(0, 8);
              ctx.lineTo(-4, 0);
              ctx.closePath();
              ctx.moveTo(0, -8);
              ctx.lineTo(0, 8);
            }
            ctx.stroke();
          } 
          else if (site.type === 'pearl') {
            const radGrad = ctx.createRadialGradient(-1.2, -1.2, 0.2, 0, 0, 4.5);
            radGrad.addColorStop(0, '#ffffff');
            radGrad.addColorStop(0.3, '#fce8eb');
            radGrad.addColorStop(1, '#cb9aa3');
            ctx.fillStyle = radGrad;
            ctx.beginPath();
            ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
            ctx.fill();
          } 
          else {
            ctx.fillStyle = '#dfb56c';
            ctx.strokeStyle = '#ae843c';
            ctx.lineWidth = 0.5;
            ctx.beginPath();
            const sides = 8;
            const r = 4.0;
            for (let s = 0; s <= sides; s++) {
              const a = (s / sides) * Math.PI * 2;
              const px = Math.cos(a) * r;
              const py = Math.sin(a) * r;
              if (s === 0) ctx.moveTo(px, py);
              else ctx.lineTo(px, py);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            
            ctx.fillStyle = '#210811';
            ctx.beginPath();
            ctx.arc(0, 0, 0.9, 0, Math.PI*2);
            ctx.fill();
          }
          ctx.restore();
        });
        
        ctx.restore(); // End clipping mask for embroidery

        // Draw stenciled sketch lines on top
        ctx.strokeStyle = 'rgba(250, 230, 234, 0.25)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        drawGownOutlinePath(ctx, w, h);
        ctx.stroke();

        // Cursor glow for embroidery
        if (mx > 0 && my > 0) {
          const gradient = ctx.createRadialGradient(mx, my, 0, mx, my, 40);
          gradient.addColorStop(0, 'rgba(224, 184, 112, 0.12)');
          gradient.addColorStop(1, 'rgba(224, 184, 112, 0)');
          ctx.fillStyle = gradient;
          ctx.beginPath();
          ctx.arc(mx, my, 40, 0, Math.PI * 2);
          ctx.fill();
        }

        // Calculate progress percentage
        const embroideredCount = sites.filter(s => s.embroidered).length;
        const embProg = Math.min(100, Math.floor((embroideredCount / Math.max(1, sites.length)) * 100));
        setEmbroideryProgress(embProg);
      } 
      else if (activePhase === 4) {
        // ─── PHASE 5: The Finished Masterpiece (Rich draped dress) ───
        const particles = p5Particles.current;
        const constraints = p5Constraints.current;
        const cols = p5Cols.current;
        const rows = p5Rows.current;
        const mx = mouseRef.current.x;
        const my = mouseRef.current.y;
        const isDown = mouseRef.current.isDown;
        const time = performance.now() * 0.001;

        // Draw a subtle hanger at the top
        const hangerCx = w / 2;
        const hangerY = h * 0.06;
        ctx.strokeStyle = 'rgba(224, 184, 112, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(hangerCx, hangerY - 12);
        ctx.lineTo(hangerCx, hangerY);
        ctx.moveTo(hangerCx - w * 0.12, hangerY + 18);
        ctx.quadraticCurveTo(hangerCx - w * 0.12, hangerY, hangerCx, hangerY);
        ctx.quadraticCurveTo(hangerCx + w * 0.12, hangerY, hangerCx + w * 0.12, hangerY + 18);
        ctx.stroke();
        // Hook
        ctx.beginPath();
        ctx.arc(hangerCx, hangerY - 16, 5, Math.PI, 0);
        ctx.stroke();

        // Wind force simulation
        let windForceX = 0;
        if (windActive) {
          windForceX = Math.sin(time * 1.8) * 0.22 + Math.sin(time * 4.1) * 0.06 + 0.12;
        }

        // 1. Simulate Particles
        particles.forEach((p) => {
          if (p.pinned || !p.inGown) return;

          const vx = (p.x - p.oldX) * 0.985;
          const vy = (p.y - p.oldY) * 0.985;
          
          p.oldX = p.x;
          p.oldY = p.y;

          // Apply wind (stronger on skirt)
          const windInfluence = Math.max(0, (p.v - 0.3) * 1.5);
          
          // Add a strong restoring force to its original rest position to prevent the dress from collapsing into a line
          const restoreForceX = (p.restX - p.x) * 0.15;
          const restoreForceY = (p.restY - p.y) * 0.15;

          p.x += vx + windForceX * windInfluence + restoreForceX;
          p.y += vy + 0.22 + restoreForceY;

          // Interactive mouse drag
          if (isDown && mx > 0 && my > 0) {
            const pdx = p.x - mx;
            const pdy = p.y - my;
            const dist = Math.sqrt(pdx*pdx + pdy*pdy);
            if (dist < 55 && dist > 0) {
              const force = (55 - dist) / 55;
              p.x += (pdx / dist) * force * 4.5;
              p.y += (pdy / dist) * force * 4.5;
              
              if (!hasInteracted) {
                setHasInteracted(true);
                setShowOnboarding(false);
              }
              
              if (Math.random() < 0.01) {
                // sound removed
              }
            }
          }
        });

        // 2. Solve Constraints (more iterations for stability)
        const iterations = 8;
        for (let iter = 0; iter < iterations; iter++) {
          constraints.forEach((c) => {
            const p1 = particles[c.p1];
            const p2 = particles[c.p2];
            if (!p1 || !p2) return;
            
            const cdx = p2.x - p1.x;
            const cdy = p2.y - p1.y;
            const dist = Math.sqrt(cdx*cdx + cdy*cdy);
            if (dist < 0.01) return;
            
            const diff = (dist - c.restLength) / dist * 0.45;
            const ox = cdx * diff;
            const oy = cdy * diff;

            if (!p1.pinned) { p1.x += ox; p1.y += oy; }
            if (!p2.pinned) { p2.x -= ox; p2.y -= oy; }
          });
        }

        // 3. Render the dress fabric
        // Build a smooth dress outline path from edge particles
        const leftEdge: { x: number; y: number }[] = [];
        const rightEdge: { x: number; y: number }[] = [];
        
        for (let row = 0; row < rows; row++) {
          let leftMost: Particle | null = null;
          let rightMost: Particle | null = null;
          for (let col = 0; col < cols; col++) {
            const p = particles[row * cols + col];
            if (p.inGown) {
              if (!leftMost) leftMost = p;
              rightMost = p;
            }
          }
          if (leftMost) leftEdge.push({ x: leftMost.x, y: leftMost.y });
          if (rightMost) rightEdge.push({ x: rightMost.x, y: rightMost.y });
        }

        // Fill dress with rich fabric
        if (leftEdge.length > 2 && rightEdge.length > 2) {
          ctx.save();

          // Build dress silhouette path
          ctx.beginPath();
          ctx.moveTo(leftEdge[0].x, leftEdge[0].y);
          for (let i = 1; i < leftEdge.length; i++) {
            const prev = leftEdge[i - 1];
            const curr = leftEdge[i];
            const cpx = (prev.x + curr.x) / 2;
            const cpy = (prev.y + curr.y) / 2;
            ctx.quadraticCurveTo(prev.x, prev.y, cpx, cpy);
          }
          ctx.lineTo(leftEdge[leftEdge.length - 1].x, leftEdge[leftEdge.length - 1].y);
          // Bottom hem
          ctx.lineTo(rightEdge[rightEdge.length - 1].x, rightEdge[rightEdge.length - 1].y);
          // Right edge (going up)
          for (let i = rightEdge.length - 2; i >= 0; i--) {
            const prev = rightEdge[i + 1];
            const curr = rightEdge[i];
            const cpx = (prev.x + curr.x) / 2;
            const cpy = (prev.y + curr.y) / 2;
            ctx.quadraticCurveTo(prev.x, prev.y, cpx, cpy);
          }
          ctx.closePath();

          // Rich crimson+maroon fabric gradient fill
          const fabricGrad = ctx.createLinearGradient(w/2, leftEdge[0].y, w/2, leftEdge[leftEdge.length-1].y);
          fabricGrad.addColorStop(0, '#8B2040');    // deep crimson bodice
          fabricGrad.addColorStop(0.25, '#A03050');  // rich rose
          fabricGrad.addColorStop(0.4, '#7A1835');   // dark waist
          fabricGrad.addColorStop(0.5, '#8B2545');   // hip
          fabricGrad.addColorStop(0.75, '#9C3055');   // mid skirt
          fabricGrad.addColorStop(1, '#6A1228');     // deep hem
          ctx.fillStyle = fabricGrad;
          ctx.fill();

          // Overlay fabric texture if loaded
          if (texRef.current && texRef.current.complete) {
            ctx.globalCompositeOperation = 'overlay';
            ctx.globalAlpha = 0.4;
            ctx.drawImage(texRef.current, 
              leftEdge[0].x - 20, leftEdge[0].y, 
              rightEdge[0].x - leftEdge[0].x + 40, 
              leftEdge[leftEdge.length-1].y - leftEdge[0].y);
            ctx.globalCompositeOperation = 'source-over';
            ctx.globalAlpha = 1;
          }

          ctx.restore();

          // 4. Add cloth fold shading from particle positions
          for (let row = 0; row < rows - 1; row++) {
            for (let col = 0; col < cols - 1; col++) {
              const i1 = row * cols + col;
              const i2 = i1 + 1;
              const i3 = i1 + cols;
              const p1 = particles[i1];
              const p2 = particles[i2];
              const p3 = particles[i3];

              if (!p1.inGown || !p2.inGown || !p3.inGown) continue;

              // Normal-based shading for cloth folds
              const ax = p2.x - p1.x, ay = p2.y - p1.y;
              const bx = p3.x - p1.x, by = p3.y - p1.y;
              const cross = ax * by - ay * bx;
              const normalShade = cross * 0.0004;

              if (Math.abs(normalShade) > 0.03) {
                const midX = (p1.x + p2.x + p3.x) / 3;
                const midY = (p1.y + p2.y + p3.y) / 3;
                
                if (normalShade > 0) {
                  // Highlight (light catching the fold)
                  ctx.fillStyle = `rgba(255, 200, 180, ${Math.min(0.12, normalShade * 0.5)})`;
                } else {
                  // Shadow (fold crease)
                  ctx.fillStyle = `rgba(30, 5, 15, ${Math.min(0.2, Math.abs(normalShade) * 0.6)})`;
                }
                ctx.beginPath();
                ctx.moveTo(p1.x, p1.y);
                ctx.lineTo(p2.x, p2.y);
                ctx.lineTo(p3.x, p3.y);
                ctx.closePath();
                ctx.fill();
              }
            }
          }

          // 5. Bodice structure lines (horizontal seams)
          ctx.save();
          ctx.strokeStyle = 'rgba(224, 184, 112, 0.08)';
          ctx.lineWidth = 0.5;
          const seamsAtV = [0.15, 0.25, 0.35]; // bodice seam positions
          seamsAtV.forEach(sv => {
            const seamRow = Math.floor(sv * (rows - 1));
            if (seamRow >= rows) return;
            ctx.beginPath();
            let started = false;
            for (let col = 0; col < cols; col++) {
              const p = particles[seamRow * cols + col];
              if (p.inGown) {
                if (!started) { ctx.moveTo(p.x, p.y); started = true; }
                else ctx.lineTo(p.x, p.y);
              }
            }
            ctx.stroke();
          });
          ctx.restore();

          // 6. Vertical center seam
          ctx.save();
          ctx.strokeStyle = 'rgba(224, 184, 112, 0.06)';
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          const centerCol = Math.floor(cols / 2);
          let centerStarted = false;
          for (let row = 0; row < rows; row++) {
            const p = particles[row * cols + centerCol];
            if (p.inGown) {
              if (!centerStarted) { ctx.moveTo(p.x, p.y); centerStarted = true; }
              else ctx.lineTo(p.x, p.y);
            }
          }
          ctx.stroke();
          ctx.restore();

          // 7. Embellishments (zardozi, pearls, sequins)
          const embs = p5Embellishments.current;
          embs.forEach(emb => {
            // Map embellishment position to deformed cloth
            // Find closest particle to get deformed position
            const normY = (emb.y - (h * 0.14)) / (h * 0.72);
            const normX = (emb.x - w/2 + getDressHalfWidth(emb.y, w, h)) / (Math.max(1, getDressHalfWidth(emb.y, w, h) * 2));
            const pRow = Math.min(rows - 1, Math.max(0, Math.floor(normY * (rows - 1))));
            const pCol = Math.min(cols - 1, Math.max(0, Math.floor(normX * (cols - 1))));
            const nearP = particles[pRow * cols + pCol];
            if (!nearP || !nearP.inGown) return;
            
            // Offset from rest to deformed
            const offX = nearP.x - nearP.restX;
            const offY = nearP.y - nearP.restY;
            const ex = emb.x + offX;
            const ey = emb.y + offY;

            ctx.save();
            ctx.translate(ex, ey);
            ctx.rotate(emb.angle);
            ctx.scale(emb.size, emb.size);

            if (emb.type === 'zardozi') {
              // Gold spiral
              ctx.strokeStyle = 'rgba(224, 184, 112, 0.5)';
              ctx.lineWidth = 0.8;
              ctx.beginPath();
              let r = 0.3;
              ctx.moveTo(0, 0);
              for (let a = 0; a < Math.PI * 3; a += 0.3) {
                r += 0.25;
                ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
              }
              ctx.stroke();
            } else if (emb.type === 'pearl') {
              // Shimmering pearl
              const pg = ctx.createRadialGradient(-0.5, -0.5, 0.1, 0, 0, 3);
              pg.addColorStop(0, 'rgba(255, 255, 255, 0.8)');
              pg.addColorStop(0.4, 'rgba(252, 232, 235, 0.6)');
              pg.addColorStop(1, 'rgba(203, 154, 163, 0.3)');
              ctx.fillStyle = pg;
              ctx.beginPath();
              ctx.arc(0, 0, 3, 0, Math.PI * 2);
              ctx.fill();
            } else {
              // Sequin with glint
              ctx.fillStyle = `rgba(223, 181, 108, ${0.3 + Math.sin(time * 2 + emb.angle) * 0.15})`;
              ctx.beginPath();
              for (let s = 0; s <= 6; s++) {
                const a = (s / 6) * Math.PI * 2;
                const px = Math.cos(a) * 2.5;
                const py = Math.sin(a) * 2.5;
                if (s === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
              }
              ctx.closePath();
              ctx.fill();
            }
            ctx.restore();
          });

          // 8. Gold border outline with glow
          ctx.save();
          ctx.strokeStyle = '#e0b870';
          ctx.lineWidth = 1.8;
          ctx.shadowBlur = 10;
          ctx.shadowColor = 'rgba(224, 184, 112, 0.6)';
          
          ctx.beginPath();
          // Left edge (smooth curve)
          ctx.moveTo(leftEdge[0].x, leftEdge[0].y);
          for (let i = 1; i < leftEdge.length; i++) {
            const prev = leftEdge[i - 1];
            const curr = leftEdge[i];
            ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x)/2, (prev.y + curr.y)/2);
          }
          ctx.lineTo(leftEdge[leftEdge.length-1].x, leftEdge[leftEdge.length-1].y);
          
          // Bottom hem (smooth arc)
          const hemLast = leftEdge[leftEdge.length - 1];
          const hemRight = rightEdge[rightEdge.length - 1];
          const hemMidX = (hemLast.x + hemRight.x) / 2;
          const hemMidY = Math.max(hemLast.y, hemRight.y) + 8;
          ctx.quadraticCurveTo(hemMidX, hemMidY, hemRight.x, hemRight.y);
          
          // Right edge (smooth curve going up)
          for (let i = rightEdge.length - 2; i >= 0; i--) {
            const prev = rightEdge[i + 1];
            const curr = rightEdge[i];
            ctx.quadraticCurveTo(prev.x, prev.y, (prev.x + curr.x)/2, (prev.y + curr.y)/2);
          }
          
          // Sweetheart neckline curve at top
          const neckL = leftEdge[0];
          const neckR = rightEdge[0];
          const neckDip = 8;
          ctx.quadraticCurveTo(neckR.x, neckR.y, 
            (neckR.x + neckL.x)/2, Math.min(neckR.y, neckL.y) + neckDip);
          ctx.quadraticCurveTo(neckL.x, neckL.y, neckL.x, neckL.y);
          
          ctx.closePath();
          ctx.stroke();

          // Inner gold trim at neckline
          ctx.strokeStyle = 'rgba(224, 184, 112, 0.35)';
          ctx.lineWidth = 1;
          ctx.shadowBlur = 0;
          ctx.beginPath();
          const neckInset = 4;
          ctx.moveTo(neckL.x + neckInset, neckL.y + neckInset);
          ctx.quadraticCurveTo(
            (neckR.x + neckL.x)/2, Math.min(neckR.y, neckL.y) + neckDip + neckInset,
            neckR.x - neckInset, neckR.y + neckInset
          );
          ctx.stroke();

          // Waist sash/belt line
          const waistRow = Math.floor(0.33 * (rows - 1));
          ctx.strokeStyle = 'rgba(224, 184, 112, 0.4)';
          ctx.lineWidth = 2;
          ctx.shadowBlur = 4;
          ctx.shadowColor = 'rgba(224, 184, 112, 0.3)';
          ctx.beginPath();
          let sashStarted = false;
          for (let col = 0; col < cols; col++) {
            const p = particles[waistRow * cols + col];
            if (p.inGown) {
              if (!sashStarted) { ctx.moveTo(p.x, p.y); sashStarted = true; }
              else ctx.lineTo(p.x, p.y);
            }
          }
          ctx.stroke();
          ctx.shadowBlur = 0;
          
          ctx.restore();

          // 9. Ambient sparkle particles floating around the dress
          if (Math.random() < 0.15) {
            const sparkRow = Math.floor(Math.random() * rows);
            const sparkCol = Math.floor(Math.random() * cols);
            const sparkP = particles[sparkRow * cols + sparkCol];
            if (sparkP && sparkP.inGown) {
              generalParticles.current.push({
                x: sparkP.x + (Math.random() - 0.5) * 10,
                y: sparkP.y + (Math.random() - 0.5) * 10,
                vx: (Math.random() - 0.5) * 0.8,
                vy: -Math.random() * 1.5 - 0.3,
                alpha: 0.8,
                color: Math.random() < 0.5 ? 'rgba(224, 184, 112, 0.8)' : 'rgba(255, 220, 240, 0.7)',
                size: Math.random() * 1.5 + 0.5,
                life: 40 + Math.random() * 30
              });
            }
          }
        }
      }

      animRef.current = requestAnimationFrame(loop);
    };

    animRef.current = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animRef.current);
  }, [activePhase, windActive, triggerSound, hasInteracted]);

  // ─── Drawing helper functions ───

  function drawGownOutlinePath(ctx: CanvasRenderingContext2D, w: number, h: number) {
    const cx = w / 2;
    const yNeck = h * 0.10;
    const yHem  = h * 0.90;
    const steps = 80;
    
    // Left edge (top to bottom)
    for (let i = 0; i <= steps; i++) {
      const y = yNeck + (yHem - yNeck) * (i / steps);
      const halfW = getDressHalfWidth(y, w, h);
      if (halfW <= 0) continue;
      if (i === 0) ctx.moveTo(cx - halfW, y);
      else ctx.lineTo(cx - halfW, y);
    }
    // Right edge (bottom to top)
    for (let i = steps; i >= 0; i--) {
      const y = yNeck + (yHem - yNeck) * (i / steps);
      const halfW = getDressHalfWidth(y, w, h);
      if (halfW <= 0) continue;
      ctx.lineTo(cx + halfW, y);
    }
    ctx.closePath();
  }

  // Texture mapping affine triangle drawing routine
  function drawTexTriangle(
    ctx: CanvasRenderingContext2D, img: HTMLImageElement,
    x0: number, y0: number, x1: number, y1: number, x2: number, y2: number,
    u0: number, v0: number, u1: number, v1: number, u2: number, v2: number,
    shade: number
  ) {
    const iw = img.naturalWidth;
    const ih = img.naturalHeight;
    
    ctx.save();
    
    ctx.beginPath();
    ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.closePath();
    ctx.clip();

    const sx0 = u0 * iw, sy0 = v0 * ih;
    const sx1 = u1 * iw, sy1 = v1 * ih;
    const sx2 = u2 * iw, sy2 = v2 * ih;

    const denom = sx0 * (sy1 - sy2) + sx1 * (sy2 - sy0) + sx2 * (sy0 - sy1);
    if (Math.abs(denom) < 0.05) { ctx.restore(); return; }

    const m11 = -(sy0 * (x2 - x1) - sy1 * x2 + sy2 * x1 + (sy1 - sy2) * x0) / denom;
    const m12 = (sy0 * (y2 - y1) - sy1 * y2 + sy2 * y1 + (sy1 - sy2) * y0) / denom;
    const m21 = (sx0 * (x2 - x1) - sx1 * x2 + sx2 * x1 + (sx1 - sx2) * x0) / denom;
    const m22 = -(sx0 * (y2 - y1) - sx1 * y2 + sx2 * y1 + (sx1 - sx2) * y0) / denom;
    const tdx = (sx0 * (sy2 * x1 - sy1 * x2) + sy0 * (sx1 * x2 - sx2 * x1) + (sx2 * sy1 - sx1 * sy2) * x0) / denom;
    const tdy = (sx0 * (sy2 * y1 - sy1 * y2) + sy0 * (sx1 * y2 - sx2 * y1) + (sx2 * sy1 - sx1 * sy2) * y0) / denom;

    ctx.setTransform(m11, m12, m21, m22, tdx, tdy);
    ctx.drawImage(img, 0, 0);
    ctx.setTransform(1, 0, 0, 1, 0, 0);

    if (shade < 0.95) {
      ctx.fillStyle = `rgba(33, 8, 17, ${(1 - shade) * 0.7})`;
      ctx.beginPath();
      ctx.moveTo(x0, y0); ctx.lineTo(x1, y1); ctx.lineTo(x2, y2);
      ctx.closePath();
      ctx.fill();
    }
    
    ctx.restore();
  }

  // ─── Interaction Handlers ───

  const getCanvasCoords = useCallback((clientX: number, clientY: number) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return { x: 0, y: 0 };
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }, []);

  const onMouseMove = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    const coords = getCanvasCoords(e.clientX, e.clientY);
    mouseRef.current.x = coords.x;
    mouseRef.current.y = coords.y;
  }, [getCanvasCoords]);

  const onTouchMove = useCallback((e: React.TouchEvent<HTMLCanvasElement>) => {
    e.preventDefault(); // prevent scrolling when interacting with canvas
    const t = e.touches[0];
    const coords = getCanvasCoords(t.clientX, t.clientY);
    mouseRef.current.x = coords.x;
    mouseRef.current.y = coords.y;
  }, [getCanvasCoords]);

  const onMouseDown = useCallback(() => {
    mouseRef.current.isDown = true;
  }, []);

  const onMouseUp = useCallback(() => {
    mouseRef.current.isDown = false;
  }, []);

  const onMouseLeave = useCallback(() => {
    mouseRef.current.isDown = false;
    mouseRef.current.x = -100;
    mouseRef.current.y = -100;
  }, []);

  const handleNextPhase = () => {
    setIsAutoPlaying(false);
    if (activePhase < PHASES.length - 1) {
      setActivePhase(activePhase + 1);
      triggerSound(350, 'sine', 0.03, 0.8);
    }
  };

  const handlePrevPhase = () => {
    setIsAutoPlaying(false);
    if (activePhase > 0) {
      setActivePhase(activePhase - 1);
      triggerSound(280, 'sine', 0.03, 0.8);
    }
  };

  const activeContent = PHASES[activePhase];

  // Get current progress for the active phase
  const getCurrentProgress = () => {
    if (activePhase === 1) return loomProgress;
    if (activePhase === 2) return chalkProgress;
    if (activePhase === 3) return embroideryProgress;
    return null;
  };

  const currentProgress = getCurrentProgress();

  return (
    <section 
      ref={sectionRef}
      id="couture-metamorphosis" 
      className="py-20 md:py-28 bg-gradient-to-b from-[#2b0f24] to-[#1e0a19] text-cream-bg relative overflow-hidden"
    >
      {/* Soft background light blooms */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] rounded-full bg-radial from-[#b84a5b]/12 to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] rounded-full bg-radial from-[#c68c98]/8 to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-10 md:mb-14">
          <div className="flex items-center gap-2.5 mb-4">
            <div className="w-8 h-[1px] bg-rose-gold/40" />
            <span className="font-serif-royal text-[9px] tracking-[0.4em] text-rose-gold/80 uppercase font-semibold flex items-center gap-1.5">
              <Compass className="w-3.5 h-3.5 text-rose-gold animate-spin-slow" />
              The Birth of a Masterpiece
            </span>
            <div className="w-8 h-[1px] bg-rose-gold/40" />
          </div>
          <h2 className="font-serif-royal text-3xl md:text-5xl tracking-wide text-champagne font-medium mb-3 leading-tight">
            The Couture{' '}
            <span className="font-serif-editorial italic text-rose-gold font-light">Metamorphosis</span>
          </h2>
          <p className="font-serif-editorial italic text-xs md:text-sm text-champagne/50 tracking-wider max-w-lg">
            Interact and watch a single raw thread transform step-by-step into a luxurious, fully draped wedding garment.
          </p>
          <div className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-rose-gold/50 to-transparent mt-4" />
        </div>

        {/* Phase step indicator — Mobile-friendly horizontal stepper */}
        <div className="flex items-center justify-center gap-1 sm:gap-2 mb-6 md:mb-8">
          {PHASES.map((phase, i) => (
            <button
              key={i}
              onClick={() => {
                setActivePhase(i);
                setIsAutoPlaying(false);
                triggerSound(300 + i * 50, 'sine', 0.02, 0.6);
              }}
              className={`group relative flex items-center gap-1 sm:gap-1.5 px-2 sm:px-3 py-1.5 sm:py-2 rounded-full transition-all duration-500 cursor-pointer ${
                i === activePhase 
                  ? 'bg-rose-gold/25 border border-rose-gold/60 shadow-lg shadow-rose-gold/15' 
                  : 'bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20'
              }`}
              title={phase.title}
            >
              <span className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full flex items-center justify-center text-[9px] sm:text-[10px] font-bold font-serif-royal transition-colors ${
                i === activePhase 
                  ? 'bg-rose-gold text-[#1a050d]' 
                  : i < activePhase 
                    ? 'bg-rose-gold/40 text-champagne' 
                    : 'bg-white/10 text-champagne/50'
              }`}>
                {i + 1}
              </span>
              <span className={`hidden sm:inline font-serif-royal text-[8px] sm:text-[9px] tracking-wider uppercase transition-colors ${
                i === activePhase ? 'text-champagne' : 'text-champagne/40 group-hover:text-champagne/60'
              }`}>
                {phase.title.split(' ').slice(-1)[0]}
              </span>
            </button>
          ))}
        </div>

        {/* Dynamic Studio layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-stretch">
          
          {/* Main Visual interactive Canvas Viewport */}
          <div className="lg:col-span-8 flex flex-col justify-between">
            <div 
              ref={containerRef}
              className="relative w-full rounded-[16px] md:rounded-[24px] overflow-hidden shadow-[0_30px_90px_-15px_rgba(30,5,12,0.6)] border border-[#c68c98]/20 bg-[#16040b]"
              style={{ aspectRatio: '16/10', minHeight: '280px' }}
            >
              <canvas
                ref={canvasRef}
                onMouseMove={onMouseMove}
                onMouseDown={onMouseDown}
                onMouseUp={onMouseUp}
                onMouseLeave={onMouseLeave}
                onTouchMove={onTouchMove}
                onTouchStart={(e) => { 
                  e.preventDefault();
                  const t = e.touches[0];
                  const coords = getCanvasCoords(t.clientX, t.clientY);
                  mouseRef.current.x = coords.x;
                  mouseRef.current.y = coords.y;
                  onMouseDown(); 
                }}
                onTouchEnd={onMouseUp}
                className="w-full h-full cursor-pointer touch-none"
              />

              {/* Onboarding tooltip overlay — shows how to interact */}
              <AnimatePresence>
                {showOnboarding && (
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0 flex items-center justify-center pointer-events-none z-20"
                  >
                    <div className="bg-[#110207]/85 backdrop-blur-xl px-5 py-4 rounded-2xl border border-rose-gold/30 shadow-2xl max-w-[260px] text-center">
                      <div className="flex justify-center mb-2.5">
                        {React.createElement(activeContent.icon, {
                          className: "w-7 h-7 text-rose-gold animate-bounce"
                        })}
                      </div>
                      <p className="font-serif-royal text-[10px] sm:text-[11px] tracking-wider text-champagne/90 uppercase leading-relaxed">
                        {activeContent.instructions}
                      </p>
                      <div className="mt-3 flex items-center justify-center gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-gold/60 animate-pulse" />
                        <span className="font-sans text-[8px] text-champagne/40 uppercase tracking-widest">
                          {activeContent.interactionType === 'hover' ? 'Move cursor to begin' : 'Click & drag to begin'}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Instructions banner overlay (bottom bar) */}
              <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 flex items-center justify-between bg-[#110207]/75 backdrop-blur-md px-3 sm:px-4 py-2 sm:py-2.5 rounded-full border border-rose-gold/15 pointer-events-none text-left gap-2">
                <div className="flex items-center gap-2 min-w-0 flex-1">
                  <Hand className="w-3.5 h-3.5 text-rose-gold shrink-0 animate-pulse" />
                  <span className="font-serif-royal text-[7px] sm:text-[8px] md:text-[9px] tracking-wider text-champagne/80 uppercase leading-none truncate">
                    {activeContent.instructions}
                  </span>
                </div>
                {currentProgress !== null && (
                  <div className="flex items-center gap-2 shrink-0">
                    {/* Mini progress bar */}
                    <div className="hidden sm:block w-16 md:w-20 h-1 rounded-full bg-white/10 overflow-hidden">
                      <motion.div 
                        className="h-full rounded-full bg-rose-gold" 
                        style={{ width: `${currentProgress}%` }}
                        transition={{ duration: 0.3 }}
                      />
                    </div>
                    <span className="font-serif-royal text-[9px] text-rose-gold font-semibold uppercase leading-none tabular-nums">
                      {currentProgress}%
                    </span>
                  </div>
                )}
              </div>

              {/* Phase badge label */}
              <div className="absolute top-3 left-3 sm:top-4 sm:left-4 flex items-center gap-1.5 bg-[#110207]/60 backdrop-blur-md px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full border border-rose-gold/15 pointer-events-none">
                <Sparkles className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-rose-gold animate-spin-slow" />
                <span className="font-serif-royal text-[7px] sm:text-[8px] tracking-[0.25em] text-champagne/90 uppercase font-semibold">
                  {activeContent.tagline}
                </span>
              </div>

              {/* Reset button (Only for interactive draw phases) */}
              {(activePhase === 1 || activePhase === 2 || activePhase === 3) && (
                <button
                  onClick={() => {
                    const canvas = canvasRef.current;
                    const container = containerRef.current;
                    if (canvas && container) {
                      const rect = container.getBoundingClientRect();
                      initPhaseData(activePhase, rect.width, rect.height);
                    }
                    triggerSound(200, 'triangle', 0.02, 0.4);
                  }}
                  className="absolute top-3 right-3 sm:top-4 sm:right-4 p-1.5 sm:p-2 rounded-full bg-[#110207]/60 hover:bg-rose-gold/20 backdrop-blur-md border border-rose-gold/20 text-champagne hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer"
                  title="Reset Stage Simulation"
                >
                  <RefreshCw className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                </button>
              )}

              {/* Wind controls overlay (Only for phase 5) */}
              {activePhase === 4 && (
                <button
                  onClick={() => {
                    setWindActive(!windActive);
                    triggerSound(windActive ? 180 : 380, 'sine', 0.02, 0.4);
                  }}
                  className={`absolute top-3 right-3 sm:top-4 sm:right-4 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full backdrop-blur-md border flex items-center gap-1 sm:gap-1.5 text-[7px] sm:text-[8px] font-serif-royal tracking-widest uppercase transition-all duration-300 cursor-pointer ${
                    windActive 
                      ? 'bg-rose-gold/30 border-rose-gold text-white shadow-lg shadow-rose-gold/20' 
                      : 'bg-[#110207]/60 border-rose-gold/20 text-champagne hover:bg-rose-gold/10'
                  }`}
                >
                  <Wind className={`w-3 h-3 ${windActive ? 'animate-bounce' : ''}`} />
                  Palace Breeze: {windActive ? 'ON' : 'OFF'}
                </button>
              )}
            </div>

            {/* Step navigation buttons */}
            <div className="flex items-center justify-between mt-4 sm:mt-5 gap-2 sm:gap-3">
              <button
                onClick={handlePrevPhase}
                disabled={activePhase === 0}
                className="flex items-center gap-1 sm:gap-1.5 px-3 sm:px-5 py-2 sm:py-2.5 rounded-full border border-rose-gold/25 font-serif-royal text-[9px] sm:text-[10px] tracking-widest uppercase text-champagne/80 hover:text-white hover:border-rose-gold disabled:opacity-30 disabled:pointer-events-none transition-colors duration-300 cursor-pointer"
              >
                <ChevronLeft className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
                <span className="hidden sm:inline">Previous</span> Step
              </button>

              {/* Dot indicators (small screens only) */}
              <div className="flex gap-1.5 sm:gap-2 lg:hidden">
                {PHASES.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setActivePhase(i);
                      triggerSound(300 + i * 50, 'sine', 0.02, 0.6);
                    }}
                    className={`w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full transition-all duration-500 cursor-pointer ${
                      i === activePhase 
                        ? 'bg-rose-gold w-5 sm:w-6 shadow-sm shadow-rose-gold/50' 
                        : 'bg-white/10 hover:bg-white/30'
                    }`}
                    title={`Go to Stage ${i+1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNextPhase}
                disabled={activePhase === PHASES.length - 1}
                className={`flex items-center gap-1 sm:gap-1.5 px-3.5 sm:px-6 py-2 sm:py-2.5 rounded-full border border-transparent font-serif-royal text-[9px] sm:text-[10px] tracking-widest uppercase font-semibold disabled:opacity-30 disabled:pointer-events-none transition-all duration-300 cursor-pointer ${
                  currentProgress !== null && currentProgress >= 95
                    ? 'bg-[#dfb56c] text-[#1a050d] shadow-[0_0_20px_rgba(223,181,108,0.5)] animate-pulse'
                    : 'bg-rose-gold text-[#1a050d] hover:bg-[#dfb56c]'
                }`}
              >
                Next <span className="hidden sm:inline">Step</span>
                <ChevronRight className="w-3 sm:w-3.5 h-3 sm:h-3.5" />
              </button>
            </div>
          </div>

          {/* Right Narrative Showcase & Craft Info Drawer */}
          <div className="lg:col-span-4 flex flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePhase}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="glass-card-dark p-5 sm:p-6 md:p-8 rounded-[16px] md:rounded-[24px] border border-rose-gold/15 h-full flex flex-col justify-between"
              >
                <div>
                  <span className="font-serif-editorial italic text-xs text-rose-gold tracking-widest block mb-1">
                    {activeContent.tagline}
                  </span>
                  <h3 className="font-serif-royal text-xl sm:text-2xl md:text-3xl text-champagne font-medium tracking-wide mb-4 sm:mb-5">
                    {activeContent.title}
                  </h3>
                  
                  <div className="w-12 h-[1px] bg-rose-gold/40 mb-4 sm:mb-6" />

                  <p className="font-sans text-[11px] md:text-xs text-champagne/70 leading-relaxed mb-4 sm:mb-6">
                    {activeContent.desc}
                  </p>

                  {/* Interaction hint */}
                  <div className="flex items-center gap-2 bg-rose-gold/10 px-3 py-2 rounded-lg border border-rose-gold/15 mb-4 sm:mb-6">
                    {React.createElement(activeContent.icon, {
                      className: "w-4 h-4 text-rose-gold shrink-0"
                    })}
                    <span className="font-serif-royal text-[9px] sm:text-[10px] text-champagne/70 tracking-wider uppercase leading-snug">
                      {activeContent.interactionType === 'hover' 
                        ? 'Move your cursor over the canvas' 
                        : 'Click and drag on the canvas'}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 sm:space-y-4 pt-4 sm:pt-6 border-t border-rose-gold/10">
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <Info className="w-3.5 h-3.5 text-rose-gold" />
                    <span className="font-serif-royal text-[8px] tracking-[0.2em] text-rose-gold uppercase font-bold">
                      Bespoke Specifications
                    </span>
                  </div>

                  {activeContent.details.map((det, dIdx) => (
                    <div key={dIdx} className="flex justify-between items-start gap-3 py-1.5 border-b border-white/5">
                      <span className="font-sans text-[9px] sm:text-[10px] text-champagne/45 uppercase tracking-wide shrink-0">
                        {det.label}
                      </span>
                      <span className="font-serif-royal text-[9px] sm:text-[10px] text-champagne font-medium text-right">
                        {det.value}
                      </span>
                    </div>
                  ))}

                  {/* Progress indicator for relevant phases */}
                  {currentProgress !== null && (
                    <div className="pt-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-serif-royal text-[8px] tracking-[0.2em] text-rose-gold uppercase font-bold">
                          Progress
                        </span>
                        <span className="font-serif-royal text-[10px] text-champagne font-semibold tabular-nums">
                          {currentProgress}%
                        </span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <motion.div 
                          className="h-full rounded-full"
                          style={{ 
                            width: `${currentProgress}%`,
                            background: currentProgress >= 95 
                              ? 'linear-gradient(90deg, #dfb56c, #e0b870)' 
                              : 'linear-gradient(90deg, #c68c98, #b84a5b)'
                          }}
                          transition={{ duration: 0.4, ease: 'easeOut' }}
                        />
                      </div>
                      {currentProgress >= 95 && (
                        <motion.p 
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="font-serif-editorial italic text-[9px] text-[#dfb56c] mt-2 tracking-wider"
                        >
                          ✦ Complete — proceed to the next step
                        </motion.p>
                      )}
                    </div>
                  )}
                </div>

                <div className="mt-5 sm:mt-8 flex items-center gap-2 bg-[#110207]/40 px-3 py-2 sm:py-2.5 rounded-xl border border-rose-gold/10">
                  <span className="font-sans text-[8px] sm:text-[9px] text-champagne/55 leading-snug">
                    Interactive canvas experience. Hover to explore.
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
