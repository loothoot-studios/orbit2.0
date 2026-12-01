<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Almacén 3D — Automóviles y Camionetas</title>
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

    #stats-box {
      font-size: 11px; font-variant-numeric: tabular-nums;
      display: flex; gap: 10px; align-items: center;
    }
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
  </style>
</head>
<body>
  <div id="canvas-wrap"></div>

  <div id="hud-top">
    <div id="titulo-box" class="panel">
      <h1 id="vehiculo-titulo">Almacén 3D</h1>
      <p id="vehiculo-meta">Inicializando...</p>
    </div>
    <div id="stats-box" class="panel">
      <span class="stat">FPS <b id="st-fps">60</b></span>
      <span class="stat">TRIS <b id="st-tris">0</b></span>
      <span class="stat">CALLS <b id="st-calls">0</b></span>
    </div>
  </div>

  <div id="hud-bottom">
    <div id="vehiculos-bar" class="row"></div>
    <div id="acciones-bar" class="row">
      <button id="btn-cat-todos" class="active">Todos</button>
      <button id="btn-cat-autos">Autos</button>
      <button id="btn-cat-camionetas">Camionetas</button>
      <button id="btn-aislar" disabled>Aislar: OFF</button>
      <button id="btn-girar" class="toggle-on">Girar: ON</button>
      <button id="btn-luz">Luz: Estudio</button>
    </div>
  </div>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

  <!-- NÚCLEO COMPARTIDO DE MATERIALES PBR Y PIEZAS BASE -->
  <script>
    (function () {
      const registro = [];
      const cache = {};

      function obtenerSombraContactoTex() {
        if (cache.sombraTex) return cache.sombraTex;
        const c = document.createElement('canvas');
        c.width = 128; c.height = 128;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(64, 64, 14, 64, 64, 62);
        g.addColorStop(0, 'rgba(0,0,0,0.72)');
        g.addColorStop(0.65, 'rgba(0,0,0,0.34)');
        g.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 128, 128);
        cache.sombraTex = new THREE.CanvasTexture(c);
        return cache.sombraTex;
      }

      function obtenerBandaNeumaticoTex() {
        if (cache.treadTex) return cache.treadTex;
        const c = document.createElement('canvas');
        c.width = 64; c.height = 128;
        const ctx = c.getContext('2d');
        ctx.fillStyle = '#383b40';
        ctx.fillRect(0, 0, 64, 128);
        ctx.fillStyle = '#181a1e';
        for (let y = 0; y < 128; y += 16) {
          ctx.fillRect(6, y, 14, 8);
          ctx.fillRect(25, y + 6, 14, 8);
          ctx.fillRect(44, y, 14, 8);
        }
        const tex = new THREE.CanvasTexture(c);
        tex.wrapS = THREE.RepeatWrapping;
        tex.wrapT = THREE.RepeatWrapping;
        tex.repeat.set(1, 6);
        cache.treadTex = tex;
        return tex;
      }

      function crearPintura(colorHex, metalness = 0.72, roughness = 0.22) {
        return new THREE.MeshPhysicalMaterial({
          color: colorHex,
          metalness,
          roughness,
          clearcoat: 1.0,
          clearcoatRoughness: 0.06,
          envMapIntensity: 1.45
        });
      }

      function materiales() {
        if (!cache.gomaMat) {
          cache.gomaMat = new THREE.MeshStandardMaterial({
            color: 0x1a1c20, roughness: 0.86, metalness: 0.04,
            bumpMap: obtenerBandaNeumaticoTex(), bumpScale: 0.012
          });
          cache.cromoMat = new THREE.MeshStandardMaterial({
            color: 0xe6edf5, metalness: 0.96, roughness: 0.12, envMapIntensity: 1.6
          });
          cache.negroMateMat = new THREE.MeshStandardMaterial({
            color: 0x17191f, metalness: 0.12, roughness: 0.78
          });
          cache.negroBrilloMat = new THREE.MeshPhysicalMaterial({
            color: 0x101319, metalness: 0.35, roughness: 0.12,
            clearcoat: 0.9, clearcoatRoughness: 0.08, envMapIntensity: 1.4
          });
          cache.vidrioMat = new THREE.MeshPhysicalMaterial({
            color: 0x0b121c, metalness: 0.15, roughness: 0.04,
            clearcoat: 1.0, clearcoatRoughness: 0.03, envMapIntensity: 1.9
          });
          cache.discoMat = new THREE.MeshStandardMaterial({
            color: 0x8f98a6, metalness: 0.82, roughness: 0.36
          });
          cache.faroDelMat = new THREE.MeshStandardMaterial({
            color: 0xffffff, emissive: 0xe8f4ff, emissiveIntensity: 1.35, roughness: 0.12
          });
          cache.faroTrasMat = new THREE.MeshStandardMaterial({
            color: 0xb91c1c, emissive: 0xff1e2d, emissiveIntensity: 1.4, roughness: 0.18
          });
        }
        return cache;
      }

      function extruirPerfil(shape, anchoTotal, bevelThickness, bevelSize, curveSegments = 14) {
        const depth = Math.max(0.05, anchoTotal - bevelThickness * 2);
        const geo = new THREE.ExtrudeGeometry(shape, {
          depth,
          bevelEnabled: bevelThickness > 0,
          bevelThickness,
          bevelSize,
          bevelSegments: 3,
          curveSegments
        });
        geo.translate(0, 0, -depth / 2);
        geo.rotateY(-Math.PI / 2);
        geo.computeVertexNormals();
        return geo;
      }

      function crearRueda(opts) {
        const m = materiales();
        const r = opts.radio || 0.34;
        const w = opts.ancho || 0.24;
        const lado = opts.lado || 1;
        const rayos = opts.rayos || 5;
        const colorLlanta = opts.colorLlanta !== undefined ? opts.colorLlanta : 0xc8d2de;
        const colorCaliper = opts.colorCaliper !== undefined ? opts.colorCaliper : 0x3b4252;

        const g = new THREE.Group();

        const tireGeo = new THREE.CylinderGeometry(r, r, w, 24);
        tireGeo.rotateZ(Math.PI / 2);
        const tire = new THREE.Mesh(tireGeo, m.gomaMat);
        tire.castShadow = true;
        g.add(tire);

        const rRin = r * 0.65;
        const rinMat = new THREE.MeshStandardMaterial({
          color: colorLlanta, metalness: 0.88, roughness: 0.2, envMapIntensity: 1.4
        });

        const rinGeo = new THREE.CylinderGeometry(rRin, rRin, w * 0.84, 20);
        rinGeo.rotateZ(Math.PI / 2);
        g.add(new THREE.Mesh(rinGeo, m.negroMateMat));

        const aroGeo = new THREE.TorusGeometry(rRin * 0.96, 0.018, 8, 22);
        aroGeo.rotateY(Math.PI / 2);
        const aro = new THREE.Mesh(aroGeo, rinMat);
        aro.position.x = lado * (w * 0.44);
        g.add(aro);

        const rayoGeo = new THREE.BoxGeometry(0.022, rRin * 0.92, 0.036);
        for (let i = 0; i < rayos; i++) {
          const ang = (i / rayos) * Math.PI * 2;
          const rayo = new THREE.Mesh(rayoGeo, rinMat);
          rayo.position.set(lado * (w * 0.41), Math.cos(ang) * rRin * 0.46, Math.sin(ang) * rRin * 0.46);
          rayo.rotation.x = ang;
          g.add(rayo);
        }

        const centroGeo = new THREE.CylinderGeometry(rRin * 0.22, rRin * 0.22, 0.03, 12);
        centroGeo.rotateZ(Math.PI / 2);
        const centro = new THREE.Mesh(centroGeo, m.cromoMat);
        centro.position.x = lado * (w * 0.44);
        g.add(centro);

        const discoGeo = new THREE.CylinderGeometry(rRin * 0.78, rRin * 0.78, 0.024, 16);
        discoGeo.rotateZ(Math.PI / 2);
        const disco = new THREE.Mesh(discoGeo, m.discoMat);
        disco.position.x = lado * (w * 0.16);
        g.add(disco);

        const calMat = new THREE.MeshStandardMaterial({ color: colorCaliper, roughness: 0.35, metalness: 0.4 });
        const cal = new THREE.Mesh(new THREE.BoxGeometry(0.055, rRin * 0.34, rRin * 0.22), calMat);
        cal.position.set(lado * (w * 0.19), rRin * 0.18, -rRin * 0.48);
        g.add(cal);

        return g;
      }

      function agregarSombraContacto(grupo, ancho, largo) {
        const mat = new THREE.MeshBasicMaterial({
          map: obtenerSombraContactoTex(), transparent: true, depthWrite: false
        });
        const plano = new THREE.Mesh(new THREE.PlaneGeometry(ancho * 1.28, largo * 1.18), mat);
        plano.rotation.x = -Math.PI / 2;
        plano.position.y = 0.012;
        grupo.add(plano);
      }

      function agregarEspejos(grupo, xPos, yPos, zPos, matCarcasa) {
        const m = materiales();
        [-1, 1].forEach((lado) => {
          const esp = new THREE.Group();
          const brazo = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.032, 0.05), m.negroMateMat);
          brazo.position.set(lado * 0.04, 0, 0);
          esp.add(brazo);
          const carcasa = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.085, 0.11), matCarcasa);
          carcasa.position.set(lado * 0.11, 0.02, -0.01);
          carcasa.castShadow = true;
          esp.add(carcasa);
          esp.position.set(lado * xPos, yPos, zPos);
          grupo.add(esp);
        });
      }

      window.VEHICULO_CORE = {
        registro,
        registrar(def) { registro.push(def); },
        crearPintura,
        materiales,
        extruirPerfil,
        crearRueda,
        agregarSombraContacto,
        agregarEspejos
      };
    })();
  </script>

  <!-- AUTOS (aparecen solos apenas subas cada archivo en la carpeta autos/) -->
  <script src="autos/auto1.js"></script>
  <script src="autos/auto2.js"></script>
  <script src="autos/auto3.js"></script>

  <!-- CAMIONETAS (los sumamos después de terminar los 3 autos) -->
  <!-- <script src="camionetas/camioneta1.js"></script> -->

  <!-- MOTOR DEL ALMACÉN GIRATORIO (60 FPS S10+ EXYNOS) -->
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
      scene.fog = new THREE.Fog(0x0d1016, 22, 58);

      const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);

      // Entorno de estudio con softboxes reflejados (evita el look plástico)
      function crearEntornoEstudio() {
        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(0x161c26);

        const arriba = new THREE.Mesh(
          new THREE.PlaneGeometry(18, 10),
          new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide })
        );
        arriba.position.set(0, 8, 0);
        arriba.rotation.x = Math.PI / 2;
        envScene.add(arriba);

        const fria = new THREE.Mesh(
          new THREE.PlaneGeometry(16, 2.5),
          new THREE.MeshBasicMaterial({ color: 0xaad4ff, side: THREE.DoubleSide })
        );
        fria.position.set(0, 3.2, 9);
        envScene.add(fria);

        const calida = new THREE.Mesh(
          new THREE.PlaneGeometry(16, 2.2),
          new THREE.MeshBasicMaterial({ color: 0xffe4c4, side: THREE.DoubleSide })
        );
        calida.position.set(0, 2.8, -9);
        envScene.add(calida);

        const lateral = new THREE.Mesh(
          new THREE.PlaneGeometry(14, 3),
          new THREE.MeshBasicMaterial({ color: 0xdbeafe, side: THREE.DoubleSide })
        );
        lateral.position.set(10, 3.5, 0);
        lateral.rotation.y = Math.PI / 2;
        envScene.add(lateral);

        const pmrem = new THREE.PMREMGenerator(renderer);
        pmrem.compileEquirectangularShader();
        const tex = pmrem.fromScene(envScene, 0.04).texture;
        pmrem.dispose();
        return tex;
      }
      scene.environment = crearEntornoEstudio();

      const hemi = new THREE.HemisphereLight(0xdce8ff, 0x1a1f2b, 0.72);
      scene.add(hemi);

      const dirLight = new THREE.DirectionalLight(0xfffaf2, 1.35);
      dirLight.position.set(8, 13, 9);
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.set(1024, 1024);
      dirLight.shadow.camera.near = 2;
      dirLight.shadow.camera.far = 42;
      dirLight.shadow.camera.left = -16;
      dirLight.shadow.camera.right = 16;
      dirLight.shadow.camera.top = 12;
      dirLight.shadow.camera.bottom = -12;
      dirLight.shadow.bias = -0.0005;
      scene.add(dirLight);

      const pisoMat = new THREE.MeshStandardMaterial({ color: 0x11151d, roughness: 0.58, metalness: 0.2 });
      const piso = new THREE.Mesh(new THREE.PlaneGeometry(90, 60), pisoMat);
      piso.rotation.x = -Math.PI / 2;
      piso.receiveShadow = true;
      scene.add(piso);

      const grilla = new THREE.GridHelper(60, 60, 0x263246, 0x18202e);
      grilla.position.y = 0.004;
      scene.add(grilla);

      function crearTexPlato() {
        const c = document.createElement('canvas');
        c.width = 256; c.height = 256;
        const ctx = c.getContext('2d');
        const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 128);
        g.addColorStop(0, '#272f3d');
        g.addColorStop(0.75, '#1b212c');
        g.addColorStop(1, '#131820');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, 256, 256);
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(128, 128, 92, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath(); ctx.arc(128, 128, 52, 0, Math.PI * 2); ctx.stroke();
        return new THREE.CanvasTexture(c);
      }

      const baseMat = new THREE.MeshStandardMaterial({ color: 0x151a24, roughness: 0.45, metalness: 0.6 });
      const tapaMat = new THREE.MeshStandardMaterial({ map: crearTexPlato(), roughness: 0.42, metalness: 0.25 });

      function crearEstructuraPlataforma(diametro) {
        const radio = diametro / 2;
        const root = new THREE.Group();

        const base = new THREE.Mesh(
          new THREE.CylinderGeometry(radio + 0.14, radio + 0.26, 0.14, 36),
          baseMat
        );
        base.position.y = 0.07;
        base.receiveShadow = true;
        root.add(base);

        const aroMat = new THREE.MeshBasicMaterial({ color: 0x38bdf8 });
        const aro = new THREE.Mesh(
          new THREE.TorusGeometry(radio + 0.06, 0.025, 8, 48),
          aroMat
        );
        aro.rotation.x = Math.PI / 2;
        aro.position.y = 0.145;
        root.add(aro);

        const plato = new THREE.Group();
        plato.position.y = 0.16;

        const disco = new THREE.Mesh(
          new THREE.CylinderGeometry(radio, radio, 0.04, 36),
          tapaMat
        );
        disco.position.y = -0.02;
        disco.receiveShadow = true;
        plato.add(disco);

        root.add(plato);
        return { root, plato, aroMat };
      }

      const plataformas = [];
      let platoVacio = null;
      const separacion = 1.8;
      let cursorX = 0;

      if (window.VEHICULO_CORE.registro.length === 0) {
        // Muestra una plataforma giratoria vacía para verificar el Paso 1
        const vacia = crearEstructuraPlataforma(5.8);
        const marcaFrente = new THREE.Mesh(
          new THREE.BoxGeometry(0.18, 0.02, 0.85),
          new THREE.MeshBasicMaterial({ color: 0x38bdf8 })
        );
        marcaFrente.position.set(0, 0.015, 2.2);
        vacia.plato.add(marcaFrente);
        scene.add(vacia.root);
        platoVacio = vacia.plato;
      } else {
        window.VEHICULO_CORE.registro.forEach((def, idx) => {
          const diam = Math.max(5.4, (def.largo || 4.6) + 1.25);
          const radio = diam / 2;
          if (idx > 0) cursorX += (plataformas[idx - 1].diametro / 2) + radio + separacion;

          const p = crearEstructuraPlataforma(diam);
          p.root.position.set(cursorX, 0, 0);
          p.plato.add(def.crear());
          scene.add(p.root);

          plataformas.push({
            def, diametro: diam, posX: cursorX,
            root: p.root, plato: p.plato, aroMat: p.aroMat
          });
        });
      }

      let anchoFila = 7.5;
      if (plataformas.length > 0) {
        const minX = plataformas[0].posX - plataformas[0].diametro / 2;
        const maxX = plataformas[plataformas.length - 1].posX + plataformas[plataformas.length - 1].diametro / 2;
        const centro = (minX + maxX) / 2;
        anchoFila = maxX - minX;
        plataformas.forEach((p) => {
          p.posX -= centro;
          p.root.position.x = p.posX;
        });
      }

      const state = {
        filtroCat: 'todos',
        indiceActivo: -1,
        aislado: false,
        girar: true,
        luzModo: 0,
        theta: 0.45,
        phi: 1.15,
        radius: Math.max(7.2, anchoFila * 0.74),
        desiredRadius: Math.max(7.2, anchoFila * 0.74),
        target: new THREE.Vector3(0, 0.65, 0),
        desiredTarget: new THREE.Vector3(0, 0.65, 0)
      };

      const vehBar = document.getElementById('vehiculos-bar');
      const tituloEl = document.getElementById('vehiculo-titulo');
      const metaEl = document.getElementById('vehiculo-meta');
      const btnAislar = document.getElementById('btn-aislar');
      const btnGirar = document.getElementById('btn-girar');
      const btnLuz = document.getElementById('btn-luz');

      function actualizarUI() {
        vehBar.innerHTML = '';

        if (plataformas.length === 0) {
          tituloEl.textContent = 'Paso 1 OK · Plataforma lista';
          metaEl.textContent = 'Esperando autos/auto1.js · Arrastrá para orbitar y revisá los FPS';
          btnAislar.disabled = true;
          return;
        }

        const btnFila = document.createElement('button');
        btnFila.textContent = 'Fila completa';
        if (state.indiceActivo === -1) btnFila.classList.add('active');
        btnFila.onclick = () => enfocar(-1);
        vehBar.appendChild(btnFila);

        let visibles = 0;
        plataformas.forEach((p, i) => {
          const coincide = state.filtroCat === 'todos' || p.def.categoria === state.filtroCat;
          if (!coincide) { p.root.visible = false; return; }
          visibles++;

          const btn = document.createElement('button');
          btn.textContent = `${p.def.codigo} · ${p.def.nombre}`;
          if (state.indiceActivo === i) btn.classList.add('active');
          btn.onclick = () => enfocar(i);
          vehBar.appendChild(btn);

          p.root.visible = (state.aislado && state.indiceActivo !== -1) ? (i === state.indiceActivo) : true;
          p.aroMat.color.setHex(state.indiceActivo === i ? 0x60a5fa : 0x2563eb);
        });

        if (state.indiceActivo === -1) {
          tituloEl.textContent = `Almacén en Fila (${visibles})`;
          metaEl.textContent = 'Arrastrá para orbitar · Elegí un vehículo para inspeccionar';
          btnAislar.disabled = true;
        } else {
          const d = plataformas[state.indiceActivo].def;
          tituloEl.textContent = `${d.nombre} (${d.archivo})`;
          metaEl.textContent = `${d.largo.toFixed(2)}m × ${d.ancho.toFixed(2)}m × ${d.alto.toFixed(2)}m · ${d.subtitulo}`;
          btnAislar.disabled = false;
        }

        btnAislar.textContent = `Aislar: ${state.aislado ? 'ON' : 'OFF'}`;
        btnAislar.classList.toggle('toggle-on', state.aislado);
      }

      function enfocar(idx) {
        state.indiceActivo = idx;
        if (idx === -1) {
          state.aislado = false;
          state.desiredTarget.set(0, 0.85, 0);
          state.desiredRadius = Math.max(8.5, anchoFila * 0.74);
        } else {
          const p = plataformas[idx];
          state.desiredTarget.set(p.posX, 0.82, 0);
          state.desiredRadius = p.diametro * 1.15;
        }
        actualizarUI();
      }

      function setCategoria(cat) {
        state.filtroCat = cat;
        state.indiceActivo = -1;
        state.aislado = false;
        document.getElementById('btn-cat-todos').classList.toggle('active', cat === 'todos');
        document.getElementById('btn-cat-autos').classList.toggle('active', cat === 'autos');
        document.getElementById('btn-cat-camionetas').classList.toggle('active', cat === 'camionetas');
        enfocar(-1);
      }

      document.getElementById('btn-cat-todos').onclick = () => setCategoria('todos');
      document.getElementById('btn-cat-autos').onclick = () => setCategoria('autos');
      document.getElementById('btn-cat-camionetas').onclick = () => setCategoria('camionetas');

      btnAislar.onclick = () => {
        if (state.indiceActivo === -1) return;
        state.aislado = !state.aislado;
        actualizarUI();
      };

      btnGirar.onclick = () => {
        state.girar = !state.girar;
        btnGirar.textContent = `Girar: ${state.girar ? 'ON' : 'OFF'}`;
        btnGirar.classList.toggle('toggle-on', state.girar);
      };

      const presetsLuz = [
        { nombre: 'Estudio', bg: 0x0d1016, piso: 0x11151d, hemi: 0.72, dir: 1.35, exp: 1.15, faros: 1.35 },
        { nombre: 'Día',     bg: 0xcbd7e6, piso: 0x7b8594, hemi: 1.05, dir: 1.65, exp: 1.05, faros: 0.65 },
        { nombre: 'Noche',   bg: 0x05070c, piso: 0x090c12, hemi: 0.34, dir: 0.55, exp: 1.18, faros: 2.6 }
      ];

      btnLuz.onclick = () => {
        state.luzModo = (state.luzModo + 1) % presetsLuz.length;
        const p = presetsLuz[state.luzModo];
        scene.background.setHex(p.bg);
        scene.fog.color.setHex(p.bg);
        pisoMat.color.setHex(p.piso);
        hemi.intensity = p.hemi;
        dirLight.intensity = p.dir;
        renderer.toneMappingExposure = p.exp;
        const m = window.VEHICULO_CORE.materiales();
        m.faroDelMat.emissiveIntensity = p.faros;
        m.faroTrasMat.emissiveIntensity = p.faros * 1.05;
        btnLuz.textContent = `Luz: ${p.nombre}`;
      };

      let dragging = false, lastX = 0, lastY = 0, pinchDist = 0;
      const dom = renderer.domElement;

      dom.addEventListener('pointerdown', (e) => {
        if (e.isPrimary) { dragging = true; lastX = e.clientX; lastY = e.clientY; }
      });
      window.addEventListener('pointermove', (e) => {
        if (!dragging || pinchDist > 0) return;
        state.theta -= (e.clientX - lastX) * 0.0065;
        state.phi = Math.max(0.22, Math.min(Math.PI * 0.465, state.phi - (e.clientY - lastY) * 0.0055));
        lastX = e.clientX; lastY = e.clientY;
      });
      window.addEventListener('pointerup', () => { dragging = false; });

      dom.addEventListener('touchstart', (e) => {
        if (e.touches.length === 2) {
          dragging = false;
          pinchDist = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
        }
      }, { passive: true });
      dom.addEventListener('touchmove', (e) => {
        if (e.touches.length === 2) {
          const d = Math.hypot(
            e.touches[0].clientX - e.touches[1].clientX,
            e.touches[0].clientY - e.touches[1].clientY
          );
          if (pinchDist > 0) state.desiredRadius = Math.max(3.4, Math.min(28, state.desiredRadius * (pinchDist / d)));
          pinchDist = d;
        }
      }, { passive: true });
      dom.addEventListener('touchend', () => { pinchDist = 0; });

      dom.addEventListener('wheel', (e) => {
        state.desiredRadius = Math.max(3.4, Math.min(28, state.desiredRadius + e.deltaY * 0.008));
      }, { passive: true });

      window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      });

      const fpsEl = document.getElementById('st-fps');
      const trisEl = document.getElementById('st-tris');
      const callsEl = document.getElementById('st-calls');
      let lastTime = performance.now(), frames = 0, fpsTimer = 0;

      actualizarUI();

      function animate(now) {
        requestAnimationFrame(animate);
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (state.girar) {
          if (platoVacio) platoVacio.rotation.y += dt * 0.36;
          for (let i = 0; i < plataformas.length; i++) {
            if (plataformas[i].root.visible) plataformas[i].plato.rotation.y += dt * 0.36;
          }
        }

        const lerpK = 1 - Math.exp(-dt * 6.5);
        state.target.lerp(state.desiredTarget, lerpK);
        state.radius += (state.desiredRadius - state.radius) * lerpK;

        const sinP = Math.sin(state.phi);
        camera.position.set(
          state.target.x + state.radius * sinP * Math.sin(state.theta),
          state.target.y + state.radius * Math.cos(state.phi),
          state.target.z + state.radius * sinP * Math.cos(state.theta)
        );
        camera.lookAt(state.target);

        renderer.render(scene, camera);

        frames++;
        fpsTimer += dt;
        if (fpsTimer >= 0.45) {
          const fps = Math.round(frames / fpsTimer);
          fpsEl.textContent = fps;
          fpsEl.className = fps >= 54 ? 'fps-ok' : (fps >= 40 ? 'fps-mid' : 'fps-low');
          trisEl.textContent = renderer.info.render.triangles.toLocaleString('es-AR');
          callsEl.textContent = renderer.info.render.calls;
          frames = 0;
          fpsTimer = 0;
        }
      }
      requestAnimationFrame(animate);
    })();
  </script>
</body>
</html>
