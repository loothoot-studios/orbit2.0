<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no" />
  <title>Preview Local — Auto 2 (Vortex V8 Coupé)</title>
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
      background: rgba(12, 16, 24, 0.82);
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
      position: fixed; bottom: 12px; left: 10px; right: 10px;
      display: flex; justify-content: center; gap: 6px; flex-wrap: wrap;
      pointer-events: none; z-index: 10;
    }
    button {
      pointer-events: auto;
      background: rgba(18, 24, 36, 0.88);
      color: #dbe6f5; border: 1px solid rgba(255, 255, 255, 0.15);
      border-radius: 8px; padding: 8px 12px;
      font-size: 12px; font-weight: 600; cursor: pointer;
    }
    button.toggle-on { background: #0f766e; border-color: #2dd4bf; color: #fff; }
  </style>
</head>
<body>
  <div id="canvas-wrap"></div>

  <div id="hud-top">
    <div id="titulo-box" class="panel">
      <h1 id="vehiculo-titulo">Preview — Vortex V8 Coupé (auto2.js)</h1>
      <p id="vehiculo-meta">Arrastrá 360° · Pellizcá para zoom · Revisá detalles antes de subir</p>
    </div>
    <div id="stats-box" class="panel">
      <span class="stat">FPS <b id="st-fps">60</b></span>
      <span class="stat">TRIS <b id="st-tris">0</b></span>
      <span class="stat">CALLS <b id="st-calls">0</b></span>
    </div>
  </div>

  <div id="hud-bottom">
    <button id="btn-girar" class="toggle-on">Girar: ON</button>
    <button id="btn-luz">Luz: Estudio</button>
    <button id="btn-frente">Frente</button>
    <button id="btn-perfil">Perfil</button>
    <button id="btn-atras">Atrás</button>
  </div>

  <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>

  <script>
    // Mismo núcleo exacto que tu index.html en GitHub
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
          color: colorHex, metalness, roughness,
          clearcoat: 1.0, clearcoatRoughness: 0.06, envMapIntensity: 1.45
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

  <script>
// autos/auto2.js — Vortex V8 Coupé Deportivo (escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto2() {
    const g = new THREE.Group();
    const m = C.materiales();
    const pintura = C.crearPintura(0xb8141f, 0.76, 0.17);
    const pinturaOscura = C.crearPintura(0x7c0c14, 0.78, 0.20);
    const acentoRojo = new THREE.MeshStandardMaterial({
      color: 0xe11d48, metalness: 0.45, roughness: 0.28
    });

    const W = 1.96;
    const ejeZ = 1.34;
    const rRueda = 0.34;
    const rArch = 0.42;
    const ySill = 0.22;
    const alpha = Math.asin((0.34 - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería deportiva en cuña con pasarruedas esculpidos (sin intersecciones)
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.14, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, 0.34, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, 0.34, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.14, ySill);
    bodyShape.quadraticCurveTo(2.28, 0.26, 2.26, 0.48);
    bodyShape.quadraticCurveTo(2.20, 0.68, 1.78, 0.78);
    bodyShape.quadraticCurveTo(1.36, 0.86, 0.88, 0.84);
    bodyShape.lineTo(-0.55, 0.86);
    bodyShape.quadraticCurveTo(-1.30, 0.95, -2.14, 0.89);
    bodyShape.quadraticCurveTo(-2.27, 0.82, -2.25, 0.44);
    bodyShape.quadraticCurveTo(-2.24, 0.24, -2.14, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.09, 0.035, 16), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Chasis interior oscuro (cierra los pasarruedas por dentro)
    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.44, 3.88), m.negroMateMat);
    chasis.position.set(0, 0.45, 0);
    g.add(chasis);

    // Escultura de capot (nervadura central + entrada de aire negra)
    const capotBulge = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.035, 0.95), pintura);
    capotBulge.position.set(0, 0.815, 1.38);
    capotBulge.rotation.x = 0.105;
    g.add(capotBulge);

    const tomaCapot = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.025, 0.24), m.negroMateMat);
    tomaCapot.position.set(0, 0.835, 1.24);
    tomaCapot.rotation.x = 0.105;
    g.add(tomaCapot);

    // 2. Paquete aerodinámico inferior (splitter, faldones laterales y difusor con aletas)
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.04, 0.34), m.negroBrilloMat);
    splitter.position.set(0, 0.175, 2.16);
    g.add(splitter);

    const labioRojo = new THREE.Mesh(new THREE.BoxGeometry(W - 0.08, 0.014, 0.05), acentoRojo);
    labioRojo.position.set(0, 0.165, 2.32);
    g.add(labioRojo);

    const faldon = new THREE.Mesh(new THREE.BoxGeometry(W + 0.03, 0.06, 1.78), m.negroBrilloMat);
    faldon.position.set(0, 0.195, 0);
    g.add(faldon);

    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.21, 0.20), m.negroBrilloMat);
    difusor.position.set(0, 0.28, -2.20);
    g.add(difusor);

    [-0.48, -0.18, 0.18, 0.48].forEach((ax) => {
      const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.17, 0.24), m.negroMateMat);
      aleta.position.set(ax, 0.26, -2.23);
      g.add(aleta);
    });

    // 3. Cabina fastback estilizada + techo panorámico negro brillo
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.56, 0.84);
    glassShape.lineTo(0.94, 0.81);
    glassShape.lineTo(0.24, 1.25);
    glassShape.quadraticCurveTo(-0.34, 1.30, -0.88, 1.21);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.74, 0.10, 0.03, 14), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    // Techo negro brillo flotante sobre la cabina
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.84, 1.19);
    roofShape.quadraticCurveTo(-0.28, 1.31, 0.26, 1.23);
    roofShape.lineTo(0.24, 1.28);
    roofShape.quadraticCurveTo(-0.28, 1.35, -0.82, 1.24);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.67, 0.05, 0.015, 12), m.negroBrilloMat);
    techo.castShadow = true;
    g.add(techo);

    // Arcos laterales de techo en color carrocería (pilares A-C deportivos)
    [-1, 1].forEach((lado) => {
      const pilarB = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.36, 0.09), m.negroBrilloMat);
      pilarB.position.set(lado * (W * 0.365), 1.04, -0.18);
      pilarB.rotation.z = lado * 0.22;
      g.add(pilarB);

      // Toma de aire lateral profunda con aleta
      const tomaLat = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.28, 0.42), m.negroMateMat);
      tomaLat.position.set(lado * (W * 0.495), 0.54, -0.52);
      g.add(tomaLat);

      const aletaLat = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.026, 0.36), pinturaOscura);
      aletaLat.position.set(lado * (W * 0.50), 0.54, -0.52);
      g.add(aletaLat);

      // Manija embutida oscura
      const manija = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.14), m.negroBrilloMat);
      manija.position.set(lado * (W * 0.502), 0.74, -0.02);
      g.add(manija);
    });

    // 4. Alerón trasero GT con soportes inclinados y endplates pintados
    const ala = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.036, 0.26), m.negroBrilloMat);
    ala.position.set(0, 1.09, -2.07);
    ala.rotation.x = 0.09;
    ala.castShadow = true;
    g.add(ala);

    [-1, 1].forEach((lado) => {
      const soporte = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.23, 0.14), m.negroMateMat);
      soporte.position.set(lado * 0.54, 0.96, -2.02);
      soporte.rotation.x = 0.18;
      g.add(soporte);

      const endplate = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.145, 0.31), pintura);
      endplate.position.set(lado * 0.91, 1.09, -2.07);
      g.add(endplate);
    });

    // 5. Frente agresivo: parrilla hexagonal, entradas laterales y faros DRL
    const parrilla = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.22, 0.08), m.negroMateMat);
    parrilla.position.set(0, 0.36, 2.26);
    g.add(parrilla);

    const barraParrilla = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.028, 0.09), m.negroBrilloMat);
    barraParrilla.position.set(0, 0.37, 2.265);
    g.add(barraParrilla);

    // Emblema frontal cromado
    const emblema = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.038, 0.03), m.cromoMat);
    emblema.position.set(0, 0.56, 2.24);
    g.add(emblema);

    // Marco trasero oscuro + barra LED continua + luz de freno central
    const panelTras = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.14, 0.06), m.negroBrilloMat);
    panelTras.position.set(0, 0.74, -2.25);
    g.add(panelTras);

    const barraTras = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.045, 0.075), m.faroTrasMat);
    barraTras.position.set(0, 0.74, -2.255);
    g.add(barraTras);

    [-1, 1].forEach((lado) => {
      // Toma de aire frontal lateral
      const tomaF = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.18, 0.08), m.negroMateMat);
      tomaF.position.set(lado * 0.74, 0.36, 2.21);
      tomaF.rotation.y = lado * -0.24;
      g.add(tomaF);

      // Carcasa oscura del faro + firma LED afilada
      const carcasaFaro = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.095, 0.16), m.negroBrilloMat);
      carcasaFaro.position.set(lado * 0.67, 0.60, 2.13);
      carcasaFaro.rotation.y = lado * -0.25;
      carcasaFaro.rotation.x = 0.16;
      g.add(carcasaFaro);

      const drl = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.038, 0.17), m.faroDelMat);
      drl.position.set(lado * 0.67, 0.605, 2.138);
      drl.rotation.y = lado * -0.25;
      drl.rotation.x = 0.16;
      g.add(drl);

      // Cuádruple escape cromado (2 por lado)
      [0.54, 0.67].forEach((ex) => {
        const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.15, 14), m.cromoMat);
        tubo.rotation.x = Math.PI / 2;
        tubo.position.set(lado * ex, 0.27, -2.28);
        g.add(tubo);
      });
    });

    // 6. Espejos deportivos negro brillo
    C.agregarEspejos(g, W * 0.44, 0.88, 0.46, m.negroBrilloMat);

    // 7. Ruedas anchas deportivas (7 rayos grafito + calipers rojos)
    const xRueda = W * 0.5 - 0.135;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.28, lado: pos.lado,
        rayos: 7, colorLlanta: 0x3b4252, colorCaliper: 0xe11d48
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 4.54);
    return g;
  }

  C.registrar({
    codigo: 'A2',
    categoria: 'autos',
    archivo: 'autos/auto2.js',
    nombre: 'Vortex V8 Coupé',
    subtitulo: 'Deportivo · Rojo carmesí',
    largo: 4.54,
    ancho: 1.96,
    alto: 1.30,
    crear: crearAuto2
  });
})();

  </script>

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
      scene.fog = new THREE.Fog(0x0d1016, 18, 48);

      const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 100);

      function crearEntornoEstudio() {
        const envScene = new THREE.Scene();
        envScene.background = new THREE.Color(0x161c26);
        const arriba = new THREE.Mesh(new THREE.PlaneGeometry(18, 10), new THREE.MeshBasicMaterial({ color: 0xffffff, side: THREE.DoubleSide }));
        arriba.position.set(0, 8, 0); arriba.rotation.x = Math.PI / 2; envScene.add(arriba);
        const fria = new THREE.Mesh(new THREE.PlaneGeometry(16, 2.5), new THREE.MeshBasicMaterial({ color: 0xaad4ff, side: THREE.DoubleSide }));
        fria.position.set(0, 3.2, 9); envScene.add(fria);
        const calida = new THREE.Mesh(new THREE.PlaneGeometry(16, 2.2), new THREE.MeshBasicMaterial({ color: 0xffe4c4, side: THREE.DoubleSide }));
        calida.position.set(0, 2.8, -9); envScene.add(calida);
        const lateral = new THREE.Mesh(new THREE.PlaneGeometry(14, 3), new THREE.MeshBasicMaterial({ color: 0xdbeafe, side: THREE.DoubleSide }));
        lateral.position.set(10, 3.5, 0); lateral.rotation.y = Math.PI / 2; envScene.add(lateral);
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
      dirLight.position.set(7, 11, 8);
      dirLight.castShadow = true;
      dirLight.shadow.mapSize.set(1024, 1024);
      dirLight.shadow.camera.near = 2;
      dirLight.shadow.camera.far = 30;
      dirLight.shadow.camera.left = -5;
      dirLight.shadow.camera.right = 5;
      dirLight.shadow.camera.top = 5;
      dirLight.shadow.camera.bottom = -5;
      dirLight.shadow.bias = -0.0005;
      scene.add(dirLight);

      const pisoMat = new THREE.MeshStandardMaterial({ color: 0x11151d, roughness: 0.58, metalness: 0.2 });
      const piso = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), pisoMat);
      piso.rotation.x = -Math.PI / 2;
      piso.receiveShadow = true;
      scene.add(piso);

      const grilla = new THREE.GridHelper(40, 40, 0x263246, 0x18202e);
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

      const def = window.VEHICULO_CORE.registro[0];
      const radio = Math.max(5.4, def.largo + 1.25) / 2;

      const base = new THREE.Mesh(
        new THREE.CylinderGeometry(radio + 0.14, radio + 0.26, 0.14, 36),
        new THREE.MeshStandardMaterial({ color: 0x151a24, roughness: 0.45, metalness: 0.6 })
      );
      base.position.y = 0.07;
      base.receiveShadow = true;
      scene.add(base);

      const aro = new THREE.Mesh(
        new THREE.TorusGeometry(radio + 0.06, 0.025, 8, 48),
        new THREE.MeshBasicMaterial({ color: 0x60a5fa })
      );
      aro.rotation.x = Math.PI / 2;
      aro.position.y = 0.145;
      scene.add(aro);

      const plato = new THREE.Group();
      plato.position.y = 0.16;
      const disco = new THREE.Mesh(
        new THREE.CylinderGeometry(radio, radio, 0.04, 36),
        new THREE.MeshStandardMaterial({ map: crearTexPlato(), roughness: 0.42, metalness: 0.25 })
      );
      disco.position.y = -0.02;
      disco.receiveShadow = true;
      plato.add(disco);
      plato.add(def.crear());
      scene.add(plato);

      document.getElementById('vehiculo-meta').textContent =
        `${def.largo.toFixed(2)}m × ${def.ancho.toFixed(2)}m × ${def.alto.toFixed(2)}m · ${def.subtitulo}`;

      const state = {
        girar: true, luzModo: 0,
        theta: 0.65, desiredTheta: 0.65,
        phi: 1.20, desiredPhi: 1.20,
        radius: 6.2, desiredRadius: 6.2
      };
      const target = new THREE.Vector3(0, 0.78, 0);

      const btnGirar = document.getElementById('btn-girar');
      const btnLuz = document.getElementById('btn-luz');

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

      function irVista(anguloTheta, anguloPhi, dist) {
        state.girar = false;
        btnGirar.textContent = 'Girar: OFF';
        btnGirar.classList.remove('toggle-on');
        plato.rotation.y = 0;
        state.desiredTheta = anguloTheta;
        state.desiredPhi = anguloPhi;
        state.desiredRadius = dist;
      }
      document.getElementById('btn-frente').onclick = () => irVista(0.28, 1.28, 5.4);
      document.getElementById('btn-perfil').onclick = () => irVista(Math.PI / 2, 1.38, 5.8);
      document.getElementById('btn-atras').onclick  = () => irVista(Math.PI - 0.32, 1.24, 5.4);

      let dragging = false, lastX = 0, lastY = 0, pinchDist = 0;
      const dom = renderer.domElement;

      dom.addEventListener('pointerdown', (e) => {
        if (e.isPrimary) { dragging = true; lastX = e.clientX; lastY = e.clientY; }
      });
      window.addEventListener('pointermove', (e) => {
        if (!dragging || pinchDist > 0) return;
        state.desiredTheta -= (e.clientX - lastX) * 0.0065;
        state.desiredPhi = Math.max(0.22, Math.min(Math.PI * 0.47, state.desiredPhi - (e.clientY - lastY) * 0.0055));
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
          if (pinchDist > 0) state.desiredRadius = Math.max(3.2, Math.min(14, state.desiredRadius * (pinchDist / d)));
          pinchDist = d;
        }
      }, { passive: true });
      dom.addEventListener('touchend', () => { pinchDist = 0; });
      dom.addEventListener('wheel', (e) => {
        state.desiredRadius = Math.max(3.2, Math.min(14, state.desiredRadius + e.deltaY * 0.006));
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

      function animate(now) {
        requestAnimationFrame(animate);
        const dt = Math.min(0.05, (now - lastTime) / 1000);
        lastTime = now;

        if (state.girar) plato.rotation.y += dt * 0.42;

        const k = 1 - Math.exp(-dt * 8);
        state.theta += (state.desiredTheta - state.theta) * k;
        state.phi += (state.desiredPhi - state.phi) * k;
        state.radius += (state.desiredRadius - state.radius) * k;

        const sinP = Math.sin(state.phi);
        camera.position.set(
          state.radius * sinP * Math.sin(state.theta),
          target.y + state.radius * Math.cos(state.phi),
          state.radius * sinP * Math.cos(state.theta)
        );
        camera.lookAt(target);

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
2. Módulo limpio para subir a GitHub en autos/auto2.js cuando lo apruebes:


auto2
// autos/auto2.js — Vortex V8 Coupé Deportivo (escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;
