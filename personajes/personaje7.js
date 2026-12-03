/* ============================================================================
 * PERSONAJE: Gemini · Carbón (Plan Máximo / Singularidad — Escala Soberana 2.32m)
 * Archivo:   personajes/personaje5.js
 * Motor:     Three.js r128 + window.PERSONAJE_CORE
 * ============================================================================ */
(function () {
  if (!window.PERSONAJE_CORE || !window.THREE) return;

  const cache = {};

  // --- Textura procedural: Armadura de Grafeno Hexagonal + fisuras de platino/oro ---
  function crearTexGrafeno() {
    if (cache.grafBase && cache.grafEm) {
      return { base: cache.grafBase, emissive: cache.grafEm };
    }

    // Helper para dibujar malla hexagonal (estructura molecular del grafeno)
    function dibujarHexGrid(ctx, radio, color, grosor) {
      ctx.strokeStyle = color;
      ctx.lineWidth = grosor;
      const dx = radio * 1.5;
      const dy = radio * Math.sqrt(3);
      for (let col = -1; col < 14; col++) {
        for (let row = -1; row < 12; row++) {
          const cx = col * dx;
          const cy = row * dy + (col % 2 === 0 ? 0 : dy * 0.5);
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const a = (i / 6) * Math.PI * 2;
            const x = cx + Math.cos(a) * radio;
            const y = cy + Math.sin(a) * radio;
            if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
          }
          ctx.closePath();
          ctx.stroke();
        }
      }
    }

    // 1. Albedo: carbono mate profundo con relieve hexagonal sutil
    const cB = document.createElement('canvas');
    cB.width = 256;
    cB.height = 256;
    const ctxB = cB.getContext('2d');
    const gB = ctxB.createLinearGradient(0, 0, 256, 256);
    gB.addColorStop(0.0, '#090a0d');
    gB.addColorStop(0.5, '#13151b');
    gB.addColorStop(1.0, '#060709');
    ctxB.fillStyle = gB;
    ctxB.fillRect(0, 0, 256, 256);

    dibujarHexGrid(ctxB, 18, 'rgba(95, 102, 118, 0.22)', 1.5);

    // 2. Mapa emisivo: fisuras sobrias de energía blanca-platino y oro champán
    const cE = document.createElement('canvas');
    cE.width = 256;
    cE.height = 256;
    const ctxE = cE.getContext('2d');
    ctxE.fillStyle = '#000000';
    ctxE.fillRect(0, 0, 256, 256);

    // Grietas principales en oro pálido (presión extrema -> luz escapando)
    ctxE.strokeStyle = '#f2d398';
    ctxE.lineWidth = 2.0;
    const grietas = [
      [[34, 0], [52, 74], [38, 146], [62, 256]],
      [[128, 0], [128, 86], [148, 134], [128, 182], [128, 256]],
      [[216, 0], [198, 92], [218, 174], [202, 256]]
    ];
    grietas.forEach((pts) => {
      ctxE.beginPath();
      pts.forEach((p, idx) => (idx === 0 ? ctxE.moveTo(p[0], p[1]) : ctxE.lineTo(p[0], p[1])));
      ctxE.stroke();
    });

    // Filamentos finos en blanco platino
    ctxE.strokeStyle = '#eef4ff';
    ctxE.lineWidth = 1.0;
    ctxE.beginPath();
    ctxE.moveTo(52, 74); ctxE.lineTo(128, 86);
    ctxE.moveTo(148, 134); ctxE.lineTo(198, 92);
    ctxE.moveTo(38, 146); ctxE.lineTo(128, 182);
    ctxE.stroke();

    // Puntos de presión
    ctxE.fillStyle = '#ffffff';
    [[52, 74], [128, 86], [148, 134], [198, 92], [128, 182]].forEach(([x, y]) => {
      ctxE.beginPath();
      ctxE.arc(x, y, 2.6, 0, Math.PI * 2);
      ctxE.fill();
    });

    const baseTex = new THREE.CanvasTexture(cB);
    baseTex.encoding = THREE.sRGBEncoding;
    baseTex.wrapS = THREE.RepeatWrapping;
    baseTex.wrapT = THREE.RepeatWrapping;

    const emTex = new THREE.CanvasTexture(cE);
    emTex.encoding = THREE.sRGBEncoding;
    emTex.wrapS = THREE.RepeatWrapping;
    emTex.wrapT = THREE.RepeatWrapping;

    cache.grafBase = baseTex;
    cache.grafEm = emTex;
    return { base: baseTex, emissive: emTex };
  }

  // --- Textura procedural: Disco de Acreción estilo Singularidad ---
  function crearTexAcrecion() {
    if (cache.acrecionTex) return cache.acrecionTex;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);

    const g = ctx.createRadialGradient(128, 128, 34, 128, 128, 124);
    g.addColorStop(0.0, 'rgba(0, 0, 0, 0.0)');
    g.addColorStop(0.18, 'rgba(255, 255, 255, 1.0)');
    g.addColorStop(0.32, 'rgba(255, 232, 184, 0.92)');
    g.addColorStop(0.55, 'rgba(218, 165, 86, 0.45)');
    g.addColorStop(0.82, 'rgba(140, 96, 42, 0.12)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    // Anillos orbitales de polvo incandescente
    ctx.strokeStyle = 'rgba(255, 248, 228, 0.78)';
    ctx.lineWidth = 2.0;
    ctx.beginPath(); ctx.arc(128, 128, 52, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(244, 206, 134, 0.42)';
    ctx.lineWidth = 1.4;
    ctx.beginPath(); ctx.arc(128, 128, 78, 0, Math.PI * 2); ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    cache.acrecionTex = tex;
    return tex;
  }

  // --- Textura procedural: Cráter de Vidrio Negro + Sello de Grafeno en el suelo ---
  function crearTexSelloCarbon() {
    if (cache.selloTex) return cache.selloTex;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);

    // Halo oscuro gravitacional con borde platino-oro
    const g = ctx.createRadialGradient(128, 128, 16, 128, 128, 124);
    g.addColorStop(0.0, 'rgba(255, 244, 220, 0.34)');
    g.addColorStop(0.38, 'rgba(222, 182, 112, 0.22)');
    g.addColorStop(0.76, 'rgba(180, 140, 82, 0.08)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    // Doble hexágono soberano (estructura del carbono/grafeno)
    [112, 82, 48].forEach((rad, idx) => {
      ctx.strokeStyle = idx === 0
        ? 'rgba(245, 218, 158, 0.85)'
        : (idx === 1 ? 'rgba(226, 236, 255, 0.65)' : 'rgba(255, 255, 255, 0.88)');
      ctx.lineWidth = idx === 0 ? 2.5 : 1.6;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const a = (i / 6) * Math.PI * 2 + (idx === 1 ? Math.PI / 6 : 0);
        const x = 128 + Math.cos(a) * rad;
        const y = 128 + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    });

    // 6 grietas radiales desde el centro hacia los vértices
    ctx.strokeStyle = 'rgba(246, 222, 168, 0.55)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(128 + Math.cos(a) * 48, 128 + Math.sin(a) * 48);
      ctx.lineTo(128 + Math.cos(a) * 112, 128 + Math.sin(a) * 112);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    cache.selloTex = tex;
    return tex;
  }

  // --- Textura procedural: Partícula de polvo de diamante y luz platino ---
  function crearTexChispaCarbon() {
    if (cache.chispaTex) return cache.chispaTex;
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 28);
    g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    g.addColorStop(0.32, 'rgba(255, 234, 186, 0.88)');
    g.addColorStop(0.70, 'rgba(196, 152, 82, 0.28)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    cache.chispaTex = tex;
    return tex;
  }

  // --- Geometría 3D: Estrella de 4 puntas de Gemini (biselada) ---
  function crearEstrella4Geo(radio, profundidad) {
    const s = new THREE.Shape();
    const rx = radio * 0.78;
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

  // --- Paleta PBR de Carbón (Carbono Mate + Diamante Negro + Platino/Oro + Singularidad) ---
  function obtenerMateriales() {
    if (cache.mats) return cache.mats;
    const graf = crearTexGrafeno();
    cache.mats = {
      grafenoArmadura: new THREE.MeshPhysicalMaterial({
        map: graf.base,
        emissive: 0xffffff,
        emissiveMap: graf.emissive,
        emissiveIntensity: 1.15,
        metalness: 0.42,
        roughness: 0.46,
        clearcoat: 0.35,
        clearcoatRoughness: 0.28,
        envMapIntensity: 1.25
      }),
      carbonoMate: new THREE.MeshStandardMaterial({
        color: 0x0b0c10,
        metalness: 0.25,
        roughness: 0.78,
        envMapIntensity: 0.8
      }),
      diamanteNegro: new THREE.MeshPhysicalMaterial({
        color: 0x101218,
        metalness: 0.78,
        roughness: 0.07,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        envMapIntensity: 2.35,
        flatShading: true
      }),
      platinoImperial: new THREE.MeshStandardMaterial({
        color: 0xe4e8f0,
        metalness: 0.96,
        roughness: 0.14,
        envMapIntensity: 1.9
      }),
      oroChampan: new THREE.MeshStandardMaterial({
        color: 0xe6c88a,
        emissive: 0x4a3614,
        emissiveIntensity: 0.24,
        metalness: 0.92,
        roughness: 0.18,
        envMapIntensity: 1.75
      }),
      luzPlatino: new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xfff1d6,
        emissiveIntensity: 2.3,
        roughness: 0.05,
        metalness: 0.05
      }),
      luzOroCalido: new THREE.MeshStandardMaterial({
        color: 0xffe4b3,
        emissive: 0xf0b85c,
        emissiveIntensity: 1.85,
        roughness: 0.08,
        metalness: 0.1
      }),
      horizonteSucesos: new THREE.MeshBasicMaterial({
        color: 0x000000
      }),
      discoAcrecion: new THREE.MeshBasicMaterial({
        map: crearTexAcrecion(),
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      })
    };
    return cache.mats;
  }

  // Helper para crear un núcleo de singularidad (agujero negro + anillo de fotones + disco)
  function crearSingularidad(radioNegro, mat) {
    const g = new THREE.Group();
    const esfera = new THREE.Mesh(new THREE.SphereGeometry(radioNegro, 18, 14), mat.horizonteSucesos);
    g.add(esfera);

    // Anillo de fotones finísimo pegado al borde del agujero negro
    const foton = new THREE.Mesh(new THREE.TorusGeometry(radioNegro * 1.12, radioNegro * 0.085, 8, 32), mat.luzPlatino);
    g.add(foton);

    // Disco de acreción inclinado
    const disco = new THREE.Mesh(new THREE.PlaneGeometry(radioNegro * 5.2, radioNegro * 5.2), mat.discoAcrecion);
    disco.rotation.x = Math.PI / 2 - 0.24;
    g.add(disco);

    // Segundo halo vertical tenue (lente gravitacional)
    const lente = new THREE.Mesh(new THREE.PlaneGeometry(radioNegro * 3.6, radioNegro * 3.6), mat.discoAcrecion);
    g.add(lente);

    g.userData.disco = disco;
    g.userData.foton = foton;
    return g;
  }

  window.PERSONAJE_CORE.registrar({
    codigo: 'P5',
    categoria: 'autos',
    archivo: 'personajes/personaje5.js',
    nombre: 'Gemini · Carbón',
    subtitulo: 'Plan Máximo · Diamante negro, grafeno, singularidad y mandoble (2.32m)',
    largo: 1.72,
    ancho: 1.88,
    alto: 2.32,
    crear: function () {
      const root = new THREE.Group();
      const mat = obtenerMateriales();

      // 1. Sombra profunda + Sello de cráter de grafeno en el suelo (y = 0)
      window.PERSONAJE_CORE.agregarSombraContacto(root, 1.78, 1.78);
      const sello = new THREE.Mesh(
        new THREE.PlaneGeometry(1.92, 1.92),
        new THREE.MeshBasicMaterial({
          map: crearTexSelloCarbon(),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      sello.rotation.x = -Math.PI / 2;
      sello.position.y = 0.022;
      root.add(sello);

      // Grupo principal (postura imponente, más maciza y sobria que el resto)
      const cuerpo = new THREE.Group();
      root.add(cuerpo);

      // 2. Piernas pesadas de Soberano en Carbono Mate + Placas de Diamante Negro
      [-1, 1].forEach((lado) => {
        const pierna = new THREE.Group();
        pierna.position.set(lado * 0.155, 0, 0);

        // Muslo acorazado grueso
        const muslo = new THREE.Mesh(new THREE.CylinderGeometry(0.088, 0.072, 0.42, 6), mat.grafenoArmadura);
        muslo.position.set(0, 0.80, 0.0);
        muslo.castShadow = true;
        pierna.add(muslo);

        // Rodillera facetada de diamante negro con borde oro champán
        const rodillera = new THREE.Mesh(new THREE.OctahedronGeometry(0.078, 0), mat.diamanteNegro);
        rodillera.scale.set(0.90, 1.32, 0.95);
        rodillera.position.set(0, 0.58, 0.048);
        rodillera.castShadow = true;
        pierna.add(rodillera);

        const filoRod = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.008, 6, 6), mat.oroChampan);
        filoRod.position.set(0, 0.58, 0.095);
        pierna.add(filoRod);

        // Greba hexagonal blindada
        const greba = new THREE.Mesh(new THREE.CylinderGeometry(0.076, 0.056, 0.44, 6), mat.diamanteNegro);
        greba.position.set(lado * 0.01, 0.34, -0.005);
        greba.castShadow = true;
        pierna.add(greba);

        // Fisura vertical de luz platino en la espinillera
        const venaGreba = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.30, 0.022), mat.luzOroCalido);
        venaGreba.position.set(lado * 0.01, 0.35, 0.060);
        pierna.add(venaGreba);

        // Bota pesada anclada firme (base a y = 0.025 — presencia de gravedad real)
        const bota = new THREE.Mesh(new THREE.BoxGeometry(0.118, 0.11, 0.25), mat.carbonoMate);
        bota.position.set(lado * 0.01, 0.080, 0.036);
        bota.castShadow = true;
        pierna.add(bota);

        const placaPie = new THREE.Mesh(new THREE.OctahedronGeometry(0.072, 0), mat.diamanteNegro);
        placaPie.scale.set(0.95, 0.55, 1.55);
        placaPie.position.set(lado * 0.01, 0.105, 0.085);
        pierna.add(placaPie);

        const suela = new THREE.Mesh(new THREE.BoxGeometry(0.122, 0.014, 0.256), mat.oroChampan);
        suela.position.set(lado * 0.01, 0.026, 0.036);
        pierna.add(suela);

        cuerpo.add(pierna);
      });

      // 3. Cintura + Túnica Imperial de Placas de Carbono (abierta al frente)
      const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.175, 0.145, 0.19, 6), mat.carbonoMate);
      pelvis.scale.set(1.12, 1.0, 0.82);
      pelvis.position.y = 1.04;
      pelvis.castShadow = true;
      cuerpo.add(pelvis);

      const cinto = new THREE.Mesh(new THREE.TorusGeometry(0.192, 0.024, 6, 6), mat.diamanteNegro);
      cinto.rotation.x = Math.PI / 2;
      cinto.position.y = 1.10;
      cuerpo.add(cinto);

      const lineaCinto = new THREE.Mesh(new THREE.TorusGeometry(0.198, 0.007, 8, 24), mat.oroChampan);
      lineaCinto.rotation.x = Math.PI / 2;
      lineaCinto.position.y = 1.10;
      cuerpo.add(lineaCinto);

      const hebilla = new THREE.Mesh(new THREE.OctahedronGeometry(0.056, 0), mat.diamanteNegro);
      hebilla.scale.set(0.95, 1.25, 0.5);
      hebilla.position.set(0, 1.10, 0.205);
      cuerpo.add(hebilla);

      const gemaHebilla = new THREE.Mesh(new THREE.OctahedronGeometry(0.024, 0), mat.luzPlatino);
      gemaHebilla.position.set(0, 1.10, 0.232);
      cuerpo.add(gemaHebilla);

      // Manto/faldón trasero pesado en carbono + bordes oro champán (Lathe abierto)
      const ptsManto = [
        new THREE.Vector2(0.42, 0.12),
        new THREE.Vector2(0.35, 0.46),
        new THREE.Vector2(0.26, 0.80),
        new THREE.Vector2(0.195, 1.09)
      ];
      const mantoGeo = new THREE.LatheGeometry(ptsManto, 12, Math.PI * 0.26, Math.PI * 1.48);
      const mantoMat = mat.grafenoArmadura.clone();
      mantoMat.side = THREE.DoubleSide;
      const manto = new THREE.Mesh(mantoGeo, mantoMat);
      manto.castShadow = true;
      manto.receiveShadow = true;
      cuerpo.add(manto);

      const bordeManto = new THREE.Mesh(
        new THREE.TorusGeometry(0.42, 0.012, 8, 24, Math.PI * 1.48),
        mat.oroChampan
      );
      bordeManto.rotation.x = Math.PI / 2;
      bordeManto.rotation.z = -Math.PI * 0.24;
      bordeManto.position.y = 0.12;
      cuerpo.add(bordeManto);

      // Escarcelas laterales de diamante negro en las caderas
      [-1, 1].forEach((lado) => {
        const escarcela = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), mat.diamanteNegro);
        escarcela.scale.set(0.42, 2.35, 0.95);
        escarcela.position.set(lado * 0.245, 0.86, 0.02);
        escarcela.rotation.z = lado * 0.16;
        escarcela.castShadow = true;
        cuerpo.add(escarcela);
      });

      // 4. Torso Monumental: Peto de Diamante Negro + Singularidad Pectoral
      const abdomen = new THREE.Mesh(new THREE.CylinderGeometry(0.20, 0.165, 0.24, 6), mat.carbonoMate);
      abdomen.scale.set(1.08, 1.0, 0.82);
      abdomen.position.y = 1.22;
      abdomen.castShadow = true;
      cuerpo.add(abdomen);

      const pecho = new THREE.Mesh(new THREE.CylinderGeometry(0.30, 0.205, 0.39, 6), mat.grafenoArmadura);
      pecho.scale.set(1.14, 1.0, 0.82);
      pecho.position.y = 1.46;
      pecho.castShadow = true;
      cuerpo.add(pecho);

      // Placas pectorales facetadas en diamante negro enmarcando el núcleo
      [-1, 1].forEach((lado) => {
        const placaP = new THREE.Mesh(new THREE.OctahedronGeometry(0.155, 0), mat.diamanteNegro);
        placaP.scale.set(0.95, 1.25, 0.45);
        placaP.position.set(lado * 0.145, 1.48, 0.175);
        placaP.rotation.set(-0.10, lado * -0.30, lado * -0.14);
        placaP.castShadow = true;
        cuerpo.add(placaP);

        const ribeteP = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.012, 0.028), mat.oroChampan);
        ribeteP.position.set(lado * 0.145, 1.56, 0.205);
        ribeteP.rotation.set(-0.10, lado * -0.30, lado * -0.14);
        cuerpo.add(ribeteP);
      });

      // Singularidad Pectoral (agujero negro encerrado en un marco hexagonal de oro)
      const marcoCore = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.014, 6, 6), mat.oroChampan);
      marcoCore.position.set(0, 1.46, 0.215);
      cuerpo.add(marcoCore);

      const singPecho = crearSingularidad(0.056, mat);
      singPecho.position.set(0, 1.46, 0.228);
      cuerpo.add(singPecho);

      // Cuello soberano alto en forma de corona invertida de carbono
      const gorgueraGeo = new THREE.CylinderGeometry(0.29, 0.21, 0.26, 10, 1, true, Math.PI * 0.26, Math.PI * 1.48);
      const gorgueraMat = mat.diamanteNegro.clone();
      gorgueraMat.side = THREE.DoubleSide;
      const gorguera = new THREE.Mesh(gorgueraGeo, gorgueraMat);
      gorguera.position.set(0, 1.71, -0.02);
      gorguera.castShadow = true;
      cuerpo.add(gorguera);

      const filoGorguera = new THREE.Mesh(
        new THREE.TorusGeometry(0.29, 0.012, 8, 22, Math.PI * 1.48),
        mat.oroChampan
      );
      filoGorguera.rotation.x = Math.PI / 2;
      filoGorguera.rotation.z = -Math.PI * 0.24;
      filoGorguera.position.set(0, 1.84, -0.02);
      cuerpo.add(filoGorguera);

      // Hombreras colosales de triple prisma de diamante negro
      [-1, 1].forEach((lado) => {
        const homb = new THREE.Group();
        homb.position.set(lado * 0.36, 1.60, 0.0);

        const baseH = new THREE.Mesh(new THREE.OctahedronGeometry(0.18, 0), mat.diamanteNegro);
        baseH.scale.set(1.32, 0.56, 1.02);
        baseH.rotation.z = lado * -0.34;
        baseH.castShadow = true;
        homb.add(baseH);

        const crestaH = new THREE.Mesh(new THREE.OctahedronGeometry(0.14, 0), mat.carbonoMate);
        crestaH.scale.set(1.45, 0.30, 0.65);
        crestaH.position.set(lado * 0.06, 0.095, -0.02);
        crestaH.rotation.z = lado * -0.52;
        crestaH.castShadow = true;
        homb.add(crestaH);

        const ribeteH = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.014, 0.024), mat.oroChampan);
        ribeteH.position.set(lado * 0.03, 0.062, 0.085);
        ribeteH.rotation.z = lado * -0.34;
        homb.add(ribeteH);

        cuerpo.add(homb);
      });

      // 5. Cabeza: Yelmo Monolítico de Diamante Negro + Corona de Singularidad
      const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.086, 0.14, 8), mat.carbonoMate);
      cuello.position.y = 1.67;
      cuerpo.add(cuello);

      const cabeza = new THREE.Group();
      cabeza.position.set(0, 1.85, 0.01);
      cuerpo.add(cabeza);

      // Yelmo facetado pesado sin boca (aura silenciosa de emperador)
      const yelmoGeo = new THREE.IcosahedronGeometry(0.156, 1);
      yelmoGeo.scale(0.86, 1.14, 0.98);
      const yelmo = new THREE.Mesh(yelmoGeo, mat.diamanteNegro);
      yelmo.castShadow = true;
      cabeza.add(yelmo);

      // Placa facial de carbono mate oscuro absorbiendo la luz
      const mascaraGeo = new THREE.SphereGeometry(0.138, 16, 12, -Math.PI * 0.36, Math.PI * 0.72, Math.PI * 0.18, Math.PI * 0.66);
      mascaraGeo.scale(0.84, 1.08, 0.96);
      const mascara = new THREE.Mesh(mascaraGeo, mat.carbonoMate);
      mascara.rotation.y = Math.PI / 2;
      mascara.position.z = 0.024;
      cabeza.add(mascara);

      // Mirada fina y serena en blanco platino puro + diadema de 3 puntas imperiales
      [-1, 1].forEach((lado) => {
        const ojo = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.011, 0.015), mat.luzPlatino);
        ojo.position.set(lado * 0.044, 0.014, 0.140);
        ojo.rotation.set(0, lado * -0.28, lado * 0.12);
        cabeza.add(ojo);

        // Puntas laterales de la corona monolítica
        const puntaLat = new THREE.Mesh(new THREE.ConeGeometry(0.026, 0.19, 4), mat.diamanteNegro);
        puntaLat.position.set(lado * 0.105, 0.16, 0.01);
        puntaLat.rotation.z = lado * -0.24;
        cabeza.add(puntaLat);
      });

      const puntaCentral = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.24, 4), mat.oroChampan);
      puntaCentral.position.set(0, 0.19, 0.04);
      cabeza.add(puntaCentral);

      // Corona de Singularidad levitando encima del yelmo (pico a y = 2.32m)
      const coronaSing = new THREE.Group();
      coronaSing.position.set(0, 0.34, -0.02);
      cabeza.add(coronaSing);

      const estrellaOscura = new THREE.Mesh(crearEstrella4Geo(0.11, 0.022), mat.horizonteSucesos);
      coronaSing.add(estrellaOscura);

      const bordeEstrella = new THREE.Mesh(crearEstrella4Geo(0.125, 0.010), mat.luzPlatino);
      bordeEstrella.position.z = -0.008;
      coronaSing.add(bordeEstrella);

      const haloCrown = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.008, 8, 36), mat.oroChampan);
      haloCrown.rotation.x = Math.PI / 2.4;
      coronaSing.add(haloCrown);

      // 6. Brazos blindados
      // Brazo derecho (+X) sosteniendo el Mandoble Monolito de Diamante Negro
      const brazoDer = new THREE.Group();
      brazoDer.position.set(0.35, 1.54, 0.0);

      const bDerSup = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.054, 0.32, 6), mat.carbonoMate);
      bDerSup.position.set(0.05, -0.15, 0.02);
      bDerSup.rotation.z = 0.26;
      bDerSup.castShadow = true;
      brazoDer.add(bDerSup);

      const bDerInf = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.052, 0.30, 6), mat.diamanteNegro);
      bDerInf.position.set(0.11, -0.36, 0.10);
      bDerInf.rotation.x = -0.45;
      bDerInf.rotation.z = 0.14;
      bDerInf.castShadow = true;
      brazoDer.add(bDerInf);

      const aroDer = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.009, 6, 6), mat.oroChampan);
      aroDer.position.set(0.13, -0.44, 0.15);
      aroDer.rotation.x = Math.PI / 2 - 0.45;
      brazoDer.add(aroDer);

      const manoDer = new THREE.Mesh(new THREE.OctahedronGeometry(0.050, 0), mat.platinoImperial);
      manoDer.position.set(0.14, -0.48, 0.18);
      brazoDer.add(manoDer);
      cuerpo.add(brazoDer);

      // Brazo izquierdo (-X) alzando la Mini-Singularidad Gravitacional
      const brazoIzq = new THREE.Group();
      brazoIzq.position.set(-0.35, 1.54, 0.0);

      const bIzqSup = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.054, 0.32, 6), mat.carbonoMate);
      bIzqSup.position.set(-0.05, -0.15, 0.03);
      bIzqSup.rotation.z = -0.26;
      bIzqSup.castShadow = true;
      brazoIzq.add(bIzqSup);

      const bIzqInf = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.052, 0.30, 6), mat.diamanteNegro);
      bIzqInf.position.set(-0.11, -0.29, 0.18);
      bIzqInf.rotation.x = -1.08;
      bIzqInf.rotation.z = -0.14;
      bIzqInf.castShadow = true;
      brazoIzq.add(bIzqInf);

      const aroIzq = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.009, 6, 6), mat.oroChampan);
      aroIzq.position.set(-0.13, -0.33, 0.27);
      aroIzq.rotation.x = Math.PI / 2 - 1.08;
      brazoIzq.add(aroIzq);

      const manoIzq = new THREE.Mesh(new THREE.OctahedronGeometry(0.050, 0), mat.platinoImperial);
      manoIzq.position.set(-0.14, -0.34, 0.32);
      brazoIzq.add(manoIzq);
      cuerpo.add(brazoIzq);

      // 7. Mini-Singularidad Gravitacional flotando sobre la mano izquierda (-X)
      const singMano = crearSingularidad(0.062, mat);
      singMano.position.set(-0.49, 1.38, 0.36);
      cuerpo.add(singMano);

      // 4 micro-fragmentos de diamante orbitando la singularidad de la mano
      const orbitaMano = new THREE.Group();
      singMano.add(orbitaMano);
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2;
        const frag = new THREE.Mesh(new THREE.OctahedronGeometry(0.018, 0), mat.diamanteNegro);
        frag.position.set(Math.cos(a) * 0.16, Math.sin(a * 2) * 0.04, Math.sin(a) * 0.16);
        orbitaMano.add(frag);
      }

      // 8. Mandoble Monolito de Diamante Negro (mano derecha, flotando en postura de Rey)
      const mandoble = new THREE.Group();
      mandoble.position.set(0.50, 1.08, 0.20);
      mandoble.rotation.set(-0.12, -0.18, 0.08);
      cuerpo.add(mandoble);

      // Empuñadura + pomo de diamante flotante
      const mango = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.020, 0.32, 6), mat.carbonoMate);
      mango.position.y = 0.08;
      mandoble.add(mango);

      const pomo = new THREE.Mesh(new THREE.OctahedronGeometry(0.044, 0), mat.diamanteNegro);
      pomo.scale.set(0.9, 1.35, 0.9);
      pomo.position.y = 0.28;
      mandoble.add(pomo);

      const aroPomo = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.007, 6, 6), mat.oroChampan);
      aroPomo.rotation.x = Math.PI / 2;
      aroPomo.position.y = 0.28;
      mandoble.add(aroPomo);

      // Guarda pesada hexagonal con núcleo platino
      const guardaBase = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.048, 0.072), mat.diamanteNegro);
      guardaBase.position.y = -0.09;
      guardaBase.castShadow = true;
      mandoble.add(guardaBase);

      const guardaFilo = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.014, 0.078), mat.oroChampan);
      guardaFilo.position.y = -0.09;
      mandoble.add(guardaFilo);

      const gemaGuarda = new THREE.Mesh(new THREE.OctahedronGeometry(0.032, 0), mat.luzPlatino);
      gemaGuarda.position.set(0, -0.09, 0.042);
      mandoble.add(gemaGuarda);

      // Hoja partida en dos filos paralelos de diamante negro con fisura de luz interior
      [-1, 1].forEach((lado) => {
        const filoHoja = new THREE.Mesh(new THREE.BoxGeometry(0.048, 0.78, 0.034), mat.diamanteNegro);
        filoHoja.position.set(lado * 0.042, -0.50, 0);
        filoHoja.castShadow = true;
        mandoble.add(filoHoja);
      });

      const fisuraHoja = new THREE.Mesh(new THREE.BoxGeometry(0.016, 0.76, 0.020), mat.luzOroCalido);
      fisuraHoja.position.set(0, -0.50, 0);
      mandoble.add(fisuraHoja);

      // Punta biselada (queda a ~0.07m del piso, suspendida por gravedad)
      const puntaEspada = new THREE.Mesh(new THREE.ConeGeometry(0.088, 0.22, 4), mat.diamanteNegro);
      puntaEspada.rotation.x = Math.PI;
      puntaEspada.rotation.y = Math.PI / 4;
      puntaEspada.scale.set(1.0, 1.0, 0.42);
      puntaEspada.position.y = -0.99;
      puntaEspada.castShadow = true;
      mandoble.add(puntaEspada);

      // Onda gravitacional bajo la punta del mandoble
      const ondaPunta = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.006, 8, 28), mat.luzOroCalido);
      ondaPunta.rotation.x = Math.PI / 2;
      ondaPunta.position.set(0.56, 0.04, 0.30);
      root.add(ondaPunta);

      // 9. Espalda: Trono de 6 Pilares Hexagonales de Grafeno + Halo Gravitacional Doble
      const espalda = new THREE.Group();
      espalda.position.set(0, 1.48, -0.22);
      cuerpo.add(espalda);

      // Gran anillo gravitacional trasero (sobrio, oro champán + núcleo negro)
      const haloEspalda1 = new THREE.Mesh(new THREE.TorusGeometry(0.64, 0.014, 8, 54), mat.oroChampan);
      haloEspalda1.position.z = -0.10;
      haloEspalda1.rotation.set(0.12, 0.05, 0);
      espalda.add(haloEspalda1);

      const haloEspalda2 = new THREE.Mesh(new THREE.TorusGeometry(0.50, 0.009, 6, 6), mat.platinoImperial);
      haloEspalda2.position.z = -0.07;
      haloEspalda2.rotation.set(-0.14, -0.10, Math.PI / 6);
      espalda.add(haloEspalda2);

      // 6 Pilares Monolíticos Hexagonales de Carbono formando una corona/capa real flotante
      const pilares = [];
      const pillarSpecs = [
        { ox: 0.36, oy:  0.42, oz: -0.18, h: 0.72, r: 0.048, rz: -0.26 },
        { ox: 0.56, oy:  0.14, oz: -0.22, h: 0.86, r: 0.054, rz: -0.44 },
        { ox: 0.44, oy: -0.26, oz: -0.20, h: 0.62, r: 0.044, rz: -0.18 }
      ];

      [-1, 1].forEach((lado) => {
        pillarSpecs.forEach((ps, idx) => {
          const pGroup = new THREE.Group();
          pGroup.position.set(lado * ps.ox, ps.oy, ps.oz);
          pGroup.rotation.set(0.08, lado * -0.20, lado * ps.rz);

          const monolito = new THREE.Mesh(new THREE.CylinderGeometry(ps.r, ps.r * 0.82, ps.h, 6), mat.diamanteNegro);
          monolito.castShadow = true;
          pGroup.add(monolito);

          const tapaTop = new THREE.Mesh(new THREE.ConeGeometry(ps.r, 0.11, 6), mat.carbonoMate);
          tapaTop.position.y = ps.h * 0.5 + 0.055;
          pGroup.add(tapaTop);

          const tapaBot = new THREE.Mesh(new THREE.ConeGeometry(ps.r * 0.82, 0.11, 6), mat.carbonoMate);
          tapaBot.rotation.x = Math.PI;
          tapaBot.position.y = -ps.h * 0.5 - 0.055;
          pGroup.add(tapaBot);

          // Cinturón de energía oro champán rodeando cada pilar
          const anilloP = new THREE.Mesh(new THREE.TorusGeometry(ps.r * 1.15, 0.007, 6, 6), idx === 1 ? mat.luzPlatino : mat.oroChampan);
          anilloP.rotation.x = Math.PI / 2;
          pGroup.add(anilloP);

          pGroup.userData.baseY = ps.oy;
          pGroup.userData.phase = (lado > 0 ? 0 : Math.PI) + idx * 1.1;
          pilares.push(pGroup);
          espalda.add(pGroup);
        });
      });

      // 10. 18 prismas hexagonales de carbono orbitando en campo gravitacional (1 Draw Call)
      const hexGeo = new THREE.CylinderGeometry(0.022, 0.022, 0.14, 6);
      const hexCount = 18;
      const hexShards = new THREE.InstancedMesh(hexGeo, mat.diamanteNegro, hexCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < hexCount; i++) {
        const ang = (i / hexCount) * Math.PI * 2;
        const rad = 0.56 + (i % 3) * 0.16;
        const py = 0.24 + (i / hexCount) * 1.88;
        dummy.position.set(Math.cos(ang) * rad, py, Math.sin(ang) * rad);
        dummy.rotation.set(0.35 * (i % 3), ang, (i % 2 === 0 ? 1 : -1) * 0.28);
        const sc = 0.65 + (i % 4) * 0.20;
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        hexShards.setMatrixAt(i, dummy.matrix);
      }
      hexShards.instanceMatrix.needsUpdate = true;
      cuerpo.add(hexShards);

      // 11. 68 motas de luz platino y oro atraídas hacia la singularidad (1 Draw Call)
      const pCount = 68;
      const pPos = new Float32Array(pCount * 3);
      const pCol = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        const ang = i * 2.39996;
        const rad = 0.28 + ((i * 59) % 100) / 100 * 0.68;
        pPos[i * 3] = Math.cos(ang) * rad;
        pPos[i * 3 + 1] = 0.12 + (i / pCount) * 2.12;
        pPos[i * 3 + 2] = Math.sin(ang) * rad;

        const mod = i % 3;
        if (mod === 0) {
          // Blanco platino puro
          pCol[i * 3] = 0.96; pCol[i * 3 + 1] = 0.98; pCol[i * 3 + 2] = 1.0;
        } else if (mod === 1) {
          // Oro champán
          pCol[i * 3] = 0.96; pCol[i * 3 + 1] = 0.80; pCol[i * 3 + 2] = 0.50;
        } else {
          // Ámbar suave de disco de acreción
          pCol[i * 3] = 0.88; pCol[i * 3 + 1] = 0.60; pCol[i * 3 + 2] = 0.28;
        }
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
      const particulas = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({
          map: crearTexChispaCarbon(),
          size: 0.088,
          vertexColors: true,
          transparent: true,
          opacity: 0.86,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      root.add(particulas);

      // Hook de animación lenta, pesada e imponente para tu juego
      root.userData.update = function (tiempo) {
        cuerpo.position.y = Math.sin(tiempo * 1.15) * 0.025;
        coronaSing.rotation.y = tiempo * 0.55;
        haloCrown.rotation.z = -tiempo * 0.7;
        singPecho.userData.disco.rotation.z = tiempo * 1.25;
        singMano.userData.disco.rotation.z = -tiempo * 1.65;
        orbitaMano.rotation.y = tiempo * 1.9;
        haloEspalda1.rotation.z = tiempo * 0.24;
        haloEspalda2.rotation.z = -tiempo * 0.34;
        for (let i = 0; i < pilares.length; i++) {
          const p = pilares[i];
          p.position.y = p.userData.baseY + Math.sin(tiempo * 1.4 + p.userData.phase) * 0.035;
        }
        hexShards.rotation.y = -tiempo * 0.20;
        particulas.rotation.y = tiempo * 0.16;
      };

      return root;
    }
  });
})();
