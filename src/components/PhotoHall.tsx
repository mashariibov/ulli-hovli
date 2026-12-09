import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import type { GalleryPhoto } from '@/lib/gallery';
export type HallControls = { step: (direction: number) => void; focus: (index: number) => void; back: () => void };
type Props = { photos: GalleryPhoto[]; controls: React.RefObject<HallControls | null>; onSelect: (index: number) => void; onOpen: (index: number) => void; onFailure: () => void };
export default function PhotoHall({ photos, controls, onSelect, onOpen, onFailure }: Props) {
  const host = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = host.current;
    if (!element || !photos.length) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false }); } catch { onFailure(); return; }
    const css = getComputedStyle(element);
    const color = (name: string) => css.getPropertyValue(name).trim();
    const wall = color('--hall-wall'); const ink = color('--hall-ink'); const gold = color('--hall-frame');
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene(); scene.background = new THREE.Color(wall); scene.fog = new THREE.Fog(wall, 12, 42);
    const camera = new THREE.PerspectiveCamera(56, 1, .05, 80);
    const resources: (THREE.Texture | THREE.Material | THREE.BufferGeometry)[] = [];
    const keep = <T extends THREE.Texture | THREE.Material | THREE.BufferGeometry>(resource: T) => { resources.push(resource); return resource; };
    function texture(width: number, height: number, draw: (ctx: CanvasRenderingContext2D) => void) {
      const canvas = document.createElement('canvas'); canvas.width = width; canvas.height = height;
      const ctx = canvas.getContext('2d'); if (ctx) draw(ctx);
      const t = keep(new THREE.CanvasTexture(canvas)); t.colorSpace = THREE.SRGBColorSpace; return t;
    }
    const wallMap = texture(16, 256, ctx => {
      const gradient = ctx.createLinearGradient(0, 0, 0, 256);
      gradient.addColorStop(0, color('--hall-ceiling')); gradient.addColorStop(.4, color('--hall-lit-wall')); gradient.addColorStop(1, wall);
      ctx.fillStyle = gradient; ctx.fillRect(0, 0, 16, 256);
      ctx.fillStyle = color('--hall-grain'); for (let y = 0; y < 256; y += 3) ctx.fillRect((y * 7) % 16, y, 1, 1);
    });
    const outer = new THREE.Mesh(keep(new THREE.CylinderGeometry(18, 18, 6.2, 120, 1, true)), keep(new THREE.MeshBasicMaterial({ map: wallMap, side: THREE.BackSide })));
    outer.position.y = 3.1; scene.add(outer);
    const inner = new THREE.Mesh(keep(new THREE.CylinderGeometry(12.2, 12.2, 6.2, 100, 1, true)), keep(new THREE.MeshBasicMaterial({ map: wallMap })));
    inner.position.y = 3.1; scene.add(inner);
    const floorMap = texture(512, 512, ctx => {
      ctx.fillStyle = color('--hall-floor'); ctx.fillRect(0, 0, 512, 512);
      ctx.strokeStyle = color('--hall-floor-line'); ctx.lineWidth = 1;
      for (let i = 0; i <= 512; i += 32) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, 512); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(512, i); ctx.stroke(); }
    });
    floorMap.wrapS = floorMap.wrapT = THREE.RepeatWrapping; floorMap.repeat.set(6, 6);
    const floor = new THREE.Mesh(keep(new THREE.CircleGeometry(18, 120)), keep(new THREE.MeshBasicMaterial({ map: floorMap })));
    floor.rotation.x = -Math.PI / 2; scene.add(floor);
    const ceiling = new THREE.Mesh(keep(new THREE.CircleGeometry(18, 120)), keep(new THREE.MeshBasicMaterial({ color: color('--hall-ceiling'), side: THREE.BackSide })));
    ceiling.rotation.x = -Math.PI / 2; ceiling.position.y = 6.2; scene.add(ceiling);
    const glowMap = texture(128, 256, ctx => {
      const gradient = ctx.createRadialGradient(64, 74, 3, 64, 85, 105);
      gradient.addColorStop(0, color('--hall-glow')); gradient.addColorStop(.45, color('--hall-glow-soft')); gradient.addColorStop(1, color('--hall-transparent'));
      ctx.fillStyle = gradient; ctx.fillRect(0, 0, 128, 256);
    });
    const maps = photos.map(photo => {
      const t = keep(new THREE.TextureLoader().load(photo.url)); t.colorSpace = THREE.SRGBColorSpace;
      t.anisotropy = Math.min(4, renderer.capabilities.getMaxAnisotropy()); return t;
    });
    const frames: { mesh: THREE.Mesh; angle: number; radius: number; index: number; outside: boolean }[] = [];
    const outerCount = Math.max(24, photos.length); const innerCount = Math.max(16, Math.ceil(photos.length / 2));
    for (const outside of [true, false]) {
      const count = outside ? outerCount : innerCount;
      for (let n = 0; n < count; n++) {
        const index = (n + (outside ? 0 : 4)) % photos.length;
        const angle = (n + (outside ? 0 : .5)) * Math.PI * 2 / count;
        const radius = outside ? 17.93 : 12.27;
        const group = new THREE.Group(); group.position.set(radius * Math.cos(angle), 0, radius * Math.sin(angle));
        group.rotation.y = outside ? -angle - Math.PI / 2 : Math.PI / 2 - angle;
        const width = 1.6, height = 2.05;
        const glow = new THREE.Mesh(keep(new THREE.PlaneGeometry(2.7, 3.2)), keep(new THREE.MeshBasicMaterial({ map: glowMap, transparent: true, depthWrite: false })));
        glow.position.set(0, 2.65, .02); group.add(glow);
        const frame = new THREE.Mesh(keep(new THREE.BoxGeometry(width + .11, height + .11, .08)), keep(new THREE.MeshBasicMaterial({ color: gold })));
        frame.position.set(0, 2.1, .08); group.add(frame);
        const mat = new THREE.Mesh(keep(new THREE.PlaneGeometry(width, height)), keep(new THREE.MeshBasicMaterial({ color: color('--hall-mat') })));
        mat.position.set(0, 2.1, .125); group.add(mat);
        const picture = new THREE.Mesh(keep(new THREE.PlaneGeometry(width - .12, height - .12)), keep(new THREE.MeshBasicMaterial({ map: maps[index] })));
        picture.position.set(0, 2.1, .135); group.add(picture);
        // Preserve each photo's aspect ratio inside the mat, never crop it.
        const map = maps[index]; if (map) {
          const fit = () => { const image = map.image as { width: number; height: number } | undefined; if (!image?.width || !image.height) return;
            const ratio = image.width / image.height; const boxRatio = (width - .12) / (height - .12);
            picture.scale.set(ratio > boxRatio ? 1 : ratio / boxRatio, ratio > boxRatio ? boxRatio / ratio : 1, 1); };
          fit(); const original = map.onUpdate; map.onUpdate = (...args) => { fit(); original?.(...args); };
        }
        const labelMap = texture(512, 128, ctx => {
          ctx.fillStyle = ink; ctx.font = '24px Georgia'; const label = photos[index]?.alt || 'Ulli Hovli';
          ctx.fillText(label.length > 42 ? `${label.slice(0, 39)}…` : label, 8, 45, 490);
          ctx.font = '16px monospace'; ctx.fillText(`ULLI HOVLI  /  ${String(index + 1).padStart(2, '0')}`, 8, 85);
        });
        const label = new THREE.Mesh(keep(new THREE.PlaneGeometry(1.6, .4)), keep(new THREE.MeshBasicMaterial({ map: labelMap, transparent: true })));
        label.position.set(0, .65, .03); group.add(label);
        scene.add(group); frames.push({ mesh: picture, angle, radius, index, outside });
      }
    }
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let angle = .22, targetAngle = .22, r = 15.6, targetR = 15.6, yaw = -.3, targetYaw = -.3;
    let focused: typeof frames[number] | undefined;
    const back = () => { focused = undefined; targetR = 15.6; targetYaw = -.3; targetAngle += .14; element.dataset['focused'] = 'false'; };
    const focus = (frame: typeof frames[number]) => {
      focused = frame; targetAngle = angle + Math.atan2(Math.sin(frame.angle - angle), Math.cos(frame.angle - angle));
      targetR = frame.outside ? 14.1 : 16.1; targetYaw = frame.outside ? Math.PI / 2 : -Math.PI / 2;
      onSelect(frame.index); element.dataset['focused'] = 'true';
    };
    const step = (direction: number) => { if (focused) back(); targetAngle -= direction * Math.PI * 2 / outerCount;
      onSelect(((Math.round(-targetAngle * outerCount / (Math.PI * 2)) % photos.length) + photos.length) % photos.length); };
    controls.current = { step, back, focus: index => { const frame = frames.find(f => f.index === index && f.outside); if (frame) focus(frame); } };
    const raycaster = new THREE.Raycaster(); const pointer = new THREE.Vector2();
    const hitAt = (event: PointerEvent) => { const rect = element.getBoundingClientRect(); pointer.set((event.clientX - rect.left) / rect.width * 2 - 1, -(event.clientY - rect.top) / rect.height * 2 + 1);
      raycaster.setFromCamera(pointer, camera); const hit = raycaster.intersectObjects(frames.map(f => f.mesh))[0]; return frames.find(f => f.mesh === hit?.object); };
    let start: { x: number; y: number; angle: number } | undefined; let dragged = false;
    const down = (e: PointerEvent) => { start = { x: e.clientX, y: e.clientY, angle: targetAngle }; dragged = false; element.setPointerCapture(e.pointerId); };
    const move = (e: PointerEvent) => {
      if (!start) { element.style.cursor = hitAt(e) ? 'pointer' : 'grab'; return; }
      const dx = e.clientX - start.x, dy = e.clientY - start.y;
      if (Math.hypot(dx, dy) > 6) { if (focused) back(); dragged = true; targetAngle = start.angle + (Math.abs(dx) > Math.abs(dy) ? dx : dy) * .003; }
    };
    const up = (e: PointerEvent) => { if (start && !dragged) { const frame = hitAt(e); if (frame) { if (focused === frame) onOpen(frame.index); else focus(frame); } else if (focused) back(); } start = undefined; };
    const cancel = () => { start = undefined; };
    const wheel = (e: WheelEvent) => { e.preventDefault(); if (focused) back(); targetAngle -= e.deltaY * (e.deltaMode === 1 ? 33 : 1) * .0016; };
    const key = (e: KeyboardEvent) => { if (document.querySelector('[role="dialog"]') || /INPUT|TEXTAREA|SELECT/.test((e.target as HTMLElement)?.tagName)) return;
      if (e.key === 'Escape') back(); if (['ArrowRight', 'ArrowDown', 'ArrowLeft', 'ArrowUp'].includes(e.key)) { e.preventDefault(); step(['ArrowRight', 'ArrowDown'].includes(e.key) ? 1 : -1); } };
    const resize = () => { const { width, height } = element.getBoundingClientRect(); renderer.setSize(width, height); camera.aspect = width / height; camera.fov = width < height ? 70 : 56; camera.updateProjectionMatrix(); };
    const observer = new ResizeObserver(resize); observer.observe(element); resize();
    element.addEventListener('pointerdown', down); element.addEventListener('pointermove', move); element.addEventListener('pointerup', up); element.addEventListener('pointercancel', cancel);
    element.addEventListener('wheel', wheel, { passive: false }); window.addEventListener('keydown', key);
    const lost = (e: Event) => { e.preventDefault(); onFailure(); }; renderer.domElement.addEventListener('webglcontextlost', lost);
    let last = performance.now(); let id = 0;
    const animate = (now: number) => { const dt = Math.min((now - last) / 1000, .1); last = now; const damping = reduced ? 1 : 1 - Math.exp(-dt / .24);
      angle += (targetAngle - angle) * damping; r += (targetR - r) * damping; yaw += (targetYaw - yaw) * damping;
      camera.position.set(r * Math.cos(angle), 1.95, r * Math.sin(angle));
      const tangent = new THREE.Vector3(Math.sin(angle), 0, -Math.cos(angle)); const normal = new THREE.Vector3(Math.cos(angle), 0, Math.sin(angle));
      const direction = tangent.multiplyScalar(Math.cos(yaw)).add(normal.multiplyScalar(Math.sin(yaw)));
      camera.lookAt(camera.position.clone().add(direction)); renderer.render(scene, camera); element.dataset['sceneReady'] = 'true'; id = requestAnimationFrame(animate); };
    id = requestAnimationFrame(animate);
    return () => { cancelAnimationFrame(id); controls.current = null; observer.disconnect(); window.removeEventListener('keydown', key);
      element.removeEventListener('pointerdown', down); element.removeEventListener('pointermove', move); element.removeEventListener('pointerup', up); element.removeEventListener('pointercancel', cancel); element.removeEventListener('wheel', wheel);
      renderer.domElement.removeEventListener('webglcontextlost', lost); resources.forEach(resource => resource.dispose()); renderer.dispose(); renderer.domElement.remove(); };
  }, [photos, controls, onSelect, onOpen, onFailure]);
  return <div ref={host} className="hall-canvas" />;
}
