<!DOCTYPE html>
<html lang="es">
<head><style>
@font-face {
  font-family: "Optimistic";
  font-style: normal;
  font-weight: 400 600;
  font-display: swap;
  src: url("/fonts/OptimisticAI_VF_Optimized.woff2") format("woff2");
}
@font-face {
  font-family: "Optimistic Mono";
  font-style: normal;
  font-weight: 400;
  font-display: swap;
  src: url("/fonts/OptimisticMono_W_TextRegular.woff2") format("woff2");
}
:where(html) {
  font-family: "Optimistic", system-ui, sans-serif;
}
:where(code, pre, kbd, samp) {
  font-family: "Optimistic Mono", ui-monospace, monospace;
}
</style>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Almacén Personajes 3D — Personajes</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; -webkit-tap-highlight-color: transparent; }
    html, body {
      width: 100%; height: 100%; overflow: hidden;
      background: #0d1016; color: #eef2f7;
      font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
      touch-action: none; user-select: none;
    }
    #canvas-wrap { position: fixed; inset: 0; }
    #hud-top {
      position: fixed; top: 10px; left: 10px; right: 10px;
      display: flex; justify-content: space-between; align-items: flex-start;
      gap: 8px; pointer-events: none; z-index: 10;
    }
    .panel {
      background: rgba(12, 16, 24, 0.8);
      border: 1px solid rgba(255, 255, 255, 0.12);
      backdrop-filter: blur(8px);
      border-radius: 10px; padding: 8px 11px;
      pointer-events: auto;
    }
    #titulo-box h1 { font-size: 13px; font-weight: 700; color: #fff; }
    #titulo-box p { font-size: 11px; color: #9fb0c8; margin-top: 2px; }
    #stats-box { font-size: 11px; font-variant-numeric: tabular-nums; display: flex; gap: 10px; align-items: center; }
    .stat b { color: #5ce1e6; font-weight: 700; }
    .fps-ok { color: #4ade80 !important; }
    .fps-mid { color: #facc15 !important; }
    .fps-low { color: #f87171 !important; }
    #hud-bottom {
      position: fixed; bottom: 10px; left: 10px; right: 10px;
      display: flex; flex-direction: column; gap: 6px;
      pointer-events: none; z-index: 10;
    }
    .row {
      display: flex; gap: 6px; overflow-x: auto;
      padding: 2px 0; scrollbar-width: none;
      pointer-events: auto; justify-content: center;
    }
    .row::-webkit-scrollbar { display: none; }
    button {
      background: rgba(18, 24, 36, 0.86);
      color: #dbe6f5; border: 1px solid rgba(255, 255, 255, 0.14);
      border-radius: 8px; padding: 7px 11px;
      font-size: 12px; font-weight: 600; white-space: nowrap;
      cursor: pointer;
    }
    button.active { background: #1d4ed8; border-color: #60a5fa; color: #fff; }
    button.toggle-on { background: #0f766e; border-color: #2dd4bf; color: #fff; }
    button:disabled { opacity: 0.38; cursor: not-allowed; }
    #filas-bar button { background: rgba(38,32,18,0.9); border-color: rgba(216,179,106,0.35); }
    #filas-bar button.active { background: #a97e2a; border-color: #ffd88a; color: #fff; }
    #panel-ai { position: fixed; top: 68px; right: 10px; width: 300px; max-height: calc(100% - 160px); overflow-y: auto; background: rgba(12,16,24,0.92); border: 1px solid rgba(216,179,106,0.35); border-radius: 12px; padding: 12px; z-index: 20; display: none; }
    #panel-ai.visible { display: block; }
    #panel-ai h3 { font-size: 14px; color: #fff; }
    #panel-ai p { font-size: 11px; color: #9fb0c8; margin-top: 3px; line-height: 1.4; }
    #ai-prompt { width: 100%; height: 110px; background: #0b0f16; color: #cbd5e1; border: 1px solid rgba(255,255,255,0.12); border-radius: 8px; padding: 8px; font-size: 11px; font-family: monospace; resize: none; margin-top: 6px; }
    #panel-ai button { width: 100%; margin-top: 6px; }
  </style>
</head>
<body>
  <div id="canvas-wrap"></div>
  <div id="hud-top">
    <div id="titulo-box" class="panel">
      <h1 id="vehiculo-titulo">Almacén Personajes 3D</h1>
      <p id="vehiculo-meta">Cargando almacén... si queda en negro, falta la carpeta personajes/ al lado de este HTML</p>
    </div>
    <div id="stats-box" class="panel">
      <span class="stat">FPS <b id="st-fps">60</b></span>
      <span class="stat">TRIS <b id="st-tris">0</b></span>
      <span class="stat">CALLS <b id="st-calls">0</b></span>
    </div>
  </div>
    <div id="panel-ai">
    <h3 id="ai-nombre">Auto</h3>
    <p id="ai-meta">Ficha Personaje para Google AI Studio</p>
    <p style="color:#fff;font-weight:700;margin-top:8px;">Prompt Personaje para AI Studio:</p>
    <textarea id="ai-prompt" readonly></textarea>
    <button id="btn-copiar-prompt" style="background:#1d4ed8;color:#fff;">Copiar Prompt Personaje para AI Studio</button>
    <button id="btn-copiar-codigo" style="background:#0f766e;color:#fff;">Copiar Código JS del Personaje</button>
    <button id="btn-cerrar-ai">Cerrar ficha</button>
    <p id="ai-estado" style="color:#4ade80;"></p>
  </div>

  <div id="hud-bottom">
    <div id="filas-bar" class="row"></div>
    <div id="vehiculos-bar" class="row"></div>
    <div id="acciones-bar" class="row">
      <button id="btn-cat-todos" class="active">Todos</button>
      <button id="btn-cat-autos">Autos</button>
      <button id="btn-cat-camionetas">Camionetas</button>
      <button id="btn-vista">Vista: General</button>
      <button id="btn-premium">Solo Premium: OFF</button>
      <button id="btn-aislar" disabled>Aislar: OFF</button>
      <button id="btn-girar" class="toggle-on">Girar: ON</button>
      <button id="btn-luz">Luz: Estudio</button>
    </div>
  </div>
  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
  <!-- NÚCLEO COMPARTIDO -->
  <script>
    (function () {
      const registro = [];
      const cache = {};
      function obtenerSombraContactoTex() {
        if (cache.sombraTex) return cache.sombraTex;
        const c = document.createElement('canvas'); c.width = 128; c.height = 128;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(64, 64, 14, 64, 64, 62);
        g.addColorStop(0, 'rgba(0,0,0,0.72)'); g.addColorStop(0.65, 'rgba(0,0,0,0.34)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 128, 128);
        cache.sombraTex = new THREE.CanvasTexture(c); return cache.sombraTex;
      }
      function obtenerBandaNeumaticoTex() {
        if (cache.treadTex) return cache.treadTex;
        const c = document.createElement('canvas'); c.width = 64; c.height = 128;
        const ctx = c.getContext('2d'); ctx.fillStyle = '#383b40'; ctx.fillRect(0, 0, 64, 128);
        ctx.fillStyle = '#181a1e';
        for (let y = 0; y < 128; y += 16) { ctx.fillRect(6, y, 14, 8); ctx.fillRect(25, y + 6, 14, 8); ctx.fillRect(44, y, 14, 8); }
        const tex = new THREE.CanvasTexture(c); tex.wrapS = THREE.RepeatWrapping; tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(1, 6);
        cache.treadTex = tex; return tex;
      }
      function crearPintura(colorHex, metalness = 0.72, roughness = 0.22) {
        return new THREE.MeshPhysicalMaterial({ color: colorHex, metalness, roughness, clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.45 });
      }
      function materiales() {
        if (!cache.gomaMat) {
          cache.gomaMat = new THREE.MeshStandardMaterial({ color: 0x1a1c20, roughness: 0.86, metalness: 0.04, bumpMap: obtenerBandaNeumaticoTex(), bumpScale: 0.012 });
          cache.cromoMat = new THREE.MeshStandardMaterial({ color: 0xe6edf5, metalness: 0.96, roughness: 0.12, envMapIntensity: 1.6 });
          cache.negroMateMat = new THREE.MeshStandardMaterial({ color: 0x17191f, metalness: 0.12, roughness: 0.78 });
          cache.negroBrilloMat = new THREE.MeshPhysicalMaterial({ color: 0x101319, metalness: 0.35, roughness: 0.12, clearcoat: 0.9, clearcoatRoughness: 0.08, envMapIntensity: 1.4 });
          cache.vidrioMat = new THREE.MeshPhysicalMaterial({ color: 0x0b121c, metalness: 0.15, roughness: 0.04, clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.9 });
          cache.discoMat = new THREE.MeshStandardMaterial({ color: 0x8f98a6, metalness: 0.82, roughness: 0.36 });
          cache.faroDelMat = new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xe8f4ff, emissiveIntensity: 1.35, roughness: 0.12 });
          cache.faroTrasMat = new THREE.MeshStandardMaterial({ color: 0xb91c1c, emissive: 0xff1e2d, emissiveIntensity: 1.4, roughness: 0.18 });
        }
        return cache;
      }
      function extruirPerfil(shape, anchoTotal, bevelThickness, bevelSize, curveSegments = 14) {
        const depth = Math.max(0.05, anchoTotal - bevelThickness * 2);
        const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: bevelThickness > 0, bevelThickness, bevelSize, bevelSegments: 3, curveSegments });
        geo.translate(0, 0, -depth / 2); geo.rotateY(-Math.PI / 2); geo.computeVertexNormals(); return geo;
      }
      function crearRueda(opts) {
        const m = materiales(); const r = opts.radio || 0.34; const w = opts.ancho || 0.24; const lado = opts.lado || 1; const rayos = opts.rayos || 5;
        const colorLlanta = opts.colorLlanta !== undefined ? opts.colorLlanta : 0xc8d2de;
        const colorCaliper = opts.colorCaliper !== undefined ? opts.colorCaliper : 0x3b4252;
        const g = new THREE.Group();
        const tireGeo = new THREE.CylinderGeometry(r, r, w, 24); tireGeo.rotateZ(Math.PI / 2);
        const tire = new THREE.Mesh(tireGeo, m.gomaMat); tire.castShadow = true; g.add(tire);
        const rRin = r * 0.65;
        const rinMat = new THREE.MeshStandardMaterial({ color: colorLlanta, metalness: 0.88, roughness: 0.2, envMapIntensity: 1.4 });
        const rinGeo = new THREE.CylinderGeometry(rRin, rRin, w * 0.84, 20); rinGeo.rotateZ(Math.PI / 2); g.add(new THREE.Mesh(rinGeo, m.negroMateMat));
        const aroGeo = new THREE.TorusGeometry(rRin * 0.96, 0.018, 8, 22); aroGeo.rotateY(Math.PI / 2);
        const aro = new THREE.Mesh(aroGeo, rinMat); aro.position.x = lado * (w * 0.44); g.add(aro);
        const rayoGeo = new THREE.BoxGeometry(0.022, rRin * 0.92, 0.036);
        for (let i = 0; i < rayos; i++) { const ang = (i / rayos) * Math.PI * 2; const rayo = new THREE.Mesh(rayoGeo, rinMat); rayo.position.set(lado * (w * 0.41), Math.cos(ang) * rRin * 0.46, Math.sin(ang) * rRin * 0.46); rayo.rotation.x = ang; g.add(rayo); }
        const centroGeo = new THREE.CylinderGeometry(rRin * 0.22, rRin * 0.22, 0.03, 12); centroGeo.rotateZ(Math.PI / 2);
        const centro = new THREE.Mesh(centroGeo, m.cromoMat); centro.position.x = lado * (w * 0.44); g.add(centro);
        const discoGeo = new THREE.CylinderGeometry(rRin * 0.78, rRin * 0.78, 0.024, 16); discoGeo.rotateZ(Math.PI / 2);
        const disco = new THREE.Mesh(discoGeo, m.discoMat); disco.position.x = lado * (w * 0.16); g.add(disco);
        const calMat = new THREE.MeshStandardMaterial({ color: colorCaliper, roughness: 0.35, metalness: 0.4 });
        const cal = new THREE.Mesh(new THREE.BoxGeometry(0.055, rRin * 0.34, rRin * 0.22), calMat); cal.position.set(lado * (w * 0.19), rRin * 0.18, -rRin * 0.48); g.add(cal);
        return g;
      }
      function agregarSombraContacto(grupo, ancho, largo) {
        const mat = new THREE.MeshBasicMaterial({ map: obtenerSombraContactoTex(), transparent: true, depthWrite: false });
        const plano = new THREE.Mesh(new THREE.PlaneGeometry(ancho * 1.28, largo * 1.18), mat);
        plano.rotation.x = -Math.PI / 2; plano.position.y = 0.012; grupo.add(plano);
      }
      function agregarEspejos(grupo, xPos, yPos, zPos, matCarcasa) {
        const m = materiales();
        [-1, 1].forEach((lado) => {
          const esp = new THREE.Group();
          const brazo = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.032, 0.05), m.negroMateMat); brazo.position.set(lado * 0.04, 0, 0); esp.add(brazo);
          const carcasa = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.085, 0.11), matCarcasa); carcasa.position.set(lado * 0.11, 0.02, -0.01); carcasa.castShadow = true; esp.add(carcasa);
          esp.position.set(lado * xPos, yPos, zPos); grupo.add(esp);
        });
      }
      window.PERSONAJE_CORE = { registro, registrar(def) { registro.push(def); }, crearPintura, materiales, extruirPerfil, crearRueda, agregarSombraContacto, agregarEspejos };
    })();
  </script>
  <!-- AUTOS -->
  <script src="personajes/personaje1.js"></script>
  <script src="personajes/personaje2.js"></script>
  <script src="personajes/personaje3.js"></script>
  <script src="personajes/personaje4.js"></script>
  <script src="personajes/personaje5.js"></script>
  <script src="personajes/personaje6.js"></script>
  <script src="personajes/personaje7.js"></script>
  <script src="personajes/personaje8.js"></script>
  <script src="personajes/personaje9.js"></script>
  <script src="personajes/personaje10.js"></script>
  <script src="personajes/personaje11.js"></script>
  <script src="personajes/personaje12.js"></script>
  <script src="personajes/personaje13.js"></script>
  <script src="personajes/personaje14.js"></script>
  <script src="personajes/personaje15.js"></script>
  <!-- PARA LLEGAR A 100: descomentá / agregá así, de a 10 por fila. El grid ya está listo para 100. -->
  <!-- <script src="personajes/auto16.js"></script> ... hasta <script src="personajes/auto100.js"></script> -->
  <!-- CAMIONETAS -->
  <!-- <script src="camionetas/camioneta1.js"></script> -->
  <!-- MOTOR DEL ALMACÉN - CUADRÍCULA 10 x 10 -->
  <script>
    (function () {
      const wrap = document.getElementById('canvas-wrap');
      const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
      renderer.setSize(window.innerWidth, window.innerHeight);
      renderer.outputEncoding = THREE.sRGBEncoding;
      renderer.toneMapping = THREE.ACESFilmicToneMapping;
      renderer.toneMappingExposure = 1.15;
      renderer.shadowMap.enabled = true;
      renderer.shadowMap.type = THREE.PCFSoftShadowMap;
      wrap.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      scene.background = new THREE.Color(0x0d1016);
      // ARREGLO LADO OSCURO: la niebla antes arrancaba a 22m y te los tapaba. Ahora 55-150, no te los oscurece.
      scene.fog = new THREE.Fog(0x0d1016, 35, 120);
      const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 400);
      function crearEntornoEstudio() {
        const envScene = new THREE.Scene(); envScene.background = new THREE.Color(0x161c26);
        const arriba = new THREE.Mesh(new THREE.PlaneGeometry(18, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
        arriba.position.set(0, 8, 0); arriba.rotation.x = Math.PI / 2; envScene.add(arriba);
        const fria = new THREE.Mesh(new THREE.PlaneGeometry(16, 2.5), new THREE.MeshBasicMaterial({ color: 0xaad4ff, side: THREE.DoubleSide }));
        fria.position.set(0, 3.2, 9); envScene.add(fria);
        const calida = new THREE.Mesh(new THREE.PlaneGeometry(16, 2.2), new THREE.MeshBasicMaterial({ color: 0xffe4c4, side: THREE.DoubleSide }));
        calida.position.set(0, 2.8, -9); envScene.add(calida);
        const lateral = new THREE.Mesh(new THREE.PlaneGeometry(14, 3), new THREE.MeshBasicMaterial({ color: 0xdbeafe, side: THREE.DoubleSide }));
        lateral.position.set(10, 3.5, 0); lateral.rotation.y = Math.PI / 2; envScene.add(lateral);
        const pmrem = new THREE.PMREMGenerator(renderer); pmrem.compileEquirectangularShader();
        const tex = pmrem.fromScene(envScene, 0.04).texture; pmrem.dispose(); return tex;
      }
      scene.environment = crearEntornoEstudio();
      const hemi = new THREE.HemisphereLight(0xdce8ff, 0x1a1f2b, 0.95);
      scene.add(hemi);
      const dirLight = new THREE.DirectionalLight(0xfffaf2, 1.35);
      dirLight.position.set(8, 13, 9); dirLight.castShadow = true;
      dirLight.shadow.mapSize.set(2048, 2048);
      dirLight.shadow.camera.near = 2; dirLight.shadow.camera.far = 90;
      dirLight.shadow.camera.left = -45; dirLight.shadow.camera.right = 45;
      dirLight.shadow.camera.top = 45; dirLight.shadow.camera.bottom = -45;
      dirLight.shadow.bias = -0.0005;
      scene.add(dirLight); scene.add(dirLight.target);
      // LUZ DE RELLENO: esta es la que evita el lado oscuro del otro lado de la fila
      const fill = new THREE.DirectionalLight(0xdbeafe, 0.65);
      fill.position.set(-10, 8, -10); scene.add(fill);
      const pisoMat = new THREE.MeshStandardMaterial({ color: 0x11151d, roughness: 0.58, metalness: 0.2 });
      const piso = new THREE.Mesh(new THREE.PlaneGeometry(220, 180), pisoMat);
      piso.rotation.x = -Math.PI / 2; piso.receiveShadow = true; scene.add(piso);
      const grilla = new THREE.GridHelper(200, 100, 0x263246, 0x18202e);
      grilla.position.y = 0.004; scene.add(grilla);
      function crearTexPlato() {
        const c = document.createElement('canvas'); c.width = 256; c.height = 256;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
        g.addColorStop(0, '#272f3d'); g.addColorStop(0.75, '#1b212c'); g.addColorStop(1, '#131820');
        ctx.fillStyle = g; ctx.fillRect(0, 0, 256, 256);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(128, 128, 92, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(128, 128, 52, 0, Math.PI * 2); ctx.stroke();
        return new THREE.CanvasTexture(c);
      }
      const baseMat = new THREE.MeshStandardMaterial({ color: 0x151a24, roughness: 0.45, metalness: 0.6 });
      const tapaMat = new THREE.MeshStandardMaterial({ map: crearTexPlato(), roughness: 0.42, metalness: 0.25 });
      function crearEstructuraPlataforma(diametro) {
        const radio = diametro / 2; const root = new THREE.Group();
        const base = new THREE.Mesh(new THREE.CylinderGeometry(radio + 0.14, radio + 0.26, 0.14, 36), baseMat);
        base.position.y = 0.07; base.receiveShadow = true; root.add(base);
        const aroMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
        const aro = new THREE.Mesh(new THREE.TorusGeometry(radio + 0.06, 0.025, 8, 48), aroMat);
        aro.rotation.x = Math.PI / 2; aro.position.y = 0.145; root.add(aro);
        const plato = new THREE.Group(); plato.position.y = 0.16;
        const disco = new THREE.Mesh(new THREE.CylinderGeometry(radio, radio, 0.04, 36), tapaMat);
        disco.position.y = -0.02; disco.receiveShadow = true; plato.add(disco);
        root.add(plato); return { root, plato, aroMat };
      }
      const plataformas = [];
      let platoVacio = null;
      // ===== CUADRÍCULA 10 x 10 =====
      const COLS = 10;
      const ESPACIO_X = 8.4; // distancia entre columnas
      const ESPACIO_Z = 9.8; // distancia entre filas, enfrente
      // DIAGNÓSTICO: si entrás y ves negro, es porque este HTML está solo sin la carpeta personajes/
      const debugDiv = document.createElement('div');
      debugDiv.id = 'debug-banner';
      debugDiv.style.cssText = 'position:fixed;top:52px;left:10px;right:10px;z-index:30;display:none;background:#7f1d1d;color:#fff;padding:8px 10px;border-radius:8px;font-size:12px;line-height:1.4;';
      document.body.appendChild(debugDiv);
      function mostrarDebug(msg){ debugDiv.style.display='block'; debugDiv.innerHTML = msg; }
      window.addEventListener('error', (e)=>{ mostrarDebug('⚠️ Error JS: ' + (e.message||'desconocido') + ' · Revisá la consola'); });

      // Si no cargó ningún auto, es porque falta la carpeta personajes/ al lado de este HTML
      if (window.PERSONAJE_CORE.registro.length === 0) {
        // Auto demo embebido para que NUNCA quede la pantalla negra, aunque falte personajes/
        window.PERSONAJE_CORE.registrar({
          codigo: 'DEMO', categoria: 'autos', archivo: 'personajes/demo.js (emergencia)',
          nombre: 'Demo - Falta carpeta personajes/', subtitulo: 'Subí este HTML + la carpeta personajes/ juntos',
          largo: 1.0, ancho: 1.0, alto: 1.9,
          crear: function(){
            const g = new THREE.Group(); const m = window.PERSONAJE_CORE.materiales();
            const pintura = window.PERSONAJE_CORE.crearPintura(0xdc2626, 0.7, 0.25);
            // Personaje demo: cuerpo + cabeza, para que nunca quede negro
            const cuerpo = new THREE.Mesh(new THREE.BoxGeometry(0.65, 0.85, 0.35), pintura); cuerpo.position.y = 1.05; cuerpo.castShadow = true; g.add(cuerpo);
            const cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.28, 16, 12), new THREE.MeshStandardMaterial({color:0xf5d0b0, roughness:0.6})); cabeza.position.y = 1.75; cabeza.castShadow = true; g.add(cabeza);
            const pelo = new THREE.Mesh(new THREE.SphereGeometry(0.29, 16, 12), m.negroMateMat); pelo.position.set(0, 1.82, -0.04); pelo.scale.set(1,0.7,1); g.add(pelo);
            [[-0.45,1.05],[0.45,1.05]].forEach(([x,y])=>{ const brazo = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.75, 0.18), pintura); brazo.position.set(x, y, 0); g.add(brazo); });
            [[-0.18,0.35],[0.18,0.35]].forEach(([x,y])=>{ const pierna = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.70, 0.22), m.negroMateMat); pierna.position.set(x, y, 0); g.add(pierna); });
            window.PERSONAJE_CORE.agregarSombraContacto(g, 1.2, 1.2); return g;
          }
        });
        setTimeout(()=> mostrarDebug('⚠️ <b>No se encontró ningún auto.</b> Este HTML está solo, sin la carpeta <b>personajes/</b>.<br>Subí en la misma carpeta: <b>index.html + carpeta personajes/ con personaje1.js...personaje15.js</b>.<br>Por ahora te muestro un auto DEMO rojo para que veas que el almacén sí anda.'), 600);
      }
      const total = window.PERSONAJE_CORE.registro.length;
      const totalFilas = Math.max(1, Math.ceil(total / COLS));
      const gridAncho = COLS * ESPACIO_X;
      const gridFondo = totalFilas * ESPACIO_Z;
      if (total === 0) {
        const vacia = crearEstructuraPlataforma(5.8);
        const marcaFrente = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.02, 0.85), new THREE.MeshBasicMaterial({ color: 0x38bdf8 }));
        marcaFrente.position.set(0, 0.015, 2.2); vacia.plato.add(marcaFrente); scene.add(vacia.root); platoVacio = vacia.plato;
      } else {
        window.PERSONAJE_CORE.registro.forEach((def, idx) => {
          const col = idx % COLS;
          const fila = Math.floor(idx / COLS);
          const posX = (col - (COLS - 1) / 2) * ESPACIO_X;
          const posZ = (fila - (totalFilas - 1) / 2) * ESPACIO_Z;
          const diam = Math.max(5.4, (def.largo || 4.6) + 1.25);
          const p = crearEstructuraPlataforma(diam);
          p.root.position.set(posX, 0, posZ);
          p.plato.add(def.crear()); scene.add(p.root);
          plataformas.push({ def, diametro: diam, posX, posZ, fila, col, root: p.root, plato: p.plato, aroMat: p.aroMat });
        });
      }
      // Cámara inicial: Fila 1 de cerca, no todo el mapa a 60m (ese era el bug del negro)
      const zFila1 = (0 - (totalFilas - 1) / 2) * ESPACIO_Z;
      const state = {
        filtroCat: 'todos', indiceActivo: -1, filaActiva: 0, aislado: false, girar: true, luzModo: 0, vistaAerea: false,
        theta: 0.45, phi: 1.15,
        radius: 13, desiredRadius: 13,
        target: new THREE.Vector3(0, 0.85, zFila1), desiredTarget: new THREE.Vector3(0, 0.85, zFila1)
      };
      const vehBar = document.getElementById('vehiculos-bar');
      const filasBar = document.getElementById('filas-bar');
      const tituloEl = document.getElementById('vehiculo-titulo');
      const metaEl = document.getElementById('vehiculo-meta');
      const btnAislar = document.getElementById('btn-aislar');
      const btnGirar = document.getElementById('btn-girar');
      const btnLuz = document.getElementById('btn-luz');
      const btnVista = document.getElementById('btn-vista');
      function actualizarUI() {
        vehBar.innerHTML = ''; filasBar.innerHTML = '';
        if (plataformas.length === 0) {
          tituloEl.textContent = 'Paso 1 OK · Plataforma lista';
          metaEl.textContent = 'Esperando personajes/personaje1.js · Arrastrá para orbitar y revisá los FPS';
          btnAislar.disabled = true; return;
        }
        // Botones de filas: Fila 1 = primeros 10, Fila 2 = siguientes 10, etc.
        for (let f = 0; f < totalFilas; f++) {
          const desde = f * COLS + 1; const hasta = Math.min((f + 1) * COLS, total);
          const b = document.createElement('button'); b.textContent = 'Fila ' + (f + 1) + ' · ' + desde + '-' + hasta;
          if (state.filaActiva === f) b.classList.add('active');
          b.onclick = () => enfocarFila(f);
          filasBar.appendChild(b);
        }
        const btnFila = document.createElement('button'); btnFila.textContent = 'Todos los personajes';
        if (state.indiceActivo === -1 && state.filaActiva === -1) btnFila.classList.add('active');
        btnFila.onclick = () => enfocar(-1); vehBar.appendChild(btnFila);
        let visibles = 0;
        plataformas.forEach((p, i) => {
          const coincide = state.filtroCat === 'todos' || p.def.categoria === state.filtroCat;
          if (!coincide) { p.root.visible = false; return; }
          visibles++;
          const btn = document.createElement('button'); btn.textContent = p.def.codigo + ' · ' + p.def.nombre;
          if (state.indiceActivo === i) btn.classList.add('active');
          btn.onclick = () => enfocar(i); vehBar.appendChild(btn);
          p.root.visible = (state.aislado && state.indiceActivo !== -1) ? (i === state.indiceActivo) : true;
          p.aroMat.color.setHex(state.indiceActivo === i ? 0x60a5fa : 0x2563eb);
        });
        if (state.indiceActivo === -1 && state.filaActiva === -1) {
          tituloEl.textContent = 'Almacén Personajes en Cuadrícula (' + visibles + ' / ' + total + ') · ' + totalFilas + ' filas de 10';
          metaEl.textContent = '10 por fila · Elegí una Fila o un auto para inspeccionar';
          btnAislar.disabled = true;
        } else if (state.filaActiva !== -1 && state.indiceActivo === -1) {
          tituloEl.textContent = 'Fila ' + (state.filaActiva + 1) + ' · 10 autos';
          metaEl.textContent = 'Fila ' + (state.filaActiva + 1) + ' de ' + totalFilas + ' · Arrastrá para verla de cerca';
          btnAislar.disabled = true;
        } else {
          const d = plataformas[state.indiceActivo].def;
          tituloEl.textContent = d.nombre + ' (' + d.archivo + ')';
          metaEl.textContent = d.largo.toFixed(2) + 'm × ' + d.ancho.toFixed(2) + 'm × ' + d.alto.toFixed(2) + 'm · ' + d.subtitulo + ' · Fila ' + (plataformas[state.indiceActivo].fila + 1);
          btnAislar.disabled = false;
        }
        btnAislar.textContent = 'Aislar: ' + (state.aislado ? 'ON' : 'OFF');
        btnAislar.classList.toggle('toggle-on', state.aislado);
      }
      function enfocar(idx) {
        state.indiceActivo = idx; state.filaActiva = -1; state.vistaAerea = false; btnVista.textContent = 'Vista: General';
        if (idx === -1) {
          state.aislado = false;
          state.desiredTarget.set(0, 0.85, 0);
          state.desiredRadius = Math.min(28, Math.max(14, Math.max(gridAncho, gridFondo) * 0.55));
        } else {
          const p = plataformas[idx];
          state.desiredTarget.set(p.posX, 0.82, p.posZ);
          state.desiredRadius = p.diametro * 1.15;
        }
        actualizarUI();
      }
      function enfocarFila(f) {
        state.filaActiva = f; state.indiceActivo = -1; state.aislado = false; state.vistaAerea = false; btnVista.textContent = 'Vista: General';
        // Centro de esa fila: X=0, Z de la fila
        const zFila = (f - (totalFilas - 1) / 2) * ESPACIO_Z;
        state.desiredTarget.set(0, 0.85, zFila);
        state.desiredRadius = Math.max(10, gridAncho * 0.68);
        actualizarUI();
      }
      function setCategoria(cat) {
        state.filtroCat = cat; state.indiceActivo = -1; state.filaActiva = -1; state.aislado = false;
        document.getElementById('btn-cat-todos').classList.toggle('active', cat === 'todos');
        document.getElementById('btn-cat-autos').classList.toggle('active', cat === 'autos');
        document.getElementById('btn-cat-camionetas').classList.toggle('active', cat === 'camionetas');
        enfocar(-1);
      }
      document.getElementById('btn-cat-todos').onclick = () => setCategoria('todos');
      document.getElementById('btn-cat-autos').onclick = () => setCategoria('autos');
      document.getElementById('btn-cat-camionetas').onclick = () => setCategoria('camionetas');
      btnAislar.onclick = () => { if (state.indiceActivo === -1) return; state.aislado = !state.aislado; actualizarUI(); };
      btnGirar.onclick = () => { state.girar = !state.girar; btnGirar.textContent = 'Girar: ' + (state.girar ? 'ON' : 'OFF'); btnGirar.classList.toggle('toggle-on', state.girar); };
      btnVista.onclick = () => {
        state.vistaAerea = !state.vistaAerea;
        if (state.vistaAerea) {
          state.desiredTarget.set(0, 0.5, 0);
          state.desiredRadius = Math.min(45, Math.max(gridAncho, gridFondo) * 0.85);
          state.phi = 0.35; // casi desde arriba, se ve toda la cuadrícula
          btnVista.textContent = 'Vista: Aérea';
        } else {
          state.phi = 1.15; state.desiredTarget.set(0, 0.85, 0);
          state.desiredRadius = Math.min(28, Math.max(14, Math.max(gridAncho, gridFondo) * 0.55));
          btnVista.textContent = 'Vista: General';
        }
      };
      const presetsLuz = [
        { nombre: 'Estudio', bg: 0x0d1016, piso: 0x11151d, hemi: 0.95, dir: 1.35, exp: 1.15, faros: 1.35 },
        { nombre: 'Día',     bg: 0xcbd7e6, piso: 0x7b8594, hemi: 1.05, dir: 1.65, exp: 1.05, faros: 0.65 },
        { nombre: 'Noche',   bg: 0x05070c, piso: 0x090c12, hemi: 0.34, dir: 0.55, exp: 1.18, faros: 2.6 }
      ];
      btnLuz.onclick = () => {
        state.luzModo = (state.luzModo + 1) % presetsLuz.length;
        const p = presetsLuz[state.luzModo];
        scene.background.setHex(p.bg); scene.fog.color.setHex(p.bg);
        pisoMat.color.setHex(p.piso); hemi.intensity = p.hemi; dirLight.intensity = p.dir; renderer.toneMappingExposure = p.exp;
        const m = window.PERSONAJE_CORE.materiales(); m.faroDelMat.emissiveIntensity = p.faros; m.faroTrasMat.emissiveIntensity = p.faros * 1.05;
        btnLuz.textContent = 'Luz: ' + p.nombre;
      };
      let dragging = false, lastX = 0, lastY = 0, pinchDist = 0;
      const dom = renderer.domElement;
      dom.addEventListener('pointerdown', (e) => { if (e.isPrimary) { dragging = true; lastX = e.clientX; lastY = e.clientY; } });
      window.addEventListener('pointermove', (e) => {
        if (!dragging || pinchDist > 0) return;
        state.theta -= (e.clientX - lastX) * 0.0065;
        state.phi = Math.max(0.22, Math.min(Math.PI * 0.465, state.phi - (e.clientY - lastY) * 0.0055));
        lastX = e.clientX; lastY = e.clientY;
      });
      window.addEventListener('pointerup', () => { dragging = false; });
      dom.addEventListener('touchstart', (e) => { if (e.touches.length === 2) { dragging = false; pinchDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY); } }, { passive: true });
      dom.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2) {
          const d = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
          if (pinchDist > 0) state.desiredRadius = Math.max(3.4, Math.min(120, state.desiredRadius * (pinchDist / d)));
          pinchDist = d;
        }
      }, { passive: true });
      dom.addEventListener('touchend', () => { pinchDist = 0; });
      dom.addEventListener('wheel', (e) => { state.desiredRadius = Math.max(3.4, Math.min(120, state.desiredRadius + e.deltaY * 0.008)); }, { passive: true });
      window.addEventListener('resize', () => { camera.aspect = window.innerWidth / window.innerHeight; camera.updateProjectionMatrix(); renderer.setSize(window.innerWidth, window.innerHeight); });
      const fpsEl = document.getElementById('st-fps'); const trisEl = document.getElementById('st-tris'); const callsEl = document.getElementById('st-calls');
      let lastTime = performance.now(), frames = 0, fpsTimer = 0;

      // Panel AI Studio - versión segura, no reasigna enfocar
      const FICHAS_AI = { 'P1':{estilo:'Guardia / NPC',nivel:'PREMIUM'}, 'P2':{estilo:'Héroe',nivel:'PREMIUM'}, 'P3':{estilo:'Villano',nivel:'PREMIUM'} };
      function getFicha(def){ return FICHAS_AI[def.codigo] || {estilo:'Personaje de colección', nivel:'ESTÁNDAR'}; }
      function generarPromptAI(def){ const f=getFicha(def); return 'Integra este personaje en un juego Three.js.\n\nAuto: '+def.nombre+' ('+def.codigo+') - '+f.estilo+' - '+f.nivel+'\nArchivo: '+def.archivo+'\nMedidas: '+def.largo.toFixed(2)+'m x '+def.ancho.toFixed(2)+'m x '+def.alto.toFixed(2)+'m, base en y=0.\n\nRequisitos:\n- Usar window.PERSONAJE_CORE\n- Mantener 60fps en Samsung S10+ Exynos\n- No cambiar diseño ni proporciones\n- Incluir el código de '+def.archivo+' tal cual está en el almacén.'; }
      function mostrarFichaAI(idx){ const panel=document.getElementById('panel-ai'); if(idx===-1){ panel.classList.remove('visible'); return; } const def=plataformas[idx].def; const f=getFicha(def); document.getElementById('ai-nombre').textContent=def.nombre+' ('+def.codigo+')'; document.getElementById('ai-meta').textContent=f.estilo+' · '+f.nivel+' · '+def.largo.toFixed(2)+'m x '+def.ancho.toFixed(2)+'m x '+def.alto.toFixed(2)+'m · '+def.subtitulo; document.getElementById('ai-prompt').value=generarPromptAI(def); document.getElementById('ai-estado').textContent=''; panel.classList.add('visible'); }
      document.getElementById('btn-copiar-prompt').onclick = async ()=>{ const t=document.getElementById('ai-prompt').value; try{ await navigator.clipboard.writeText(t); document.getElementById('ai-estado').textContent='✓ Prompt copiado'; }catch(e){ document.getElementById('ai-prompt').select(); document.execCommand('copy'); document.getElementById('ai-estado').textContent='✓ Prompt copiado'; } };
      document.getElementById('btn-copiar-codigo').onclick = async ()=>{ if(state.indiceActivo===-1) return; const def=plataformas[state.indiceActivo].def; try{ const r=await fetch(def.archivo); const txt=await r.text(); await navigator.clipboard.writeText(txt); document.getElementById('ai-estado').textContent='✓ Código copiado ('+txt.length+' caracteres)'; }catch(e){ document.getElementById('ai-estado').textContent='No se pudo leer '+def.archivo+' - copialo manual desde la carpeta personajes/'; } };
      document.getElementById('btn-cerrar-ai').onclick = ()=> document.getElementById('panel-ai').classList.remove('visible');
      let soloPremium=false;
      document.getElementById('btn-premium').onclick = (e)=>{ soloPremium=!soloPremium; e.target.textContent='Solo Premium: '+(soloPremium?'ON':'OFF'); e.target.classList.toggle('toggle-on', soloPremium); plataformas.forEach(p=>{ const esPremium=getFicha(p.def).nivel.includes('PREMIUM'); let vis = soloPremium ? esPremium : true; if(state.filtroCat!=='todos' && p.def.categoria!==state.filtroCat) vis=false; p.root.visible=vis; }); };

      // Mostrar ficha cuando se enfoca un auto: parcheamos enfocar original llamando a mostrarFichaAI dentro de actualizarUI
      let _actualizarOrig = actualizarUI;
      actualizarUI = function(){ _actualizarOrig(); if(state.indiceActivo!==-1) mostrarFichaAI(state.indiceActivo); else document.getElementById('panel-ai').classList.remove('visible'); };
      actualizarUI();
      function animate(now) {
        requestAnimationFrame(animate);
        const dt = Math.min(0.05, (now - lastTime) / 1000); lastTime = now;
        // OPTIMIZACIÓN 100 AUTOS: solo giran los visibles, no los 100
        if (state.girar) {
          if (platoVacio) platoVacio.rotation.y += dt * 0.36;
          for (let i = 0; i < plataformas.length; i++) { if (plataformas[i].root.visible) plataformas[i].plato.rotation.y += dt * 0.36; }
        }
        // La sombra sigue a la cámara, así no se pierde cuando te alejás en la cuadrícula
        dirLight.position.set(state.target.x + 8, 13, state.target.z + 9);
        dirLight.target.position.set(state.target.x, 0, state.target.z);
        const lerpK = 1 - Math.exp(-dt * 6.5);
        state.target.lerp(state.desiredTarget, lerpK);
        state.radius += (state.desiredRadius - state.radius) * lerpK;
        const sinP = Math.sin(state.phi);
        camera.position.set(state.target.x + state.radius * sinP * Math.sin(state.theta), state.target.y + state.radius * Math.cos(state.phi), state.target.z + state.radius * sinP * Math.cos(state.theta));
        camera.lookAt(state.target);
        renderer.render(scene, camera);
        frames++; fpsTimer += dt;
        if (fpsTimer >= 0.45) {
          const fps = Math.round(frames / fpsTimer);
          fpsEl.textContent = fps; fpsEl.className = fps >= 54 ? 'fps-ok' : (fps >= 40 ? 'fps-mid' : 'fps-low');
          trisEl.textContent = renderer.info.render.triangles.toLocaleString('es-AR'); callsEl.textContent = renderer.info.render.calls;
          frames = 0; fpsTimer = 0;
        }
      }
      requestAnimationFrame(animate);
    })();
  </script>
<script>(function(){var loc=location.href.replace(/#.*$/,"");var ATTR_NAMES=["data-product-id","data-productid","data-product_id","product-id","productid","product_id","data-source-entity-id","source-entity-id","source_entity_id","data-product","data-metadata","data-meta"];var DATASET_KEYS=["productId","productid","product_id","sourceEntityId","sourceentityid","source_entity_id","product","metadata","meta"];function readProductId(value){if(typeof value!=="string"||value.length===0)return null;if(/^[0-9]{6,}$/.test(value))return value;var match=value.match(/(?:product(?:_|-)?id|source(?:_|-)?entity(?:_|-)?id)["'=:\s]+([0-9]{6,})/i);return match?match[1]:null}function extractProductId(start){for(var node=start;node&&node!==document.body;node=node.parentElement){for(var i=0;i<ATTR_NAMES.length;i++){var attrValue=node.getAttribute&&node.getAttribute(ATTR_NAMES[i]);var attrProductId=readProductId(attrValue);if(attrProductId)return attrProductId}var dataset=node.dataset||null;if(dataset){for(var j=0;j<DATASET_KEYS.length;j++){var dataValue=dataset[DATASET_KEYS[j]];var dataProductId=readProductId(dataValue);if(dataProductId)return dataProductId}}}return null}function isInlineMediaSlotElement(node){return !!(node&&node.getAttribute&&node.getAttribute("data-clippy-inline-media-slot")!==null)}function findInlineMediaSlot(start){for(var node=start;node&&node!==document.body;node=node.parentElement){if(isInlineMediaSlotElement(node))return node}return null}function readInlineMediaUrl(node){if(!node)return null;return node.getAttribute&&((node.getAttribute("data-clippy-inline-media-url")||node.getAttribute("data-url")||node.getAttribute("data_url")))||node.href||null}function stripHash(url){return String(url).replace(/#.*$/,"")}function urlsMatch(a,b){if(!a||!b)return false;try{return stripHash(new URL(a,loc).href)===stripHash(new URL(b,loc).href)}catch(_){return stripHash(a)===stripHash(b)}}function isFirstPartyReelUrl(value){try{var url=new URL(value,loc);if(url.protocol!=="https:")return false;var host=url.hostname.toLowerCase();var supported=host==="instagram.com"||host.endsWith(".instagram.com")||host==="facebook.com"||host.endsWith(".facebook.com");return supported&&/\/reels?\//i.test(url.pathname)}catch(_){return false}}function isInlineMediaUrlClick(node,href){var slot=findInlineMediaSlot(node);if(!slot)return false;var slotUrl=readInlineMediaUrl(slot);if(slotUrl)return urlsMatch(href,slotUrl);return isFirstPartyReelUrl(href)}function findDataHref(start){for(var node=start;node&&node!==document.body;node=node.parentElement){if(node.getAttribute){var href=node.getAttribute("data-href")||node.getAttribute("data-url");if(href)return{href:href,node:node}}}return null}var nativeOpen=window.open;window.open=function(url){if(parent!==window&&typeof url==="string"&&/^https?:\/\//.test(url)){parent.postMessage({type:"ecto:usercontent-link-click",href:url},"*");return null}return nativeOpen?nativeOpen.apply(window,arguments):null};document.addEventListener("click",function(e){var target=e.target instanceof Element?e.target:null;if(!target)return;if(parent===window)return;var a=target.closest?target.closest("a[href]"):null;if(a&&a.href&&/^https?:\/\//.test(a.href)&&a.href.replace(/#.*$/,"")!==loc){if(isInlineMediaUrlClick(a,a.href))return;var productId=extractProductId(target)||extractProductId(a);if(productId){e.preventDefault();parent.postMessage({type:"ecto-artifact-link-click",productId:productId},"*");return}e.preventDefault();parent.postMessage({type:"ecto:usercontent-link-click",href:a.href},"*");return}var dataHref=findDataHref(target);if(dataHref&&/^https?:\/\//.test(dataHref.href)&&dataHref.href.replace(/#.*$/,"")!==loc){if(isInlineMediaUrlClick(dataHref.node,dataHref.href))return;e.preventDefault();parent.postMessage({type:"ecto:usercontent-link-click",href:dataHref.href},"*")}},true)})();</script><script>(function(){var FOCUS_TYPE="ecto:artifact-focus-request";var CLOSE_TYPE="ecto:artifact-close-request";function focusArtifactDocument(){var body=document.body;if(!body)return;try{window.focus();}catch(e){}if(!body.hasAttribute("tabindex"))body.setAttribute("tabindex","-1");try{body.focus({preventScroll:true});}catch(e){try{body.focus();}catch(e2){}}}window.addEventListener("message",function(event){if(event.source!==window.parent)return;var data=event.data;if(!data||typeof data!=="object"||data.type!==FOCUS_TYPE)return;if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",focusArtifactDocument,{once:true});return;}focusArtifactDocument();});window.addEventListener("keydown",function(event){if(event.key!=="Escape")return;window.setTimeout(function(){if(event.defaultPrevented)return;window.parent.postMessage({type:CLOSE_TYPE},"*");},0);});})();</script></body>
</html>
