/* ============================================================================
 * PERSONAJE: Gemini · Neón (Edición Overdrive — Escala Humana 2.18m)
 * Archivo:   personajes/personaje3.js
 * Motor:     Three.js r128 + window.PERSONAJE_CORE
 * ============================================================================ */
(function () {
  if (!window.PERSONAJE_CORE || !window.THREE) return;

  const cache = {};

  // --- Textura procedural: Armadura obsidiana + mapa emisivo de circuitos neón ---
  function crearTexCircuitos() {
    if (cache.circuitoBase && cache.circuitoEmissive) {
      return { base: cache.circuitoBase, emissive: cache.circuitoEmissive };
    }

    // 1. Albedo oscuro metálico
    const cBase = document.createElement('canvas');
    cBase.width = 256;
    cBase.height = 256;
    const ctxB = cBase.getContext('2d');
    const gB = ctxB.createLinearGradient(0, 0, 256, 256);
    gB.addColorStop(0.0, '#0a0f1d');
    gB.addColorStop(0.5, '#12192b');
    gB.addColorStop(1.0, '#070a14');
    ctxB.fillStyle = gB;
    ctxB.fillRect(0, 0, 256, 256);

    // Panelado diagonal sutil
    ctxB.strokeStyle = 'rgba(120, 165, 220, 0.14)';
    ctxB.lineWidth = 2;
    for (let i = -256; i < 512; i += 32) {
      ctxB.beginPath();
      ctxB.moveTo(i, 0);
      ctxB.lineTo(i + 128, 256);
      ctxB.stroke();
    }

    // 2. Mapa emisivo puro (negro = apagado, cian/magenta = neón encendido)
    const cEm = document.createElement('canvas');
    cEm.width = 256;
    cEm.height = 256;
    const ctxE = cEm.getContext('2d');
    ctxE.fillStyle = '#000000';
    ctxE.fillRect(0, 0, 256, 256);

    // Trazos de circuitos cian eléctrico
    ctxE.strokeStyle = '#00f0ff';
    ctxE.lineWidth = 2.6;
    for (let x = 24; x < 256; x += 64) {
      ctxE.beginPath();
      ctxE.moveTo(x, 0);
      ctxE.lineTo(x, 76);
      ctxE.lineTo(x + 18, 96);
      ctxE.lineTo(x + 18, 172);
      ctxE.lineTo(x, 192);
      ctxE.lineTo(x, 256);
      ctxE.stroke();

      // Nodos brillantes
      ctxE.fillStyle = '#d8ffff';
      ctxE.beginPath();
      ctxE.arc(x + 18, 134, 3.2, 0, Math.PI * 2);
      ctxE.fill();
    }

    // Trazos secundarios en magenta neón
    ctxE.strokeStyle = '#ff1f9d';
    ctxE.lineWidth = 2.0;
    for (let x = 56; x < 256; x += 64) {
      ctxE.beginPath();
      ctxE.moveTo(x, 0);
      ctxE.lineTo(x - 14, 60);
      ctxE.lineTo(x - 14, 196);
      ctxE.lineTo(x, 256);
      ctxE.stroke();

      ctxE.fillStyle = '#ffb8e2';
      ctxE.beginPath();
      ctxE.arc(x - 14, 60, 2.5, 0, Math.PI * 2);
      ctxE.fill();
    }

    // Líneas horizontales de sincronía
    ctxE.strokeStyle = 'rgba(0, 240, 255, 0.55)';
    ctxE.lineWidth = 1.4;
    ctxE.beginPath();
    ctxE.moveTo(0, 128); ctxE.lineTo(256, 128);
    ctxE.stroke();

    const baseTex = new THREE.CanvasTexture(cBase);
    baseTex.encoding = THREE.sRGBEncoding;
    baseTex.wrapS = THREE.RepeatWrapping;
    baseTex.wrapT = THREE.RepeatWrapping;

    const emTex = new THREE.CanvasTexture(cEm);
    emTex.encoding = THREE.sRGBEncoding;
    emTex.wrapS = THREE.RepeatWrapping;
    emTex.wrapT = THREE.RepeatWrapping;

    cache.circuitoBase = baseTex;
    cache.circuitoEmissive = emTex;
    return { base: baseTex, emissive: emTex };
  }

  // --- Textura procedural: Plataforma holográfica hexagonal + estrella de 4 puntas ---
  function crearTexSelloNeon() {
    if (cache.selloTex) return cache.selloTex;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);

    const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 124);
    g.addColorStop(0.0, 'rgba(0, 245, 255, 0.42)');
    g.addColorStop(0.42, 'rgba(255, 31, 157, 0.24)');
    g.addColorStop(0.78, 'rgba(98, 54, 255, 0.10)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    // Hexágono exterior neón cian
    ctx.strokeStyle = 'rgba(0, 245, 255, 0.9)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 - Math.PI / 6;
      const x = 128 + Math.cos(a) * 110;
      const y = 128 + Math.sin(a) * 110;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    // Anillo segmentado magenta
    ctx.strokeStyle = 'rgba(255, 42, 164, 0.85)';
    ctx.lineWidth = 2.2;
    for (let i = 0; i < 8; i++) {
      const start = (i / 8) * Math.PI * 2 + 0.08;
      const end = ((i + 1) / 8) * Math.PI * 2 - 0.14;
      ctx.beginPath();
      ctx.arc(128, 128, 86, start, end);
      ctx.stroke();
    }

    // Estrella Gemini central en blanco-cian
    ctx.strokeStyle = 'rgba(235, 252, 255, 0.92)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(128, 36);
    ctx.quadraticCurveTo(140, 116, 220, 128);
    ctx.quadraticCurveTo(140, 140, 128, 220);
    ctx.quadraticCurveTo(116, 140, 36, 128);
    ctx.quadraticCurveTo(116, 116, 128, 36);
    ctx.closePath();
    ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    cache.selloTex = tex;
    return tex;
  }

  // --- Textura procedural: Chispa neón afilada ---
  function crearTexChispaNeon() {
    if (cache.chispaTex) return cache.chispaTex;
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
    g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    g.addColorStop(0.25, 'rgba(130, 248, 255, 0.95)');
    g.addColorStop(0.60, 'rgba(255, 45, 165, 0.40)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);

    // Destello en cruz sutil
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.fillRect(30, 10, 4, 44);
    ctx.fillRect(10, 30, 44, 4);

    const tex = new THREE.CanvasTexture(c);
    cache.chispaTex = tex;
    return tex;
  }

  // --- Geometría 3D: Estrella de 4 puntas de Gemini (biselada) ---
  function crearEstrellaGeminiGeo(radio, profundidad) {
    const s = new THREE.Shape();
    const rx = radio * 0.80;
    const c = radio * 0.13;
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
      bevelSize: radio * 0.045,
      bevelSegments: 2,
      curveSegments: 10
    });
    geo.translate(0, 0, -profundidad * 0.5);
    geo.computeVertexNormals();
    return geo;
  }

  // --- Helper para crear arcos y conductos neón ---
  function crearTubo(puntos, radio, segs, mat) {
    const curva = new THREE.CatmullRomCurve3(puntos);
    const geo = new THREE.TubeGeometry(curva, segs || 14, radio, 8, false);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    return mesh;
  }

  // --- Paleta de materiales PBR Neón Overdrive ---
  function obtenerMateriales() {
    if (cache.mats) return cache.mats;
    const circ = crearTexCircuitos();
    cache.mats = {
      armaduraCircuito: new THREE.MeshPhysicalMaterial({
        map: circ.base,
        emissive: 0xffffff,
        emissiveMap: circ.emissive,
        emissiveIntensity: 1.45,
        metalness: 0.58,
        roughness: 0.18,
        clearcoat: 1.0,
        clearcoatRoughness: 0.05,
        envMapIntensity: 1.85
      }),
      obsidianaPura: new THREE.MeshPhysicalMaterial({
        color: 0x090d17,
        metalness: 0.72,
        roughness: 0.12,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 2.0,
        flatShading: true
      }),
      grafitoMate: new THREE.MeshStandardMaterial({
        color: 0x161d2e,
        metalness: 0.65,
        roughness: 0.36,
        envMapIntensity: 1.35
      }),
      visorEspejo: new THREE.MeshPhysicalMaterial({
        color: 0x050812,
        metalness: 0.55,
        roughness: 0.03,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        envMapIntensity: 2.4
      }),
      neonCian: new THREE.MeshStandardMaterial({
        color: 0xc4fcff,
        emissive: 0x00f0ff,
        emissiveIntensity: 2.05,
        roughness: 0.08,
        metalness: 0.1
      }),
      neonMagenta: new THREE.MeshStandardMaterial({
        color: 0xffc8ea,
        emissive: 0xff1c98,
        emissiveIntensity: 1.95,
        roughness: 0.08,
        metalness: 0.1
      }),
      neonVioleta: new THREE.MeshStandardMaterial({
        color: 0xd8ccff,
        emissive: 0x7c3aed,
        emissiveIntensity: 1.65,
        roughness: 0.12,
        metalness: 0.18,
        flatShading: true
      }),
      neonBlanco: new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xe6fdff,
        emissiveIntensity: 2.4,
        roughness: 0.05,
        metalness: 0.05
      }),
      prismaHoloCian: new THREE.MeshBasicMaterial({
        color: 0x1cf2ff,
        transparent: true,
        opacity: 0.74,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      }),
      prismaHoloMagenta: new THREE.MeshBasicMaterial({
        color: 0xff2ca8,
        transparent: true,
        opacity: 0.72,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    };
    return cache.mats;
  }

  window.PERSONAJE_CORE.registrar({
    codigo: 'P3',
    categoria: 'autos',
    archivo: 'personajes/personaje3.js',
    nombre: 'Gemini · Neón',
    subtitulo: 'Modo Overdrive · Vidrio-obsidiana, circuitos emisivos y alas de prisma (2.18m)',
    largo: 1.65,
    ancho: 1.85,
    alto: 2.18,
    crear: function () {
      const root = new THREE.Group();
      const mat = obtenerMateriales();

      // 1. Sombra de contacto + Sello hexagonal neón en el suelo (y = 0)
      window.PERSONAJE_CORE.agregarSombraContacto(root, 1.55, 1.55);
      const sello = new THREE.Mesh(
        new THREE.PlaneGeometry(1.75, 1.75),
        new THREE.MeshBasicMaterial({
          map: crearTexSelloNeon(),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      sello.rotation.x = -Math.PI / 2;
      sello.position.y = 0.022;
      root.add(sello);

      // Anillo rasante holográfico giratorio sobre la base
      const aroSuelo = new THREE.Mesh(
        new THREE.TorusGeometry(0.76, 0.008, 8, 48),
        mat.prismaHoloCian
      );
      aroSuelo.rotation.x = Math.PI / 2;
      aroSuelo.position.y = 0.055;
      root.add(aroSuelo);

      // Grupo principal animable
      const cuerpo = new THREE.Group();
      root.add(cuerpo);

      // 2. Piernas ciber-estilizadas con propulsores neón y rodilleras en V
      [-1, 1].forEach((lado) => {
        const pierna = new THREE.Group();
        pierna.position.set(lado * 0.135, 0, 0);

        // Muslo facetado con circuitos
        const muslo = new THREE.Mesh(new THREE.CylinderGeometry(0.074, 0.058, 0.38, 8), mat.armaduraCircuito);
        muslo.position.set(0, 0.77, 0.01);
        muslo.rotation.z = lado * -0.04;
        muslo.castShadow = true;
        pierna.add(muslo);

        // Franja neón lateral en el muslo
        const tiraMuslo = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.28, 0.022), mat.neonCian);
        tiraMuslo.position.set(lado * 0.068, 0.77, 0.01);
        pierna.add(tiraMuslo);

        // Rodillera angular de obsidiana + núcleo magenta
        const rodillera = new THREE.Mesh(new THREE.OctahedronGeometry(0.062, 0), mat.obsidianaPura);
        rodillera.scale.set(0.85, 1.25, 0.95);
        rodillera.position.set(lado * 0.01, 0.57, 0.045);
        rodillera.castShadow = true;
        pierna.add(rodillera);

        const luzRodilla = new THREE.Mesh(new THREE.OctahedronGeometry(0.028, 0), mat.neonMagenta);
        luzRodilla.scale.set(0.9, 1.3, 0.5);
        luzRodilla.position.set(lado * 0.01, 0.57, 0.095);
        pierna.add(luzRodilla);

        // Greba aerodinámica
        const greba = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.040, 0.40, 8), mat.armaduraCircuito);
        greba.position.set(lado * 0.018, 0.35, -0.01);
        greba.castShadow = true;
        pierna.add(greba);

        // Espolón trasero luminoso (velocidad)
        const aletaTalon = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), mat.neonCian);
        aletaTalon.scale.set(0.26, 2.55, 0.95);
        aletaTalon.position.set(lado * 0.025, 0.34, -0.068);
        aletaTalon.rotation.x = -0.28;
        pierna.add(aletaTalon);

        // Bota afilada + suela propulsora
        const bota = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.095, 0.22), mat.obsidianaPura);
        bota.position.set(lado * 0.018, 0.135, 0.035);
        bota.castShadow = true;
        pierna.add(bota);

        const suelaNeon = new THREE.Mesh(new THREE.BoxGeometry(0.096, 0.018, 0.225), mat.neonCian);
        suelaNeon.position.set(lado * 0.018, 0.088, 0.035);
        pierna.add(suelaNeon);

        const aroTobillo = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.008, 8, 22), mat.neonMagenta);
        aroTobillo.rotation.x = Math.PI / 2;
        aroTobillo.position.set(lado * 0.018, 0.20, 0.0);
        pierna.add(aroTobillo);

        cuerpo.add(pierna);
      });

      // 3. Cintura + Faldones partidos tipo gabardina ciber-futurista
      const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.115, 0.17, 8), mat.grafitoMate);
      pelvis.scale.set(1.14, 1.0, 0.78);
      pelvis.position.y = 0.99;
      pelvis.castShadow = true;
      cuerpo.add(pelvis);

      const cinto = new THREE.Mesh(new THREE.TorusGeometry(0.162, 0.017, 8, 28), mat.obsidianaPura);
      cinto.rotation.x = Math.PI / 2;
      cinto.position.y = 1.045;
      cuerpo.add(cinto);

      const lineaCinto = new THREE.Mesh(new THREE.TorusGeometry(0.168, 0.006, 8, 28), mat.neonCian);
      lineaCinto.rotation.x = Math.PI / 2;
      lineaCinto.position.y = 1.045;
      cuerpo.add(lineaCinto);

      const hebilla = new THREE.Mesh(crearEstrellaGeminiGeo(0.055, 0.014), mat.neonBlanco);
      hebilla.position.set(0, 1.045, 0.172);
      cuerpo.add(hebilla);

      // 4 faldones en cuchilla (2 laterales + 2 traseros con ribete neón)
      const faldConfigs = [
        { x: -0.20, z: -0.04, ry: -0.45, rx: 0.12, rz: -0.18, len: 0.62, edgeMat: mat.neonCian },
        { x:  0.20, z: -0.04, ry:  0.45, rx: 0.12, rz:  0.18, len: 0.62, edgeMat: mat.neonCian },
        { x: -0.11, z: -0.15, ry: -0.15, rx: 0.24, rz: -0.08, len: 0.76, edgeMat: mat.neonMagenta },
        { x:  0.11, z: -0.15, ry:  0.15, rx: 0.24, rz:  0.08, len: 0.76, edgeMat: mat.neonMagenta }
      ];
      faldConfigs.forEach((fc) => {
        const fGroup = new THREE.Group();
        fGroup.position.set(fc.x, 1.00, fc.z);
        fGroup.rotation.set(fc.rx, fc.ry, fc.rz);

        const placa = new THREE.Mesh(new THREE.BoxGeometry(0.11, fc.len, 0.022), mat.armaduraCircuito);
        placa.position.y = -fc.len * 0.5;
        placa.castShadow = true;
        fGroup.add(placa);

        const filo = new THREE.Mesh(new THREE.BoxGeometry(0.116, 0.024, 0.028), fc.edgeMat);
        filo.position.y = -fc.len;
        fGroup.add(filo);

        const vena = new THREE.Mesh(new THREE.BoxGeometry(0.014, fc.len * 0.92, 0.028), fc.edgeMat);
        vena.position.y = -fc.len * 0.48;
        fGroup.add(vena);

        cuerpo.add(fGroup);
      });

      // 4. Torso: Coraza V-tapered + Reactor Estrella Gemini + Cuello Cyber-Tech
      const abdomen = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.135, 0.22, 8), mat.grafitoMate);
      abdomen.scale.set(1.06, 1.0, 0.78);
      abdomen.position.y = 1.15;
      abdomen.castShadow = true;
      cuerpo.add(abdomen);

      const pecho = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.165, 0.34, 8), mat.armaduraCircuito);
      pecho.scale.set(1.12, 1.0, 0.80);
      pecho.position.y = 1.37;
      pecho.castShadow = true;
      cuerpo.add(pecho);

      // Placas pectorales angulares en V
      [-1, 1].forEach((lado) => {
        const placaP = new THREE.Mesh(new THREE.BoxGeometry(0.15, 0.18, 0.045), mat.obsidianaPura);
        placaP.position.set(lado * 0.105, 1.39, 0.155);
        placaP.rotation.set(-0.14, lado * -0.28, lado * -0.18);
        placaP.castShadow = true;
        cuerpo.add(placaP);

        const ribeteP = new THREE.Mesh(new THREE.BoxGeometry(0.155, 0.014, 0.052), mat.neonCian);
        ribeteP.position.set(lado * 0.105, 1.46, 0.162);
        ribeteP.rotation.set(-0.14, lado * -0.28, lado * -0.18);
        cuerpo.add(ribeteP);
      });

      // Reactor pectoral: Estrella de 4 puntas Gemini en blanco láser + aros duales
      const reactorGroup = new THREE.Group();
      reactorGroup.position.set(0, 1.35, 0.195);
      cuerpo.add(reactorGroup);

      const estrellaPecho = new THREE.Mesh(crearEstrellaGeminiGeo(0.105, 0.020), mat.neonBlanco);
      reactorGroup.add(estrellaPecho);

      const aroPecho1 = new THREE.Mesh(new THREE.TorusGeometry(0.095, 0.008, 8, 24), mat.neonCian);
      aroPecho1.position.z = -0.006;
      reactorGroup.add(aroPecho1);

      const aroPecho2 = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.006, 8, 24), mat.neonMagenta);
      aroPecho2.position.z = -0.012;
      reactorGroup.add(aroPecho2);

      // Cuello alto cyber-flared abierto al frente con neón interior
      const cuelloAltoGeo = new THREE.CylinderGeometry(0.245, 0.18, 0.22, 12, 1, true, Math.PI * 0.26, Math.PI * 1.48);
      const cuelloAlto = new THREE.Mesh(cuelloAltoGeo, mat.obsidianaPura);
      cuelloAlto.position.set(0, 1.59, -0.02);
      cuelloAlto.castShadow = true;
      cuerpo.add(cuelloAlto);

      const filoCuello = new THREE.Mesh(
        new THREE.TorusGeometry(0.245, 0.010, 8, 24, Math.PI * 1.48),
        mat.neonMagenta
      );
      filoCuello.rotation.x = Math.PI / 2;
      filoCuello.rotation.z = -Math.PI * 0.24;
      filoCuello.position.set(0, 1.70, -0.02);
      cuerpo.add(filoCuello);

      // Hombreras geométricas flotantes de doble nivel
      [-1, 1].forEach((lado) => {
        const homb = new THREE.Group();
        homb.position.set(lado * 0.30, 1.49, 0.0);

        const capa1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), mat.obsidianaPura);
        capa1.scale.set(1.38, 0.36, 0.84);
        capa1.rotation.z = lado * -0.32;
        capa1.castShadow = true;
        homb.add(capa1);

        const barraNeon = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.016, 0.032), mat.neonCian);
        barraNeon.position.set(lado * 0.02, 0.045, 0.05);
        barraNeon.rotation.z = lado * -0.32;
        homb.add(barraNeon);

        const aletaHomb = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), mat.neonMagenta);
        aletaHomb.scale.set(1.4, 0.16, 0.30);
        aletaHomb.position.set(lado * 0.08, 0.09, -0.02);
        aletaHomb.rotation.z = lado * -0.55;
        homb.add(aletaHomb);

        cuerpo.add(homb);
      });

      // 5. Cabeza: Casco obsidiana + Visor V-Neón + Aletas prismáticas + Corona Gemini
      const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.072, 0.14, 10), mat.grafitoMate);
      cuello.position.y = 1.56;
      cuerpo.add(cuello);

      const cabeza = new THREE.Group();
      cabeza.position.set(0, 1.73, 0.01);
      cuerpo.add(cabeza);

      const cascoGeo = new THREE.IcosahedronGeometry(0.142, 1);
      cascoGeo.scale(0.84, 1.12, 0.98);
      const casco = new THREE.Mesh(cascoGeo, mat.obsidianaPura);
      casco.castShadow = true;
      cabeza.add(casco);

      // Visor espejo envolvente
      const visorGeo = new THREE.SphereGeometry(0.128, 16, 12, -Math.PI * 0.40, Math.PI * 0.80, Math.PI * 0.20, Math.PI * 0.62);
      visorGeo.scale.set ? null : null;
      visorGeo.scale(0.83, 1.07, 0.98);
      const visor = new THREE.Mesh(visorGeo, mat.visorEspejo);
      visor.rotation.y = Math.PI / 2;
      visor.position.z = 0.022;
      cabeza.add(visor);

      // Visor óptico en V de cian láser (mirada afilada)
      [-1, 1].forEach((lado) => {
        const ojoBarra = new THREE.Mesh(new THREE.BoxGeometry(0.068, 0.015, 0.018), mat.neonCian);
        ojoBarra.position.set(lado * 0.042, 0.020, 0.128);
        ojoBarra.rotation.set(0, lado * -0.34, lado * 0.22);
        cabeza.add(ojoBarra);

        // Aletas/antenas prismáticas barridas hacia atrás en las sienes
        const aleta = new THREE.Mesh(new THREE.OctahedronGeometry(0.08, 0), mat.obsidianaPura);
        aleta.scale.set(0.18, 0.42, 2.25);
        aleta.position.set(lado * 0.115, 0.055, -0.06);
        aleta.rotation.set(0.32, lado * 0.22, lado * -0.18);
        cabeza.add(aleta);

        const filoAleta = new THREE.Mesh(new THREE.BoxGeometry(0.010, 0.012, 0.28), mat.neonMagenta);
        filoAleta.position.set(lado * 0.125, 0.085, -0.09);
        filoAleta.rotation.set(0.32, lado * 0.22, 0);
        cabeza.add(filoAleta);
      });

      // Corona flotante Neón: Estrella de 4 puntas + doble halo inclinado
      const coronaGroup = new THREE.Group();
      coronaGroup.position.set(0, 0.29, -0.01);
      cabeza.add(coronaGroup);

      const estrellaCorona = new THREE.Mesh(crearEstrellaGeminiGeo(0.115, 0.016), mat.neonBlanco);
      coronaGroup.add(estrellaCorona);

      const haloCorona1 = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.007, 8, 32), mat.neonCian);
      haloCorona1.rotation.x = Math.PI / 2.5;
      coronaGroup.add(haloCorona1);

      const haloCorona2 = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.005, 8, 32), mat.neonMagenta);
      haloCorona2.rotation.set(Math.PI / 2.1, 0.45, 0);
      coronaGroup.add(haloCorona2);

      // 6. Brazos articulados con brazaletes de energía
      // Brazo derecho (+X) empuñando la Katana de Prisma Neón
      const brazoDer = new THREE.Group();
      brazoDer.position.set(0.29, 1.44, 0.0);
      const bDerSup = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.28, 8), mat.grafitoMate);
      bDerSup.position.set(0.05, -0.13, 0.03);
      bDerSup.rotation.z = 0.30;
      bDerSup.castShadow = true;
      brazoDer.add(bDerSup);

      const bDerInf = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.042, 0.26, 8), mat.armaduraCircuito);
      bDerInf.position.set(0.12, -0.27, 0.14);
      bDerInf.rotation.x = -0.85;
      bDerInf.rotation.z = 0.18;
      bDerInf.castShadow = true;
      brazoDer.add(bDerInf);

      const aroMunDer = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.008, 8, 20), mat.neonCian);
      aroMunDer.position.set(0.14, -0.32, 0.21);
      aroMunDer.rotation.x = Math.PI / 2 - 0.85;
      brazoDer.add(aroMunDer);

      const manoDer = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), mat.obsidianaPura);
      manoDer.position.set(0.15, -0.34, 0.25);
      brazoDer.add(manoDer);
      cuerpo.add(brazoDer);

      // Brazo izquierdo (-X) proyectando el Guantelete Holográfico
      const brazoIzq = new THREE.Group();
      brazoIzq.position.set(-0.29, 1.44, 0.0);
      const bIzqSup = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.28, 8), mat.grafitoMate);
      bIzqSup.position.set(-0.04, -0.13, 0.04);
      bIzqSup.rotation.z = -0.24;
      bIzqSup.castShadow = true;
      brazoIzq.add(bIzqSup);

      const bIzqInf = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.042, 0.26, 8), mat.armaduraCircuito);
      bIzqInf.position.set(-0.09, -0.24, 0.18);
      bIzqInf.rotation.x = -1.12;
      bIzqInf.rotation.z = -0.12;
      bIzqInf.castShadow = true;
      brazoIzq.add(bIzqInf);

      const aroMunIzq = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.008, 8, 20), mat.neonMagenta);
      aroMunIzq.position.set(-0.11, -0.26, 0.26);
      aroMunIzq.rotation.x = Math.PI / 2 - 1.12;
      brazoIzq.add(aroMunIzq);

      const manoIzq = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), mat.obsidianaPura);
      manoIzq.position.set(-0.11, -0.26, 0.31);
      brazoIzq.add(manoIzq);
      cuerpo.add(brazoIzq);

      // 7. Katana de Prisma Neón en mano derecha (+X, apuntando en diagonal ascendente — cero clipping)
      const katana = new THREE.Group();
      katana.position.set(0.44, 1.10, 0.26);
      katana.rotation.set(0.46, 0.12, -0.28);
      cuerpo.add(katana);

      const empunadura = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.015, 0.28, 8), mat.obsidianaPura);
      empunadura.position.y = -0.06;
      katana.add(empunadura);

      const pomo = new THREE.Mesh(new THREE.OctahedronGeometry(0.026, 0), mat.neonMagenta);
      pomo.position.y = -0.21;
      katana.add(pomo);

      // Guarda flotante en anillo neón
      const guarda = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.009, 8, 22), mat.neonCian);
      guarda.rotation.x = Math.PI / 2;
      guarda.position.y = 0.095;
      katana.add(guarda);

      // Hoja principal: lomo de obsidiana + núcleo blanco + filo de plasma magenta
      const lomoHoja = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.92, 0.036), mat.obsidianaPura);
      lomoHoja.position.set(0, 0.58, -0.012);
      lomoHoja.castShadow = true;
      katana.add(lomoHoja);

      const nucleoHoja = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.94, 0.018), mat.neonBlanco);
      nucleoHoja.position.set(0, 0.59, 0.010);
      katana.add(nucleoHoja);

      const filoHoja = new THREE.Mesh(new THREE.BoxGeometry(0.005, 0.96, 0.024), mat.prismaHoloCian);
      filoHoja.position.set(0, 0.60, 0.024);
      katana.add(filoHoja);

      const puntaHoja = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.16, 4), mat.neonCian);
      puntaHoja.scale.set(0.35, 1.0, 1.25);
      puntaHoja.position.set(0, 1.13, 0.006);
      katana.add(puntaHoja);

      // 8. Holograma táctico en mano izquierda (-X): Anillos de comando + Estrella Gemini
      const holoMano = new THREE.Group();
      holoMano.position.set(-0.42, 1.26, 0.36);
      cuerpo.add(holoMano);

      const holoEstrella = new THREE.Mesh(crearEstrellaGeminiGeo(0.072, 0.012), mat.neonBlanco);
      holoMano.add(holoEstrella);

      const holoAro1 = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.006, 8, 28), mat.neonCian);
      holoAro1.rotation.set(0.75, 0.35, 0);
      holoMano.add(holoAro1);

      const holoAro2 = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.005, 8, 28), mat.neonMagenta);
      holoAro2.rotation.set(-0.55, 0.85, 0.4);
      holoMano.add(holoAro2);

      // 9. Alas de Prismas Neón + Doble Anillo Overdrive en la espalda
      const espaldaGroup = new THREE.Group();
      espaldaGroup.position.set(0, 1.38, -0.17);
      cuerpo.add(espaldaGroup);

      // Generador dorsal hexagonal
      const nucleoEspalda = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.075, 0.07, 6), mat.obsidianaPura);
      nucleoEspalda.rotation.x = Math.PI / 2;
      espaldaGroup.add(nucleoEspalda);

      const aroEspaldaCore = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.009, 8, 24), mat.neonBlanco);
      aroEspaldaCore.position.z = -0.036;
      espaldaGroup.add(aroEspaldaCore);

      // 2 Anillos Overdrive giratorios detrás de la espalda
      const aroOver1 = new THREE.Mesh(new THREE.TorusGeometry(0.54, 0.011, 8, 48), mat.neonCian);
      aroOver1.position.z = -0.08;
      aroOver1.rotation.set(0.14, 0.08, 0);
      espaldaGroup.add(aroOver1);

      const aroOver2 = new THREE.Mesh(new THREE.TorusGeometry(0.41, 0.009, 8, 40), mat.neonMagenta);
      aroOver2.position.z = -0.06;
      aroOver2.rotation.set(-0.18, -0.22, 0.4);
      espaldaGroup.add(aroOver2);

      // 4 nodos de velocidad en el anillo exterior
      for (let i = 0; i < 4; i++) {
        const ang = (i / 4) * Math.PI * 2;
        const nodo = new THREE.Mesh(new THREE.OctahedronGeometry(0.030, 0), mat.neonBlanco);
        nodo.position.set(Math.cos(ang) * 0.54, Math.sin(ang) * 0.54, 0);
        aroOver1.add(nodo);
      }

      // 3 pares de cuchillas-prisma flotantes formando alas geométricas
      const wingSpecs = [
        { ox: 0.44, oy:  0.34, oz: -0.14, len: 0.86, wid: 0.11, rz: -0.52, ry: -0.24, holo: mat.prismaHoloCian,    filo: mat.neonCian },
        { ox: 0.48, oy:  0.04, oz: -0.18, len: 0.74, wid: 0.10, rz: -0.14, ry: -0.28, holo: mat.prismaHoloMagenta, filo: mat.neonMagenta },
        { ox: 0.36, oy: -0.24, oz: -0.16, len: 0.56, wid: 0.08, rz:  0.32, ry: -0.20, holo: mat.prismaHoloCian,    filo: mat.neonBlanco }
      ];

      [-1, 1].forEach((lado) => {
        wingSpecs.forEach((ws) => {
          const pluma = new THREE.Group();
          pluma.position.set(lado * ws.ox, ws.oy, ws.oz);
          pluma.rotation.set(0, lado * ws.ry, lado * ws.rz);

          // Marco de obsidiana liviano
          const marco = new THREE.Mesh(new THREE.BoxGeometry(ws.len * 0.55, 0.026, 0.022), mat.obsidianaPura);
          marco.position.x = lado * -ws.len * 0.16;
          pluma.add(marco);

          // Haz prismático translúcido aditivo
          const lamina = new THREE.Mesh(new THREE.OctahedronGeometry(0.5, 0), ws.holo);
          lamina.scale.set(ws.len, ws.wid, 0.022);
          pluma.add(lamina);

          // Vena central de neón puro
          const vena = new THREE.Mesh(new THREE.BoxGeometry(ws.len * 0.92, 0.012, 0.014), ws.filo);
          pluma.add(vena);

          espaldaGroup.add(pluma);
        });

        // Conducto luminoso conectando el generador dorsal al arranque del ala
        const ptsCond = [
          new THREE.Vector3(lado * 0.08, 0.02, -0.02),
          new THREE.Vector3(lado * 0.22, 0.12, -0.09),
          new THREE.Vector3(lado * 0.32, 0.20, -0.12)
        ];
        espaldaGroup.add(crearTubo(ptsCond, 0.008, 10, mat.neonCian));
      });

      // 10. 18 prismas de datos flotando en hélice (1 Draw Call con InstancedMesh)
      const prismGeo = new THREE.OctahedronGeometry(0.044, 0);
      prismGeo.scale(0.45, 2.1, 0.45);
      const prismCount = 18;
      const prismas = new THREE.InstancedMesh(prismGeo, mat.neonVioleta, prismCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < prismCount; i++) {
        const ang = (i / prismCount) * Math.PI * 2;
        const rad = 0.50 + (i % 3) * 0.16;
        const py = 0.22 + (i / prismCount) * 1.72;
        dummy.position.set(Math.cos(ang) * rad, py, Math.sin(ang) * rad);
        dummy.rotation.set(i * 0.4, ang, (i % 2 === 0 ? 1 : -1) * 0.35);
        const sc = 0.62 + (i % 4) * 0.22;
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        prismas.setMatrixAt(i, dummy.matrix);
      }
      prismas.instanceMatrix.needsUpdate = true;
      cuerpo.add(prismas);

      // 11. 72 chispas neón ascendentes (Cian + Magenta + Violeta + Blanco — 1 Draw Call)
      const pCount = 72;
      const pPos = new Float32Array(pCount * 3);
      const pCol = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        const ang = i * 2.39996;
        const rad = 0.24 + ((i * 53) % 100) / 100 * 0.66;
        pPos[i * 3] = Math.cos(ang) * rad;
        pPos[i * 3 + 1] = 0.10 + (i / pCount) * 2.02;
        pPos[i * 3 + 2] = Math.sin(ang) * rad;

        const mod = i % 4;
        if (mod === 0) {
          // Cian eléctrico
          pCol[i * 3] = 0.0; pCol[i * 3 + 1] = 0.95; pCol[i * 3 + 2] = 1.0;
        } else if (mod === 1) {
          // Magenta neón
          pCol[i * 3] = 1.0; pCol[i * 3 + 1] = 0.14; pCol[i * 3 + 2] = 0.62;
        } else if (mod === 2) {
          // Violeta eléctrico
          pCol[i * 3] = 0.58; pCol[i * 3 + 1] = 0.32; pCol[i * 3 + 2] = 1.0;
        } else {
          // Blanco láser
          pCol[i * 3] = 0.95; pCol[i * 3 + 1] = 1.0; pCol[i * 3 + 2] = 1.0;
        }
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
      const particulas = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({
          map: crearTexChispaNeon(),
          size: 0.095,
          vertexColors: true,
          transparent: true,
          opacity: 0.90,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      root.add(particulas);

      // Hook listo para animarlo a alta velocidad en tu juego
      root.userData.update = function (tiempo) {
        cuerpo.position.y = Math.sin(tiempo * 2.6) * 0.045;
        aroSuelo.rotation.z = tiempo * 0.9;
        coronaGroup.rotation.y = tiempo * 1.4;
        haloCorona2.rotation.z = -tiempo * 1.8;
        aroPecho1.rotation.z = tiempo * 1.5;
        aroPecho2.rotation.z = -tiempo * 2.1;
        holoMano.rotation.y = tiempo * 1.9;
        holoAro1.rotation.z = tiempo * 2.4;
        holoAro2.rotation.x = -0.55 + tiempo * 1.7;
        aroOver1.rotation.z = tiempo * 0.95;
        aroOver2.rotation.z = -tiempo * 1.45;
        prismas.rotation.y = tiempo * 0.55;
        particulas.rotation.y = -tiempo * 0.32;
      };

      return root;
    }
  });
})();
