import { useEffect, useRef, useState } from "react";

export type Hero3DMode = "ai" | "security" | "web";

interface Hero3DCanvasProps {
  mode: Hero3DMode;
  resetSignal?: number;
  className?: string;
}

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

interface Projected {
  x: number;
  y: number;
  z: number;
  scale: number;
}

interface FacePoly {
  indices: number[];
  tint: "obsidian" | "titanium" | "frosted";
  centerLocal: Vec3;
}

const LIGHT_DIR = normalize({ x: -0.45, y: -0.65, z: 0.72 });
const VIEW_DIR = { x: 0, y: 0, z: 1 };

function normalize(v: Vec3): Vec3 {
  const len = Math.hypot(v.x, v.y, v.z) || 1;
  return { x: v.x / len, y: v.y / len, z: v.z / len };
}

function sub(a: Vec3, b: Vec3): Vec3 {
  return { x: a.x - b.x, y: a.y - b.y, z: a.z - b.z };
}

function cross(a: Vec3, b: Vec3): Vec3 {
  return {
    x: a.y * b.z - a.z * b.y,
    y: a.z * b.x - a.x * b.z,
    z: a.x * b.y - a.y * b.x,
  };
}

function dot(a: Vec3, b: Vec3): number {
  return a.x * b.x + a.y * b.y + a.z * b.z;
}

function rotatePoint(p: Vec3, rotX: number, rotY: number): Vec3 {
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p.x * cosY + p.z * sinY;
  const z1 = -p.x * sinY + p.z * cosY;

  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = p.y * cosX - z1 * sinX;
  const z2 = p.y * sinX + z1 * cosX;

  return { x: x1, y: y2, z: z2 };
}

function rotateAboutAxis(
  p: Vec3,
  tiltX: number,
  tiltY: number,
  tiltZ: number,
): Vec3 {
  // Rx
  const cx = Math.cos(tiltX);
  const sx = Math.sin(tiltX);
  const y1 = p.y * cx - p.z * sx;
  const z1 = p.y * sx + p.z * cx;
  // Ry
  const cy = Math.cos(tiltY);
  const sy = Math.sin(tiltY);
  const x2 = p.x * cy + z1 * sy;
  const z2 = -p.x * sy + z1 * cy;
  // Rz
  const cz = Math.cos(tiltZ);
  const sz = Math.sin(tiltZ);
  const x3 = x2 * cz - y1 * sz;
  const y3 = x2 * sz + y1 * cz;
  return { x: x3, y: y3, z: z2 };
}

function projectPoint(
  p: Vec3,
  cx: number,
  cy: number,
  unit: number,
  fov: number,
): Projected {
  const scale = fov / Math.max(0.6, fov - p.z);
  return {
    x: cx + p.x * unit * scale,
    y: cy + p.y * unit * scale,
    z: p.z,
    scale,
  };
}

// 20-face regular Icosahedron scaled cleanly
function buildIcosahedron(radius: number): { verts: Vec3[]; faces: FacePoly[] } {
  const phi = (1 + Math.sqrt(5)) / 2;
  const raw: Vec3[] = [
    { x: -1, y: phi, z: 0 },
    { x: 1, y: phi, z: 0 },
    { x: -1, y: -phi, z: 0 },
    { x: 1, y: -phi, z: 0 },
    { x: 0, y: -1, z: phi },
    { x: 0, y: 1, z: phi },
    { x: 0, y: -1, z: -phi },
    { x: 0, y: 1, z: -phi },
    { x: phi, y: 0, z: -1 },
    { x: phi, y: 0, z: 1 },
    { x: -phi, y: 0, z: -1 },
    { x: -phi, y: 0, z: 1 },
  ];

  const verts = raw.map((v) => {
    const n = normalize(v);
    return { x: n.x * radius, y: n.y * radius, z: n.z * radius };
  });

  const triIndices: [number, number, number][] = [
    [0, 11, 5], [0, 5, 1], [0, 1, 7], [0, 7, 10], [0, 10, 11],
    [1, 5, 9], [5, 11, 4], [11, 10, 2], [10, 7, 6], [7, 1, 8],
    [3, 9, 4], [3, 4, 2], [3, 2, 6], [3, 6, 8], [3, 8, 9],
    [4, 9, 5], [2, 4, 11], [6, 2, 10], [8, 6, 7], [9, 8, 1],
  ];

  const faces: FacePoly[] = triIndices.map((indices) => {
    const v0 = verts[indices[0]];
    const v1 = verts[indices[1]];
    const v2 = verts[indices[2]];
    return {
      indices,
      tint: "obsidian",
      centerLocal: {
        x: (v0.x + v1.x + v2.x) / 3,
        y: (v0.y + v1.y + v2.y) / 3,
        z: (v0.z + v1.z + v2.z) / 3,
      },
    };
  });

  return { verts, faces };
}

// Elongated faceted Obsidian Diamond Octahedron for Security Vault mode
function buildDiamondPrism(radius: number): { verts: Vec3[]; faces: FacePoly[] } {
  const verts: Vec3[] = [
    { x: 0, y: -radius * 1.25, z: 0 }, // Top apex
    { x: 0, y: radius * 1.25, z: 0 },  // Bottom apex
    { x: radius * 0.85, y: 0, z: 0 },
    { x: 0, y: 0, z: radius * 0.85 },
    { x: -radius * 0.85, y: 0, z: 0 },
    { x: 0, y: 0, z: -radius * 0.85 },
  ];

  const tris: [number, number, number][] = [
    [0, 3, 2], [0, 4, 3], [0, 5, 4], [0, 2, 5],
    [1, 2, 3], [1, 3, 4], [1, 4, 5], [1, 5, 2],
  ];

  const faces: FacePoly[] = tris.map((indices) => {
    const v0 = verts[indices[0]];
    const v1 = verts[indices[1]];
    const v2 = verts[indices[2]];
    return {
      indices,
      tint: "obsidian",
      centerLocal: {
        x: (v0.x + v1.x + v2.x) / 3,
        y: (v0.y + v1.y + v2.y) / 3,
        z: (v0.z + v1.z + v2.z) / 3,
      },
    };
  });

  return { verts, faces };
}

// Architectural Slab Stack (3 stacked extruded rectangular prisms)
function buildSlabStack(): { verts: Vec3[]; faces: FacePoly[] } {
  const verts: Vec3[] = [];
  const faces: FacePoly[] = [];

  const layers: { y: number; h: number; w: number; tint: FacePoly["tint"] }[] = [
    { y: 0.42, h: 0.14, w: 0.72, tint: "titanium" },  // Base Data Slab
    { y: 0.0, h: 0.16, w: 0.78, tint: "obsidian" },   // Core Engine Slab
    { y: -0.42, h: 0.12, w: 0.68, tint: "frosted" },  // Top Glass Interface Slab
  ];

  layers.forEach((layer) => {
    const b = verts.length;
    const hw = layer.w;
    const yTop = layer.y - layer.h * 0.5;
    const yBot = layer.y + layer.h * 0.5;

    verts.push(
      { x: -hw, y: yTop, z: -hw }, // 0
      { x: hw, y: yTop, z: -hw },  // 1
      { x: hw, y: yTop, z: hw },   // 2
      { x: -hw, y: yTop, z: hw },  // 3
      { x: -hw, y: yBot, z: -hw }, // 4
      { x: hw, y: yBot, z: -hw },  // 5
      { x: hw, y: yBot, z: hw },   // 6
      { x: -hw, y: yBot, z: hw },  // 7
    );

    const quads: number[][] = [
      [0, 3, 2, 1], // Top
      [4, 5, 6, 7], // Bottom
      [3, 7, 6, 2], // Front
      [1, 5, 4, 0], // Back
      [2, 6, 5, 1], // Right
      [0, 4, 7, 3], // Left
    ];

    quads.forEach((q) => {
      const indices = q.map((idx) => b + idx);
      const cx = indices.reduce((s, idx) => s + verts[idx].x, 0) / 4;
      const cz = indices.reduce((s, idx) => s + verts[idx].z, 0) / 4;
      const cy = indices.reduce((s, idx) => s + verts[idx].y, 0) / 4;
      faces.push({
        indices,
        tint: layer.tint,
        centerLocal: { x: cx - 0, y: cy - layer.y, z: cz - 0 },
      });
    });
  });

  return { verts, faces };
}

function shadeFace(
  normal: Vec3,
  tint: FacePoly["tint"],
): { fill: string; stroke: string } {
  // Diffuse + Blinn-Phong specular highlight from studio directional light
  const diff = Math.max(0, dot(normal, LIGHT_DIR));
  const halfVec = normalize({
    x: LIGHT_DIR.x + VIEW_DIR.x,
    y: LIGHT_DIR.y + VIEW_DIR.y,
    z: LIGHT_DIR.z + VIEW_DIR.z,
  });
  const spec = Math.pow(Math.max(0, dot(normal, halfVec)), 28);

  if (tint === "frosted") {
    const l = Math.min(99, Math.round(86 + diff * 10 + spec * 12));
    return {
      fill: `hsla(240, 6%, ${l}%, 0.92)`,
      stroke: "rgba(24, 24, 27, 0.22)",
    };
  }

  if (tint === "titanium") {
    const l = Math.min(92, Math.round(52 + diff * 26 + spec * 24));
    return {
      fill: `hsl(240, 4%, ${l}%)`,
      stroke: "rgba(255, 255, 255, 0.35)",
    };
  }

  // Sculpted Matte Obsidian with crisp silver specular catchlights
  const baseLightness = 6 + diff * 17 + spec * 36;
  const clamped = Math.min(72, Math.round(baseLightness));
  return {
    fill: `hsl(240, 8%, ${clamped}%)`,
    stroke: `rgba(255, 255, 255, ${0.14 + spec * 0.45})`,
  };
}

function drawMetallicSphere(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  chrome: boolean,
) {
  const grad = ctx.createRadialGradient(
    x - r * 0.32,
    y - r * 0.32,
    r * 0.08,
    x,
    y,
    r,
  );
  if (chrome) {
    grad.addColorStop(0, "#ffffff");
    grad.addColorStop(0.45, "#d4d4d8");
    grad.addColorStop(1, "#52525b");
  } else {
    grad.addColorStop(0, "#a1a1aa");
    grad.addColorStop(0.35, "#27272a");
    grad.addColorStop(1, "#09090b");
  }
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = grad;
  ctx.fill();
  ctx.strokeStyle = chrome ? "rgba(10,10,10,0.22)" : "rgba(255,255,255,0.28)";
  ctx.lineWidth = 0.8;
  ctx.stroke();
}

export const Hero3DCanvas = ({
  mode,
  resetSignal = 0,
  className = "",
}: Hero3DCanvasProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const rotationRef = useRef({ x: 0.32, y: -0.58 });
  const velocityRef = useRef({ x: 0, y: 0.0042 });
  const pointerRef = useRef({ nx: 0, ny: 0, inside: false });
  const dragRef = useRef({ active: false, lastX: 0, lastY: 0 });
  const modeRef = useRef<Hero3DMode>(mode);
  const visibleRef = useRef(true);

  const [isDragging, setIsDragging] = useState(false);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    if (resetSignal > 0) {
      rotationRef.current = { x: 0.32, y: -0.58 };
      velocityRef.current = { x: 0, y: 0.0042 };
    }
  }, [resetSignal]);

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    const observer = new IntersectionObserver(
      ([entry]) => {
        visibleRef.current = entry ? entry.isIntersecting : true;
      },
      { threshold: 0.05 },
    );
    observer.observe(container);

    const icosa = buildIcosahedron(0.6);
    const diamond = buildDiamondPrism(0.56);
    const slabStack = buildSlabStack();

    let width = 0;
    let height = 0;

    const syncSize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    syncSize();
    const resizeObserver = new ResizeObserver(syncSize);
    resizeObserver.observe(container);

    let time = 0;
    let frameId = 0;

    const renderSolidMesh = (
      verts: Vec3[],
      faces: FacePoly[],
      rotX: number,
      rotY: number,
      cx: number,
      cy: number,
      unit: number,
      fov: number,
    ) => {
      const rotatedVerts = verts.map((v) => rotatePoint(v, rotX, rotY));
      const projectedVerts = rotatedVerts.map((v) =>
        projectPoint(v, cx, cy, unit, fov),
      );

      // Compute visible faces (outward normal ensured against rotated face center)
      const drawableFaces: {
        pts: Projected[];
        avgZ: number;
        normal: Vec3;
        tint: FacePoly["tint"];
      }[] = [];

      for (const face of faces) {
        const rv0 = rotatedVerts[face.indices[0]];
        const rv1 = rotatedVerts[face.indices[1]];
        const rv2 = rotatedVerts[face.indices[2]];
        let normal = normalize(cross(sub(rv1, rv0), sub(rv2, rv0)));
        const rCenter = rotatePoint(face.centerLocal, rotX, rotY);
        if (dot(normal, rCenter) < 0) {
          normal = { x: -normal.x, y: -normal.y, z: -normal.z };
        }

        // Backface cull (+Z faces camera in this convention)
        if (normal.z <= -0.05) continue;

        const pts = face.indices.map((idx) => projectedVerts[idx]);
        const avgZ = pts.reduce((sum, p) => sum + p.z, 0) / pts.length;
        drawableFaces.push({ pts, avgZ, normal, tint: face.tint });
      }

      drawableFaces.sort((a, b) => a.avgZ - b.avgZ);

      for (const face of drawableFaces) {
        const { fill, stroke } = shadeFace(face.normal, face.tint);
        ctx.beginPath();
        face.pts.forEach((pt, idx) => {
          if (idx === 0) ctx.moveTo(pt.x, pt.y);
          else ctx.lineTo(pt.x, pt.y);
        });
        ctx.closePath();
        ctx.fillStyle = fill;
        ctx.fill();
        ctx.strokeStyle = stroke;
        ctx.lineWidth = 1;
        ctx.lineJoin = "round";
        ctx.stroke();
      }
    };

    const renderFrame = () => {
      if (!visibleRef.current || width === 0 || height === 0) {
        if (!reducedMotion) {
          frameId = requestAnimationFrame(renderFrame);
        }
        return;
      }

      if (!reducedMotion) {
        time += 0.016;
      }

      if (!dragRef.current.active && !reducedMotion) {
        rotationRef.current.y += velocityRef.current.y;
        rotationRef.current.x += velocityRef.current.x;
        velocityRef.current.x *= 0.94;
        velocityRef.current.y = velocityRef.current.y * 0.95 + 0.0042 * 0.05;
      }

      const tiltX = pointerRef.current.inside ? pointerRef.current.ny * 0.14 : 0;
      const tiltY = pointerRef.current.inside ? pointerRef.current.nx * 0.18 : 0;
      const rotX = rotationRef.current.x + tiltX;
      const rotY = rotationRef.current.y + tiltY;

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const floatBob = reducedMotion ? 0 : Math.sin(time * 1.45) * 5;
      const cy = height * 0.46 + floatBob;
      // Bold studio proportions snugly centered above the floating pill dock
      const unit = Math.min(width, height) * 0.36;
      const fov = 3.8;

      // Ground studio contact shadow
      const shadowY = height * 0.46 + unit * 1.18;
      const shadowRx = unit * 0.92;
      const shadowRy = unit * 0.15;
      ctx.save();
      ctx.translate(cx, shadowY);
      ctx.scale(1, shadowRy / Math.max(1, shadowRx));
      const shadowGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, shadowRx);
      shadowGrad.addColorStop(0, "rgba(10, 10, 10, 0.12)");
      shadowGrad.addColorStop(0.55, "rgba(10, 10, 10, 0.04)");
      shadowGrad.addColorStop(1, "rgba(10, 10, 10, 0)");
      ctx.fillStyle = shadowGrad;
      ctx.beginPath();
      ctx.arc(0, 0, shadowRx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      const activeMode = modeRef.current;

      if (activeMode === "web") {
        // Render sculpted 3-layer architectural stack + subtle orbiting node accents
        renderSolidMesh(slabStack.verts, slabStack.faces, rotX, rotY, cx, cy, unit, fov);
      } else {
        // Build precision tilted orbital rings + solid satellites split back vs front of core
        const ringConfigs =
          activeMode === "ai"
            ? [
                { r: 1.02, tx: 0.45, ty: 0.1, tz: 0.28, thick: 1.6, speed: 0.65, satCount: 2, chrome: false },
                { r: 0.94, tx: -0.78, ty: 0.35, tz: -0.45, thick: 1.35, speed: -0.82, satCount: 2, chrome: true },
                { r: 1.1, tx: 1.15, ty: -0.25, tz: 0.65, thick: 1.1, speed: 0.48, satCount: 2, chrome: false },
              ]
            : [
                { r: 1.06, tx: 0.35 + time * 0.32, ty: 0.12, tz: 0.25, thick: 2.8, speed: 0.7, satCount: 2, chrome: true },
                { r: 0.88, tx: -0.65 - time * 0.42, ty: 0.4, tz: 1.05, thick: 2.3, speed: -0.9, satCount: 2, chrome: false },
                { r: 0.72, tx: 1.08 + time * 0.5, ty: -0.2, tz: -0.6, thick: 1.9, speed: 1.05, satCount: 1, chrome: true },
              ];

        const ringSegments = 72;
        const ringPaths = ringConfigs.map((cfg) => {
          const pts: Projected[] = [];
          for (let i = 0; i <= ringSegments; i++) {
            const a = (i / ringSegments) * Math.PI * 2;
            const local = rotateAboutAxis(
              { x: Math.cos(a) * cfg.r, y: 0, z: Math.sin(a) * cfg.r },
              cfg.tx,
              cfg.ty,
              cfg.tz,
            );
            const rotated = rotatePoint(local, rotX, rotY);
            pts.push(projectPoint(rotated, cx, cy, unit, fov));
          }
          const satellites: { p: Projected; chrome: boolean }[] = [];
          for (let s = 0; s < cfg.satCount; s++) {
            const a =
              time * cfg.speed + (s * Math.PI * 2) / cfg.satCount + cfg.r * 2;
            const local = rotateAboutAxis(
              { x: Math.cos(a) * cfg.r, y: 0, z: Math.sin(a) * cfg.r },
              cfg.tx,
              cfg.ty,
              cfg.tz,
            );
            const rotated = rotatePoint(local, rotX, rotY);
            satellites.push({
              p: projectPoint(rotated, cx, cy, unit, fov),
              chrome: cfg.chrome,
            });
          }
          return { cfg, pts, satellites };
        });

        const drawRingHalf = (front: boolean) => {
          for (const { cfg, pts } of ringPaths) {
            for (let i = 0; i < ringSegments; i++) {
              const p1 = pts[i];
              const p2 = pts[i + 1];
              const avgZ = (p1.z + p2.z) * 0.5;
              if (front ? avgZ < 0 : avgZ >= 0) continue;

              const alpha = front
                ? Math.min(0.85, 0.42 + avgZ * 0.4)
                : Math.max(0.1, 0.25 + avgZ * 0.15);

              ctx.beginPath();
              ctx.moveTo(p1.x, p1.y);
              ctx.lineTo(p2.x, p2.y);
              ctx.strokeStyle = `rgba(24, 24, 27, ${alpha})`;
              ctx.lineWidth = cfg.thick * (front ? 1 : 0.8);
              ctx.stroke();
            }
          }
        };

        const drawSatellites = (front: boolean) => {
          const allSats = ringPaths
            .flatMap((r) => r.satellites)
            .filter((s) => (front ? s.p.z >= 0 : s.p.z < 0))
            .sort((a, b) => a.p.z - b.p.z);

          for (const sat of allSats) {
            const r = Math.max(4.5, 7 * sat.p.scale);
            drawMetallicSphere(ctx, sat.p.x, sat.p.y, r, sat.chrome);
          }
        };

        // 1. Back half of orbital rings + back satellites
        drawRingHalf(false);
        drawSatellites(false);

        // 2. Central Solid Shaded Obsidian Polyhedron
        const mesh = activeMode === "ai" ? icosa : diamond;
        renderSolidMesh(mesh.verts, mesh.faces, rotX, rotY, cx, cy, unit, fov);

        // 3. Front half of orbital rings + front satellites (true 3D occlusion!)
        drawRingHalf(true);
        drawSatellites(true);
      }

      if (!reducedMotion) {
        frameId = requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();

    return () => {
      cancelAnimationFrame(frameId);
      observer.disconnect();
      resizeObserver.disconnect();
    };
  }, []);

  return (
    <div className={`relative flex flex-col items-center ${className}`}>
      <div
        ref={containerRef}
        onPointerMove={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = e.clientX - rect.left;
          const y = e.clientY - rect.top;
          pointerRef.current = {
            nx: (x / rect.width) * 2 - 1,
            ny: (y / rect.height) * 2 - 1,
            inside: true,
          };

          if (dragRef.current.active) {
            const dx = e.clientX - dragRef.current.lastX;
            const dy = e.clientY - dragRef.current.lastY;
            dragRef.current.lastX = e.clientX;
            dragRef.current.lastY = e.clientY;
            rotationRef.current.y += dx * 0.008;
            rotationRef.current.x += dy * 0.008;
            velocityRef.current = { x: dy * 0.0025, y: dx * 0.0025 };
          }
        }}
        onPointerLeave={() => {
          pointerRef.current.inside = false;
          dragRef.current.active = false;
          setIsDragging(false);
        }}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          dragRef.current = { active: true, lastX: e.clientX, lastY: e.clientY };
          setIsDragging(true);
        }}
        onPointerUp={(e) => {
          if (e.currentTarget.hasPointerCapture(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId);
          }
          dragRef.current.active = false;
          setIsDragging(false);
        }}
        className={`h-[280px] w-full sm:h-[320px] lg:h-[350px] xl:h-[390px] select-none touch-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      >
        <canvas
          ref={canvasRef}
          aria-label="Interactive 3D obsidian and titanium architectural sculpture"
          className="block h-full w-full"
        />
      </div>
    </div>
  );
};
