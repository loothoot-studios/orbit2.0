/* ============================================================================
 * PERSONAJE: Astrael · Cristal Celestial (Escala Humana 2.15m)
 * Archivo:   personajes/personaje1.js
 * Motor:     Three.js r128 + window.PERSONAJE_CORE
 * ============================================================================ */
(function () {
  if (!window.PERSONAJE_CORE || !window.THREE) return;

  const cache = {};

  // --- Textura procedural: Manto astral con filigrana dorada y constelaciones ---
  function crearTexManto() {
    if (cache.mantoTex) return cache.mantoTex;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 512;
    const ctx = c.getContext('2d');

    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0.0, '#10214a');
    grad.addColorStop(0.45, '#193572');
    grad.addColorStop(0.82, '#244b94');
    grad.addColorStop(1.0, '#5ce1ff');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 256, 512);

    // Filigrana vertical sutil
    ctx.strokeStyle = 'rgba(218, 238, 255, 0.22)';
    ctx.lineWidth = 2;
    for (let x = 16; x < 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 512);
      ctx.stroke();
    }

    // Banda ornamental dorada en el borde inferior y cintura
    ctx.strokeStyle = 'rgba(245, 211, 128, 0.78)';
    ctx.lineWidth = 4;
    ctx.strokeRect(0, 446, 256, 22);
    ctx.strokeRect(0, 92, 256, 12);

    // Rombos rúnicos en el dobladillo
    ctx.fillStyle = 'rgba(180, 244, 255, 0.85)';
    for (let x = 16; x < 256; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 449);
      ctx.lineTo(x + 7, 457);
      ctx.lineTo(x, 465);
      ctx.lineTo(x - 7, 457);
      ctx.closePath();
      ctx.fill();
    }

    // Estrellas sutiles repartidas
    ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
    for (let i = 0; i < 65; i++) {
      const sx = (i * 73) % 256;
      const sy = (i * 137) % 430;
      const r = (i % 3 === 0) ? 1.8 : 1.0;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    cache.mantoTex = tex;
    return tex;
  }

  // --- Textura procedural: Sello rúnico del suelo ---
  function crearTexSello() {
    if (cache.selloTex) return cache.selloTex;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);

    const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 120);
    g.addColorStop(0.0, 'rgba(130, 232, 255, 0.42)');
    g.addColorStop(0.55, 'rgba(72, 148, 255, 0.16)');
    g.addColorStop(1.0, 'rgba(30, 60, 140, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    ctx.strokeStyle = 'rgba(155, 232, 255, 0.72)';
    ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.arc(128, 128, 104, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath(); ctx.arc(128, 128, 84, 0, Math.PI * 2); ctx.stroke();

    // Estrella de 4 puntas interna
    ctx.strokeStyle = 'rgba(246, 215, 138, 0.75)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(128, 26);
    ctx.quadraticCurveTo(142, 114, 230, 128);
    ctx.quadraticCurveTo(142, 142, 128, 230);
    ctx.quadraticCurveTo(114, 142, 26, 128);
    ctx.quadraticCurveTo(114, 114, 128, 26);
    ctx.closePath();
    ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    cache.selloTex = tex;
    return tex;
  }

  // --- Textura procedural: Partícula de luz estelar ---
  function crearTexChispa() {
    if (cache.chispaTex) return cache.chispaTex;
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
    g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    g.addColorStop(0.3, 'rgba(148, 232, 255, 0.85)');
    g.addColorStop(0.7, 'rgba(92, 145, 255, 0.25)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    cache.chispaTex = tex;
    return tex;
  }

  // --- Geometría 3D: Estrella de 4 puntas biselada ---
  function crearEstrella4PuntasGeo(radio, profundidad) {
    const s = new THREE.Shape();
    const rx = radio * 0.78;
    const c = radio * 0.14;
    s.moveTo(0, radio);
    s.quadraticCurveTo(c, c, rx, 0);
    s.quadraticCurveTo(c, -c, 0, -radio);
    s.quadraticCurveTo(-c, -c, -rx, 0);
    s.quadraticCurveTo(-c, c, 0, radio);
    s.closePath();

    const geo = new THREE.ExtrudeGeometry(s, {
      depth: profundidad,
      bevelEnabled: true,
      bevelThickness: profundidad * 0.45,
      bevelSize: radio * 0.05,
      bevelSegments: 2,
      curveSegments: 10
    });
    geo.translate(0, 0, -profundidad * 0.5);
    geo.computeVertexNormals();
    return geo;
  }

  // --- Paleta de materiales PBR celestiales (reutilizables) ---
  function obtenerMateriales() {
    if (cache.mats) return cache.mats;
    cache.mats = {
      manto: new THREE.MeshPhysicalMaterial({
        map: crearTexManto(),
        metalness: 0.28,
        roughness: 0.34,
        clearcoat: 0.55,
        clearcoatRoughness: 0.22,
        envMapIntensity: 1.35,
        side: THREE.DoubleSide
      }),
      cristalOscuro: new THREE.MeshPhysicalMaterial({
        color: 0x162b5c,
        emissive: 0x0a1c44,
        emissiveIntensity: 0.35,
        metalness: 0.32,
        roughness: 0.14,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.85,
        flatShading: true
      }),
      cristalCeleste: new THREE.MeshPhysicalMaterial({
        color: 0x7ce4ff,
        emissive: 0x2ca8e8,
        emissiveIntensity: 0.55,
        metalness: 0.18,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 2.0,
        flatShading: true
      }),
      cristalVioleta: new THREE.MeshPhysicalMaterial({
        color: 0x9b8cff,
        emissive: 0x4b3bc4,
        emissiveIntensity: 0.45,
        metalness: 0.22,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.9,
        flatShading: true
      }),
      oroAstral: new THREE.MeshStandardMaterial({
        color: 0xf0cf85,
        emissive: 0x5c4212,
        emissiveIntensity: 0.22,
        metalness: 0.92,
        roughness: 0.18,
        envMapIntensity: 1.65
      }),
      luzNucleo: new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0x9ceeff,
        emissiveIntensity: 1.85,
        roughness: 0.08,
        metalness: 0.1
      }),
      visor: new THREE.MeshPhysicalMaterial({
        color: 0x091326,
        metalness: 0.4,
        roughness: 0.05,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        envMapIntensity: 2.1
      })
    };
    return cache.mats;
  }

  window.PERSONAJE_CORE.registrar({
    codigo: 'P1',
    categoria: 'autos',
    archivo: 'personajes/personaje1.js',
    nombre: 'Astrael · Cristal Celestial', // Cambiá a "Gemini Celestial" si preferís mantener el nombre
    subtitulo: 'Entidad de cristal astral · Escala humana (2.15m) · Listo para fantasía',
    largo: 1.35,
    ancho: 1.35,
    alto: 2.15,
    crear: function () {
      const root = new THREE.Group();
      const mat = obtenerMateriales();

      // 1. Sombra de contacto + sello rúnico en el suelo (y = 0)
      window.PERSONAJE_CORE.agregarSombraContacto(root, 1.45, 1.45);
      const sello = new THREE.Mesh(
        new THREE.PlaneGeometry(1.55, 1.55),
        new THREE.MeshBasicMaterial({
          map: crearTexSello(),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      sello.rotation.x = -Math.PI / 2;
      sello.position.y = 0.022;
      root.add(sello);

      // Grupo principal que levita (para animaciones futuras con userData.update)
      const cuerpo = new THREE.Group();
      root.add(cuerpo);

      // 2. Manto etéreo esculpido (LatheGeometry con radios seguros >= 0.02)
      const ptsManto = [
        new THREE.Vector2(0.42, 0.14),
        new THREE.Vector2(0.37, 0.34),
        new THREE.Vector2(0.28, 0.68),
        new THREE.Vector2(0.18, 0.98),
        new THREE.Vector2(0.16, 1.08),
        new THREE.Vector2(0.24, 1.32),
        new THREE.Vector2(0.22, 1.48),
        new THREE.Vector2(0.10, 1.54)
      ];
      const mantoGeo = new THREE.LatheGeometry(ptsManto, 24);
      const manto = new THREE.Mesh(mantoGeo, mat.manto);
      manto.castShadow = true;
      manto.receiveShadow = true;
      cuerpo.add(manto);

      // Faldones facetados de cristal alrededor de la cintura
      const faldGeo = new THREE.OctahedronGeometry(0.12, 0);
      faldGeo.scale(0.68, 2.35, 0.28);
      for (let i = 0; i < 6; i++) {
        const ang = (i / 6) * Math.PI * 2 + Math.PI / 6;
        const placa = new THREE.Mesh(faldGeo, i % 2 === 0 ? mat.cristalOscuro : mat.cristalVioleta);
        placa.position.set(Math.sin(ang) * 0.25, 0.78, Math.cos(ang) * 0.25);
        placa.rotation.y = ang;
        placa.rotation.x = -0.18;
        placa.castShadow = true;
        cuerpo.add(placa);
      }

      // Cinturón de filigrana dorada + gema frontal
      const cinto = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.022, 10, 28), mat.oroAstral);
      cinto.rotation.x = Math.PI / 2;
      cinto.position.y = 1.03;
      cuerpo.add(cinto);

      const hebilla = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), mat.cristalCeleste);
      hebilla.scale.set(0.85, 1.3, 0.45);
      hebilla.position.set(0, 1.03, 0.205);
      cuerpo.add(hebilla);

      // 3. Coraza pectoral cristalina + Estrella de 4 puntas luminosa
      const corazaGeo = new THREE.CylinderGeometry(0.25, 0.165, 0.40, 8);
      const coraza = new THREE.Mesh(corazaGeo, mat.cristalOscuro);
      coraza.scale.set(1.06, 1.0, 0.78);
      coraza.position.y = 1.29;
      coraza.castShadow = true;
      cuerpo.add(coraza);

      const estrellaPecho = new THREE.Mesh(crearEstrella4PuntasGeo(0.125, 0.022), mat.luzNucleo);
      estrellaPecho.position.set(0, 1.32, 0.195);
      cuerpo.add(estrellaPecho);

      const marcoPecho = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.012, 8, 24), mat.oroAstral);
      marcoPecho.position.set(0, 1.32, 0.185);
      cuerpo.add(marcoPecho);

      // Cuello alto / gorguera astral abierta al frente
      const cuelloAltoGeo = new THREE.CylinderGeometry(0.25, 0.17, 0.24, 14, 1, true, Math.PI * 0.28, Math.PI * 1.44);
      const cuelloAlto = new THREE.Mesh(cuelloAltoGeo, mat.cristalOscuro);
      cuelloAlto.position.set(0, 1.59, -0.02);
      cuelloAlto.castShadow = true;
      cuerpo.add(cuelloAlto);

      const ribeteCuello = new THREE.Mesh(
        new THREE.TorusGeometry(0.248, 0.011, 8, 22, Math.PI * 1.44),
        mat.oroAstral
      );
      ribeteCuello.rotation.x = Math.PI / 2;
      ribeteCuello.rotation.z = -Math.PI * 0.22;
      ribeteCuello.position.set(0, 1.71, -0.02);
      cuerpo.add(ribeteCuello);

      // Hombreras flotantes de cristal (doble ala por lado)
      const hombGeo = new THREE.OctahedronGeometry(0.14, 0);
      hombGeo.scale(1.25, 0.45, 0.78);
      [-1, 1].forEach((lado) => {
        const h1 = new THREE.Mesh(hombGeo, mat.cristalOscuro);
        h1.position.set(lado * 0.34, 1.49, 0.0);
        h1.rotation.z = lado * -0.34;
        h1.castShadow = true;
        cuerpo.add(h1);

        const h2 = new THREE.Mesh(hombGeo, mat.cristalCeleste);
        h2.scale.set(0.75, 0.75, 0.75);
        h2.position.set(lado * 0.41, 1.56, -0.02);
        h2.rotation.z = lado * -0.58;
        cuerpo.add(h2);
      });

      // 4. Cabeza celestial facetada + Visor estelar + Corona de 4 puntas
      const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.085, 0.14, 12), mat.cristalOscuro);
      cuello.position.y = 1.55;
      cuerpo.add(cuello);

      const cabeza = new THREE.Group();
      cabeza.position.set(0, 1.73, 0.01);
      cuerpo.add(cabeza);

      const craneoGeo = new THREE.IcosahedronGeometry(0.145, 1);
      craneoGeo.scale(0.84, 1.12, 0.92);
      const craneo = new THREE.Mesh(craneoGeo, mat.cristalOscuro);
      craneo.castShadow = true;
      cabeza.add(craneo);

      // Máscara / rostro pulido de obsidiana estelar
      const rostroGeo = new THREE.SphereGeometry(0.128, 16, 14, -Math.PI * 0.36, Math.PI * 0.72, Math.PI * 0.18, Math.PI * 0.68);
      rostroGeo.scale(0.82, 1.08, 0.92);
      const rostro = new THREE.Mesh(rostroGeo, mat.visor);
      rostro.rotation.y = Math.PI / 2;
      rostro.position.z = 0.022;
      cabeza.add(rostro);

      // Ojos de luz estelar + marca en la frente
      const ojoGeo = new THREE.OctahedronGeometry(0.018, 0);
      ojoGeo.scale(1.65, 0.55, 0.5);
      [-1, 1].forEach((lado) => {
        const ojo = new THREE.Mesh(ojoGeo, mat.luzNucleo);
        ojo.position.set(lado * 0.044, 0.012, 0.125);
        ojo.rotation.z = lado * 0.16;
        cabeza.add(ojo);
      });

      const diadema = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.011, 8, 24), mat.oroAstral);
      diadema.rotation.x = Math.PI / 2 - 0.18;
      diadema.position.set(0, 0.075, 0.0);
      cabeza.add(diadema);

      // Corona flotante sobre la cabeza: Estrella de 4 puntas + halo dorado
      const coronaGroup = new THREE.Group();
      coronaGroup.position.set(0, 0.29, -0.01);
      cabeza.add(coronaGroup);

      const estrellaCorona = new THREE.Mesh(crearEstrella4PuntasGeo(0.12, 0.018), mat.luzNucleo);
      coronaGroup.add(estrellaCorona);

      const haloCorona = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.008, 8, 32), mat.oroAstral);
      haloCorona.rotation.x = Math.PI / 2.6;
      coronaGroup.add(haloCorona);

      // 5. Brazos estilizados + Artefactos mágicos en las manos
      function crearBrazo(lado) {
        const brazo = new THREE.Group();
        brazo.position.set(lado * 0.29, 1.43, 0.0);

        const sup = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.046, 0.30, 8), mat.cristalOscuro);
        sup.position.set(lado * 0.04, -0.14, 0.02);
        sup.rotation.z = lado * 0.22;
        sup.castShadow = true;
        brazo.add(sup);

        const brazalete = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.042, 0.26, 8), mat.cristalCeleste);
        brazalete.position.set(lado * 0.10, -0.36, 0.13);
        brazalete.rotation.x = -0.68;
        brazalete.rotation.z = lado * 0.12;
        brazalete.castShadow = true;
        brazo.add(brazalete);

        const aroMuneca = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.009, 8, 18), mat.oroAstral);
        aroMuneca.position.set(lado * 0.11, -0.42, 0.19);
        aroMuneca.rotation.x = Math.PI / 2 - 0.68;
        brazo.add(aroMuneca);

        const mano = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), mat.cristalOscuro);
        mano.scale.set(0.85, 0.65, 1.35);
        mano.position.set(lado * 0.12, -0.46, 0.24);
        brazo.add(mano);

        return brazo;
      }
      cuerpo.add(crearBrazo(-1));
      cuerpo.add(crearBrazo(1));

      // Artefacto mano derecha (+X): Orrery holográfico levitando sobre la palma
      const orrery = new THREE.Group();
      orrery.position.set(0.42, 1.07, 0.34);
      cuerpo.add(orrery);

      const solOrrery = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 1), mat.luzNucleo);
      orrery.add(solOrrery);

      const orrAro1 = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.006, 8, 28), mat.oroAstral);
      orrAro1.rotation.set(0.8, 0.4, 0);
      orrery.add(orrAro1);

      const orrAro2 = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.005, 8, 28), mat.cristalCeleste);
      orrAro2.rotation.set(-0.6, 0.9, 0.5);
      orrery.add(orrAro2);

      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const luna = new THREE.Mesh(new THREE.OctahedronGeometry(0.017, 0), mat.cristalVioleta);
        luna.position.set(Math.cos(a) * 0.14, Math.sin(a) * 0.06, Math.sin(a) * 0.11);
        orrery.add(luna);
      }

      // Artefacto mano izquierda (-X): Prisma rúnico en anillo dorado
      const prismaGroup = new THREE.Group();
      prismaGroup.position.set(-0.42, 1.05, 0.30);
      cuerpo.add(prismaGroup);

      const prisma = new THREE.Mesh(new THREE.OctahedronGeometry(0.072, 0), mat.cristalVioleta);
      prisma.scale.set(0.75, 1.45, 0.75);
      prismaGroup.add(prisma);

      const aroPrisma = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.006, 8, 24), mat.oroAstral);
      aroPrisma.rotation.y = Math.PI / 3;
      prismaGroup.add(aroPrisma);

      // 6. Astrolabio dorsal (2 anillos orbitales en la espalda — icónico desde 360°)
      const astrolabio = new THREE.Group();
      astrolabio.position.set(0, 1.34, -0.24);
      cuerpo.add(astrolabio);

      const aroEspalda1 = new THREE.Mesh(new THREE.TorusGeometry(0.56, 0.013, 8, 44), mat.oroAstral);
      aroEspalda1.rotation.set(0.16, 0.08, 0);
      astrolabio.add(aroEspalda1);

      const aroEspalda2 = new THREE.Mesh(new THREE.TorusGeometry(0.43, 0.009, 8, 36), mat.cristalCeleste);
      aroEspalda2.rotation.set(-0.22, -0.25, 0.45);
      astrolabio.add(aroEspalda2);

      // 4 nodos luminosos en los puntos cardinales del astrolabio
      for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const nodo = new THREE.Mesh(new THREE.OctahedronGeometry(0.032, 0), mat.luzNucleo);
        nodo.position.set(Math.cos(ang) * 0.56, Math.sin(ang) * 0.56, 0);
        aroEspalda1.add(nodo);
      }

      // 7. 14 fragmentos de cristal flotando en órbita (1 solo Draw Call con InstancedMesh)
      const shardGeo = new THREE.OctahedronGeometry(0.048, 0);
      shardGeo.scale(0.55, 1.85, 0.55);
      const shardCount = 14;
      const shards = new THREE.InstancedMesh(shardGeo, mat.cristalCeleste, shardCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < shardCount; i++) {
        const ang = (i / shardCount) * Math.PI * 2;
        const rad = 0.46 + (i % 3) * 0.14;
        const py = 0.36 + (i / shardCount) * 1.42;
        dummy.position.set(Math.cos(ang) * rad, py, Math.sin(ang) * rad);
        dummy.rotation.set(i * 0.5, ang, (i % 2 === 0 ? 1 : -1) * 0.25);
        const sc = 0.65 + (i % 4) * 0.22;
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        shards.setMatrixAt(i, dummy.matrix);
      }
      shards.instanceMatrix.needsUpdate = true;
      cuerpo.add(shards);

      // 8. 56 motas de polvo estelar ascendente (1 solo Draw Call con Points)
      const pCount = 56;
      const pPos = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        const ang = i * 2.39996; // ángulo áureo
        const rad = 0.28 + ((i * 37) % 100) / 100 * 0.52;
        pPos[i * 3] = Math.cos(ang) * rad;
        pPos[i * 3 + 1] = 0.15 + (i / pCount) * 1.95;
        pPos[i * 3 + 2] = Math.sin(ang) * rad;
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      const particulas = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({
          map: crearTexChispa(),
          color: 0xa6ecff,
          size: 0.085,
          transparent: true,
          opacity: 0.85,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      root.add(particulas);

      // Hook listo para animarlo cuando lo importes a tu juego de fantasía
      root.userData.update = function (tiempo) {
        cuerpo.position.y = Math.sin(tiempo * 1.8) * 0.045;
        coronaGroup.rotation.y = tiempo * 0.9;
        orrery.rotation.y = tiempo * 1.4;
        orrAro1.rotation.z = tiempo * 1.1;
        orrAro2.rotation.x = -0.6 + tiempo * 0.85;
        prismaGroup.rotation.y = -tiempo * 1.25;
        aroEspalda1.rotation.z = tiempo * 0.35;
        aroEspalda2.rotation.z = -tiempo * 0.52;
        shards.rotation.y = tiempo * 0.28;
        particulas.rotation.y = -tiempo * 0.18;
      };

      return root;
    }
  });
})();
