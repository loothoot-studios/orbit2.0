/* ============================================================================
 * PERSONAJE: Argon · El Octeto Silencioso (Gas Noble #18 — Escala Humana 2.20m)
 * Archivo:   personajes/personaje4.js
 * Motor:     Three.js r128 + window.PERSONAJE_CORE
 * ============================================================================ */
(function () {
  if (!window.PERSONAJE_CORE || !window.THREE) return;

  const cache = {};

  // --- Textura procedural: Pizarra noble + ribetes de plata + canales de argón ---
  function crearTexArgonPlate() {
    if (cache.baseTex && cache.emTex) {
      return { base: cache.baseTex, emissive: cache.emTex };
    }

    // 1. Albedo pizarra-índigo cepillado
    const cB = document.createElement('canvas');
    cB.width = 256;
    cB.height = 256;
    const ctxB = cB.getContext('2d');

    const gB = ctxB.createLinearGradient(0, 0, 0, 256);
    gB.addColorStop(0.0, '#1c2030');
    gB.addColorStop(0.5, '#252a3f');
    gB.addColorStop(1.0, '#141724');
    ctxB.fillStyle = gB;
    ctxB.fillRect(0, 0, 256, 256);

    // Panelado geométrico fino en plata apagada
    ctxB.strokeStyle = 'rgba(205, 214, 238, 0.22)';
    ctxB.lineWidth = 2;
    for (let x = 32; x < 256; x += 64) {
      ctxB.beginPath();
      ctxB.moveTo(x, 0);
      ctxB.lineTo(x, 256);
      ctxB.stroke();
    }
    ctxB.strokeStyle = 'rgba(218, 224, 244, 0.35)';
    ctxB.lineWidth = 3;
    ctxB.strokeRect(0, 214, 256, 18);

    // 2. Mapa emisivo: canales finos de gas argón (violeta eléctrico y lavanda)
    const cE = document.createElement('canvas');
    cE.width = 256;
    cE.height = 256;
    const ctxE = cE.getContext('2d');
    ctxE.fillStyle = '#000000';
    ctxE.fillRect(0, 0, 256, 256);

    // Líneas verticales de descarga violeta
    ctxE.strokeStyle = '#9d5cff';
    ctxE.lineWidth = 2.6;
    for (let x = 32; x < 256; x += 64) {
      ctxE.beginPath();
      ctxE.moveTo(x, 0);
      ctxE.lineTo(x, 256);
      ctxE.stroke();
    }

    // Rombos de resonancia en lavanda brillante
    ctxE.fillStyle = '#e2c6ff';
    for (let x = 32; x < 256; x += 64) {
      for (let y = 48; y < 240; y += 84) {
        ctxE.beginPath();
        ctxE.moveTo(x, y - 9);
        ctxE.lineTo(x + 6, y);
        ctxE.lineTo(x, y + 9);
        ctxE.lineTo(x - 6, y);
        ctxE.closePath();
        ctxE.fill();
      }
    }

    // Banda inferior de energía contenida
    ctxE.strokeStyle = '#c490ff';
    ctxE.lineWidth = 2.2;
    ctxE.beginPath();
    ctxE.moveTo(0, 223);
    ctxE.lineTo(256, 223);
    ctxE.stroke();

    const baseTex = new THREE.CanvasTexture(cB);
    baseTex.encoding = THREE.sRGBEncoding;
    baseTex.wrapS = THREE.RepeatWrapping;
    baseTex.wrapT = THREE.RepeatWrapping;

    const emTex = new THREE.CanvasTexture(cE);
    emTex.encoding = THREE.sRGBEncoding;
    emTex.wrapS = THREE.RepeatWrapping;
    emTex.wrapT = THREE.RepeatWrapping;

    cache.baseTex = baseTex;
    cache.emTex = emTex;
    return { base: baseTex, emissive: emTex };
  }

  // --- Textura procedural: Sello del Octeto en el suelo (8 nodos de valencia) ---
  function crearTexSelloArgon() {
    if (cache.selloTex) return cache.selloTex;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);

    const g = ctx.createRadialGradient(128, 128, 6, 128, 128, 122);
    g.addColorStop(0.0, 'rgba(182, 132, 255, 0.42)');
    g.addColorStop(0.45, 'rgba(124, 58, 237, 0.22)');
    g.addColorStop(0.80, 'rgba(88, 60, 190, 0.08)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    // Doble octógono concéntrico
    [108, 78].forEach((rad, idx) => {
      ctx.strokeStyle = idx === 0 ? 'rgba(196, 148, 255, 0.88)' : 'rgba(148, 178, 255, 0.72)';
      ctx.lineWidth = idx === 0 ? 2.4 : 1.8;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const x = 128 + Math.cos(a) * rad;
        const y = 128 + Math.sin(a) * rad;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.stroke();
    });

    // 8 nodos luminosos en los vértices exteriores (capa completa de gas noble)
    ctx.fillStyle = 'rgba(244, 232, 255, 0.95)';
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const x = 128 + Math.cos(a) * 108;
      const y = 128 + Math.sin(a) * 108;
      ctx.beginPath();
      ctx.arc(x, y, 4.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Círculo interno de contención
    ctx.strokeStyle = 'rgba(220, 200, 255, 0.65)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(128, 128, 42, 0, Math.PI * 2);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    cache.selloTex = tex;
    return tex;
  }

  // --- Textura procedural: Escudo Inerte Octogonal (atmósfera protectora) ---
  function crearTexEscudoArgon() {
    if (cache.escudoTex) return cache.escudoTex;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);

    const g = ctx.createRadialGradient(128, 128, 12, 128, 128, 120);
    g.addColorStop(0.0, 'rgba(232, 210, 255, 0.55)');
    g.addColorStop(0.55, 'rgba(147, 84, 255, 0.34)');
    g.addColorStop(0.92, 'rgba(186, 134, 255, 0.72)');
    g.addColorStop(1.0, 'rgba(130, 80, 255, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    // Retícula geométrica interna
    ctx.strokeStyle = 'rgba(240, 224, 255, 0.82)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    for (let i = 0; i < 8; i++) {
      const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
      const x = 128 + Math.cos(a) * 112;
      const y = 128 + Math.sin(a) * 112;
      if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.stroke();

    ctx.strokeStyle = 'rgba(180, 148, 255, 0.65)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI + Math.PI / 8;
      ctx.beginPath();
      ctx.moveTo(128 + Math.cos(a) * 110, 128 + Math.sin(a) * 110);
      ctx.lineTo(128 - Math.cos(a) * 110, 128 - Math.sin(a) * 110);
      ctx.stroke();
    }

    // Núcleo central
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.arc(128, 128, 34, 0, Math.PI * 2);
    ctx.stroke();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    cache.escudoTex = tex;
    return tex;
  }

  // --- Textura procedural: Partícula de gas argón ionizado ---
  function crearTexGasArgon() {
    if (cache.gasTex) return cache.gasTex;
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
    g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    g.addColorStop(0.32, 'rgba(208, 168, 255, 0.90)');
    g.addColorStop(0.68, 'rgba(122, 68, 245, 0.35)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    cache.gasTex = tex;
    return tex;
  }

  // --- Helper para crear arcos suaves (tubos de descarga) ---
  function crearTubo(puntos, radio, segs, mat) {
    const curva = new THREE.CatmullRomCurve3(puntos);
    const geo = new THREE.TubeGeometry(curva, segs || 16, radio, 8, false);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    return mesh;
  }

  // --- Paleta PBR de Argon (Plata Mercurio + Pizarra + Descarga Ultravioleta) ---
  function obtenerMateriales() {
    if (cache.mats) return cache.mats;
    const tex = crearTexArgonPlate();
    cache.mats = {
      armaduraArgon: new THREE.MeshPhysicalMaterial({
        map: tex.base,
        emissive: 0xffffff,
        emissiveMap: tex.emissive,
        emissiveIntensity: 1.35,
        metalness: 0.55,
        roughness: 0.24,
        clearcoat: 0.85,
        clearcoatRoughness: 0.10,
        envMapIntensity: 1.65
      }),
      pizarraOscura: new THREE.MeshStandardMaterial({
        color: 0x1a1e2e,
        metalness: 0.62,
        roughness: 0.30,
        envMapIntensity: 1.45
      }),
      plataMercurio: new THREE.MeshPhysicalMaterial({
        color: 0xe6ecfa,
        metalness: 0.96,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 2.15
      }),
      plataCepillada: new THREE.MeshStandardMaterial({
        color: 0xbac4de,
        metalness: 0.88,
        roughness: 0.22,
        envMapIntensity: 1.65
      }),
      vidrioContencion: new THREE.MeshPhysicalMaterial({
        color: 0xcbb4ff,
        metalness: 0.12,
        roughness: 0.06,
        clearcoat: 1.0,
        clearcoatRoughness: 0.03,
        transparent: true,
        opacity: 0.36,
        envMapIntensity: 2.0,
        depthWrite: false
      }),
      plasmaVioleta: new THREE.MeshStandardMaterial({
        color: 0xdcc4ff,
        emissive: 0x9b4dff,
        emissiveIntensity: 2.0,
        roughness: 0.08,
        metalness: 0.1
      }),
      plasmaLavanda: new THREE.MeshStandardMaterial({
        color: 0xf4e8ff,
        emissive: 0xc084fc,
        emissiveIntensity: 2.25,
        roughness: 0.06,
        metalness: 0.08
      }),
      plasmaIndigo: new THREE.MeshStandardMaterial({
        color: 0xaab8ff,
        emissive: 0x6366f1,
        emissiveIntensity: 1.65,
        roughness: 0.12,
        metalness: 0.15,
        flatShading: true
      }),
      escudoMat: new THREE.MeshBasicMaterial({
        map: crearTexEscudoArgon(),
        transparent: true,
        opacity: 0.84,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        side: THREE.DoubleSide
      }),
      hazLaserMat: new THREE.MeshBasicMaterial({
        color: 0xd8a8ff,
        transparent: true,
        opacity: 0.65,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    };
    return cache.mats;
  }

  window.PERSONAJE_CORE.registrar({
    codigo: 'P4',
    categoria: 'autos',
    archivo: 'personajes/personaje4.js',
    nombre: 'Argon · El Octeto Silencioso',
    subtitulo: 'Gas Noble #18 · Plata mercurio, tubos ultravioleta y escudo inerte (2.20m)',
    largo: 1.55,
    ancho: 1.65,
    alto: 2.20,
    crear: function () {
      const root = new THREE.Group();
      const mat = obtenerMateriales();

      // 1. Sombra de contacto + Sello octogonal del Octeto en el suelo (y = 0)
      window.PERSONAJE_CORE.agregarSombraContacto(root, 1.52, 1.52);
      const sello = new THREE.Mesh(
        new THREE.PlaneGeometry(1.72, 1.72),
        new THREE.MeshBasicMaterial({
          map: crearTexSelloArgon(),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      sello.rotation.x = -Math.PI / 2;
      sello.position.y = 0.022;
      root.add(sello);

      // Grupo principal con leve suspensión serena (animable vía userData.update)
      const cuerpo = new THREE.Group();
      root.add(cuerpo);

      // 2. Piernas sobrias y estilizadas con grebas de plata y anillos de descarga
      [-1, 1].forEach((lado) => {
        const pierna = new THREE.Group();
        pierna.position.set(lado * 0.125, 0, 0);

        const muslo = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.058, 0.38, 10), mat.pizarraOscura);
        muslo.position.set(0, 0.76, 0.0);
        muslo.castShadow = true;
        pierna.add(muslo);

        // Rodillera octogonal en plata cepillada
        const rodillera = new THREE.Mesh(new THREE.CylinderGeometry(0.056, 0.048, 0.09, 8), mat.plataCepillada);
        rodillera.position.set(0, 0.56, 0.028);
        rodillera.castShadow = true;
        pierna.add(rodillera);

        const nodoRod = new THREE.Mesh(new THREE.OctahedronGeometry(0.022, 0), mat.plasmaLavanda);
        nodoRod.position.set(0, 0.56, 0.075);
        pierna.add(nodoRod);

        // Greba aristocrática con ribete de plata
        const greba = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.042, 0.40, 10), mat.armaduraArgon);
        greba.position.set(lado * 0.01, 0.34, -0.005);
        greba.castShadow = true;
        pierna.add(greba);

        const aroGreba = new THREE.Mesh(new THREE.TorusGeometry(0.056, 0.007, 8, 20), mat.plataMercurio);
        aroGreba.rotation.x = Math.PI / 2;
        aroGreba.position.set(lado * 0.01, 0.22, 0);
        pierna.add(aroGreba);

        // Bota fina pulida (base a y = 0.055 para postura elevada serena)
        const bota = new THREE.Mesh(new THREE.BoxGeometry(0.088, 0.085, 0.21), mat.pizarraOscura);
        bota.position.set(lado * 0.01, 0.098, 0.032);
        bota.castShadow = true;
        pierna.add(bota);

        const puntera = new THREE.Mesh(new THREE.BoxGeometry(0.092, 0.024, 0.08), mat.plataCepillada);
        puntera.position.set(lado * 0.01, 0.082, 0.11);
        pierna.add(puntera);

        const suelaArgon = new THREE.Mesh(new THREE.BoxGeometry(0.090, 0.012, 0.212), mat.plasmaVioleta);
        suelaArgon.position.set(lado * 0.01, 0.054, 0.032);
        pierna.add(suelaArgon);

        cuerpo.add(pierna);
      });

      // 3. Cintura + Sobretodo noble partido al frente (silueta arquitectónica)
      const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.120, 0.17, 10), mat.pizarraOscura);
      pelvis.scale.set(1.10, 1.0, 0.78);
      pelvis.position.y = 0.99;
      pelvis.castShadow = true;
      cuerpo.add(pelvis);

      const cinto = new THREE.Mesh(new THREE.TorusGeometry(0.160, 0.018, 8, 28), mat.plataCepillada);
      cinto.rotation.x = Math.PI / 2;
      cinto.position.y = 1.045;
      cuerpo.add(cinto);

      // Hebilla octogonal con núcleo violeta
      const hebillaMarco = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.009, 8, 8), mat.plataMercurio);
      hebillaMarco.rotation.z = Math.PI / 8;
      hebillaMarco.position.set(0, 1.045, 0.168);
      cuerpo.add(hebillaMarco);

      const hebillaCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.026, 0), mat.plasmaLavanda);
      hebillaCore.position.set(0, 1.045, 0.172);
      cuerpo.add(hebillaCore);

      // Faldón de levita noble abierto al frente (Lathe abierto en el sector delantero)
      const ptsLevita = [
        new THREE.Vector2(0.34, 0.18),
        new THREE.Vector2(0.28, 0.48),
        new THREE.Vector2(0.22, 0.78),
        new THREE.Vector2(0.165, 1.04)
      ];
      const levitaGeo = new THREE.LatheGeometry(ptsLevita, 18, Math.PI * 0.24, Math.PI * 1.52);
      const levitaMat = mat.armaduraArgon.clone();
      levitaMat.side = THREE.DoubleSide;
      const levita = new THREE.Mesh(levitaGeo, levitaMat);
      levita.castShadow = true;
      levita.receiveShadow = true;
      cuerpo.add(levita);

      // Ribete inferior plateado siguiendo el borde de la levita
      const ribeteLevita = new THREE.Mesh(
        new THREE.TorusGeometry(0.34, 0.011, 8, 26, Math.PI * 1.52),
        mat.plataCepillada
      );
      ribeteLevita.rotation.x = Math.PI / 2;
      ribeteLevita.rotation.z = -Math.PI * 0.26;
      ribeteLevita.position.y = 0.18;
      cuerpo.add(ribeteLevita);

      // 4. Torso: Coraza de laboratorio + Cámara Cilíndrica de Descarga de Argón
      const abdomen = new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.138, 0.22, 10), mat.pizarraOscura);
      abdomen.scale.set(1.06, 1.0, 0.78);
      abdomen.position.y = 1.15;
      abdomen.castShadow = true;
      cuerpo.add(abdomen);

      const pecho = new THREE.Mesh(new THREE.CylinderGeometry(0.245, 0.17, 0.35, 10), mat.armaduraArgon);
      pecho.scale.set(1.12, 1.0, 0.80);
      pecho.position.y = 1.37;
      pecho.castShadow = true;
      cuerpo.add(pecho);

      // Solapas / placas pectorales simétricas de plata cepillada
      [-1, 1].forEach((lado) => {
        const solapa = new THREE.Mesh(new THREE.BoxGeometry(0.115, 0.26, 0.036), mat.plataCepillada);
        solapa.position.set(lado * 0.125, 1.37, 0.155);
        solapa.rotation.set(-0.08, lado * -0.34, lado * -0.14);
        solapa.castShadow = true;
        cuerpo.add(solapa);
      });

      // Cámara pectoral de descarga de gas argón (vidrio + filamento violeta + aros)
      const camaraPecho = new THREE.Group();
      camaraPecho.position.set(0, 1.36, 0.185);
      cuerpo.add(camaraPecho);

      const filamentoPecho = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.20, 12), mat.plasmaLavanda);
      camaraPecho.add(filamentoPecho);

      const tuboVidrioPecho = new THREE.Mesh(new THREE.CylinderGeometry(0.044, 0.044, 0.22, 14), mat.vidrioContencion);
      camaraPecho.add(tuboVidrioPecho);

      [-0.095, 0.0, 0.095].forEach((yRing) => {
        const aro = new THREE.Mesh(new THREE.TorusGeometry(0.048, 0.008, 8, 20), mat.plataMercurio);
        aro.rotation.x = Math.PI / 2;
        aro.position.y = yRing;
        camaraPecho.add(aro);
      });

      // Cuello alto soberano abierto al frente + ribete de plata
      const cuelloAltoGeo = new THREE.CylinderGeometry(0.24, 0.175, 0.24, 14, 1, true, Math.PI * 0.26, Math.PI * 1.48);
      const cuelloAltoMat = mat.pizarraOscura.clone();
      cuelloAltoMat.side = THREE.DoubleSide;
      const cuelloAlto = new THREE.Mesh(cuelloAltoGeo, cuelloAltoMat);
      cuelloAlto.position.set(0, 1.60, -0.02);
      cuelloAlto.castShadow = true;
      cuerpo.add(cuelloAlto);

      const filoCuello = new THREE.Mesh(
        new THREE.TorusGeometry(0.24, 0.011, 8, 24, Math.PI * 1.48),
        mat.plataMercurio
      );
      filoCuello.rotation.x = Math.PI / 2;
      filoCuello.rotation.z = -Math.PI * 0.24;
      filoCuello.position.set(0, 1.72, -0.02);
      cuerpo.add(filoCuello);

      // Hombreras escalonadas con tubos arqueados de descarga de argón
      [-1, 1].forEach((lado) => {
        const homb = new THREE.Group();
        homb.position.set(lado * 0.30, 1.49, 0.0);

        const placa = new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.135, 0.11, 8), mat.pizarraOscura);
        placa.scale.set(1.25, 0.72, 1.0);
        placa.rotation.z = lado * -0.42;
        placa.castShadow = true;
        homb.add(placa);

        const coronaHomb = new THREE.Mesh(new THREE.TorusGeometry(0.115, 0.010, 8, 8), mat.plataCepillada);
        coronaHomb.rotation.x = Math.PI / 2;
        coronaHomb.rotation.y = lado * -0.42;
        coronaHomb.position.y = 0.02;
        homb.add(coronaHomb);

        // Tubo arqueado de plasma ultravioleta sobre cada hombro
        const ptsArco = [
          new THREE.Vector3(lado * -0.04, 0.06, -0.06),
          new THREE.Vector3(lado * 0.05, 0.13, 0.0),
          new THREE.Vector3(lado * 0.09, 0.04, 0.06)
        ];
        homb.add(crearTubo(ptsArco, 0.011, 12, mat.plasmaVioleta));

        cuerpo.add(homb);
      });

      // 5. Cabeza: Capucha facetada + Máscara de Mercurio Lisa + Halo del Octeto (8 electrones)
      const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.060, 0.074, 0.14, 10), mat.pizarraOscura);
      cuello.position.y = 1.56;
      cuerpo.add(cuello);

      const cabeza = new THREE.Group();
      cabeza.position.set(0, 1.74, 0.01);
      cuerpo.add(cabeza);

      // Casco/capucha geométrica de pizarra oscura
      const yelmoGeo = new THREE.IcosahedronGeometry(0.146, 1);
      yelmoGeo.scale(0.86, 1.12, 0.98);
      const yelmo = new THREE.Mesh(yelmoGeo, mat.pizarraOscura);
      yelmo.castShadow = true;
      cabeza.add(yelmo);

      // Máscara serena de plata mercurio espejada (sin boca ni gestos: "el inmutable")
      const mascaraGeo = new THREE.SphereGeometry(0.130, 18, 14, -Math.PI * 0.36, Math.PI * 0.72, Math.PI * 0.16, Math.PI * 0.68);
      mascaraGeo.scale(0.83, 1.09, 0.95);
      const mascara = new THREE.Mesh(mascaraGeo, mat.plataMercurio);
      mascara.rotation.y = Math.PI / 2;
      mascara.position.z = 0.024;
      cabeza.add(mascara);

      // Sutil hendidura vertical ultravioleta en el centro de la máscara (enfoque de laboratorio)
      const lineaOptica = new THREE.Mesh(new THREE.BoxGeometry(0.014, 0.105, 0.016), mat.plasmaLavanda);
      lineaOptica.position.set(0, 0.018, 0.136);
      cabeza.add(lineaOptica);

      // Diadema octogonal flotando sobre la frente
      const diadema = new THREE.Mesh(new THREE.TorusGeometry(0.138, 0.009, 8, 8), mat.plataCepillada);
      diadema.rotation.x = Math.PI / 2 - 0.14;
      diadema.rotation.z = Math.PI / 8;
      diadema.position.set(0, 0.088, 0.0);
      cabeza.add(diadema);

      // Halo del Octeto flotando detrás de la cabeza: anillo octogonal + 8 electrones de valencia
      const octetoCabeza = new THREE.Group();
      octetoCabeza.position.set(0, 0.12, -0.15);
      cabeza.add(octetoCabeza);

      const rOct = 0.25;
      const aroOctCabeza = new THREE.Mesh(new THREE.TorusGeometry(rOct, 0.008, 8, 8), mat.plataMercurio);
      aroOctCabeza.rotation.z = Math.PI / 8;
      octetoCabeza.add(aroOctCabeza);

      const aroOctGlow = new THREE.Mesh(new THREE.TorusGeometry(rOct * 0.88, 0.005, 8, 8), mat.plasmaVioleta);
      aroOctGlow.rotation.z = Math.PI / 8;
      octetoCabeza.add(aroOctGlow);

      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const elec = new THREE.Mesh(new THREE.OctahedronGeometry(0.022, 0), mat.plasmaLavanda);
        elec.position.set(Math.cos(a) * rOct, Math.sin(a) * rOct, 0);
        octetoCabeza.add(elec);
      }

      // 6. Brazos con brazaletes de descarga
      // Brazo derecho (+X) sosteniendo el Cetro-Láser de Iones de Argón
      const brazoDer = new THREE.Group();
      brazoDer.position.set(0.29, 1.44, 0.0);

      const bDerSup = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.28, 8), mat.pizarraOscura);
      bDerSup.position.set(0.04, -0.13, 0.02);
      bDerSup.rotation.z = 0.26;
      bDerSup.castShadow = true;
      brazoDer.add(bDerSup);

      const bDerInf = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.042, 0.26, 8), mat.armaduraArgon);
      bDerInf.position.set(0.11, -0.27, 0.13);
      bDerInf.rotation.x = -0.80;
      bDerInf.rotation.z = 0.16;
      bDerInf.castShadow = true;
      brazoDer.add(bDerInf);

      const aroMunDer = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.008, 8, 8), mat.plataMercurio);
      aroMunDer.position.set(0.13, -0.32, 0.20);
      aroMunDer.rotation.x = Math.PI / 2 - 0.80;
      brazoDer.add(aroMunDer);

      const manoDer = new THREE.Mesh(new THREE.OctahedronGeometry(0.040, 0), mat.plataCepillada);
      manoDer.position.set(0.14, -0.34, 0.24);
      brazoDer.add(manoDer);
      cuerpo.add(brazoDer);

      // Brazo izquierdo (-X) proyectando el Escudo Inerte Octogonal
      const brazoIzq = new THREE.Group();
      brazoIzq.position.set(-0.29, 1.44, 0.0);

      const bIzqSup = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.28, 8), mat.pizarraOscura);
      bIzqSup.position.set(-0.04, -0.13, 0.03);
      bIzqSup.rotation.z = -0.26;
      bIzqSup.castShadow = true;
      brazoIzq.add(bIzqSup);

      const bIzqInf = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.042, 0.26, 8), mat.armaduraArgon);
      bIzqInf.position.set(-0.11, -0.25, 0.17);
      bIzqInf.rotation.x = -1.04;
      bIzqInf.rotation.z = -0.16;
      bIzqInf.castShadow = true;
      brazoIzq.add(bIzqInf);

      const aroMunIzq = new THREE.Mesh(new THREE.TorusGeometry(0.054, 0.008, 8, 8), mat.plasmaVioleta);
      aroMunIzq.position.set(-0.13, -0.28, 0.25);
      aroMunIzq.rotation.x = Math.PI / 2 - 1.04;
      brazoIzq.add(aroMunIzq);

      const manoIzq = new THREE.Mesh(new THREE.OctahedronGeometry(0.040, 0), mat.plataCepillada);
      manoIzq.position.set(-0.14, -0.29, 0.30);
      brazoIzq.add(manoIzq);
      cuerpo.add(brazoIzq);

      // 7. Cetro-Láser de Iones de Argón en mano derecha (+X, base clara sobre el suelo)
      const cetro = new THREE.Group();
      cetro.position.set(0.44, 1.10, 0.24);
      cetro.rotation.set(0.12, 0.0, -0.11);
      cuerpo.add(cetro);

      // Asta metálica cepillada
      const asta = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.015, 1.56, 10), mat.plataCepillada);
      asta.position.y = -0.08;
      asta.castShadow = true;
      cetro.add(asta);

      const grip = new THREE.Mesh(new THREE.CylinderGeometry(0.023, 0.023, 0.28, 8), mat.pizarraOscura);
      grip.position.y = 0.0;
      cetro.add(grip);

      // Regatón inferior (y local = -0.92 -> ~0.16m sobre el piso)
      const regaton = new THREE.Mesh(new THREE.ConeGeometry(0.030, 0.14, 8), mat.plataMercurio);
      regaton.rotation.x = Math.PI;
      regaton.position.y = -0.92;
      cetro.add(regaton);

      // Cámara de descarga superior del cetro (vidrio + cristal + 2 lentes de enfoque)
      const camaraCetro = new THREE.Group();
      camaraCetro.position.y = 0.86;
      cetro.add(camaraCetro);

      const cristalCetro = new THREE.Mesh(new THREE.OctahedronGeometry(0.056, 0), mat.plasmaLavanda);
      cristalCetro.scale.set(0.75, 2.25, 0.75);
      camaraCetro.add(cristalCetro);

      const tuboCetro = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.072, 0.28, 12), mat.vidrioContencion);
      camaraCetro.add(tuboCetro);

      // 3 barras exteriores de contención de plata
      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        const barra = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.34, 6), mat.plataMercurio);
        barra.position.set(Math.cos(a) * 0.082, 0, Math.sin(a) * 0.082);
        camaraCetro.add(barra);
      }

      const lente1 = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.009, 8, 8), mat.plataMercurio);
      lente1.rotation.x = Math.PI / 2;
      lente1.position.y = -0.15;
      camaraCetro.add(lente1);

      const lente2 = new THREE.Mesh(new THREE.TorusGeometry(0.088, 0.009, 8, 8), mat.plataMercurio);
      lente2.rotation.x = Math.PI / 2;
      lente2.position.y = 0.15;
      camaraCetro.add(lente2);

      // Aguja láser ultravioleta en la punta
      const puntaLaser = new THREE.Mesh(new THREE.ConeGeometry(0.022, 0.24, 8), mat.plasmaLavanda);
      puntaLaser.position.y = 0.30;
      camaraCetro.add(puntaLaser);

      const haloPunta = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.034, 0.26, 8), mat.hazLaserMat);
      haloPunta.position.y = 0.31;
      camaraCetro.add(haloPunta);

      // 8. Escudo Inerte Octogonal proyectado desde el brazo izquierdo (-X)
      const escudoGroup = new THREE.Group();
      escudoGroup.position.set(-0.50, 1.18, 0.33);
      escudoGroup.rotation.set(0.06, -0.58, 0.08);
      cuerpo.add(escudoGroup);

      const discoEscudo = new THREE.Mesh(new THREE.CircleGeometry(0.32, 8), mat.escudoMat);
      discoEscudo.rotation.z = Math.PI / 8;
      escudoGroup.add(discoEscudo);

      const marcoEscudo = new THREE.Mesh(new THREE.TorusGeometry(0.32, 0.010, 8, 8), mat.plataMercurio);
      marcoEscudo.rotation.z = Math.PI / 8;
      escudoGroup.add(marcoEscudo);

      const aroInternoEscudo = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.006, 8, 8), mat.plasmaVioleta);
      aroInternoEscudo.rotation.z = Math.PI / 8;
      aroInternoEscudo.position.z = 0.012;
      escudoGroup.add(aroInternoEscudo);

      // 4 anclajes plateados en las esquinas del escudo
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const ancla = new THREE.Mesh(new THREE.OctahedronGeometry(0.024, 0), mat.plasmaLavanda);
        ancla.position.set(Math.cos(a) * 0.32, Math.sin(a) * 0.32, 0.008);
        escudoGroup.add(ancla);
      }

      // 9. Espalda: Doble Pilón de Descarga de Argón + Gran Anillo Octogonal de Contención
      const espalda = new THREE.Group();
      espalda.position.set(0, 1.38, -0.18);
      cuerpo.add(espalda);

      // Gran anillo octogonal dorsal (arquitectónico y sereno)
      const anilloDorsal = new THREE.Group();
      anilloDorsal.position.z = -0.07;
      espalda.add(anilloDorsal);

      const rDorsal = 0.54;
      const aroDorsalPlata = new THREE.Mesh(new THREE.TorusGeometry(rDorsal, 0.012, 8, 8), mat.plataCepillada);
      aroDorsalPlata.rotation.z = Math.PI / 8;
      anilloDorsal.add(aroDorsalPlata);

      const aroDorsalLuz = new THREE.Mesh(new THREE.TorusGeometry(rDorsal * 0.90, 0.006, 8, 8), mat.plasmaVioleta);
      aroDorsalLuz.rotation.z = Math.PI / 8;
      anilloDorsal.add(aroDorsalLuz);

      // 8 micro-nodos de argón en el anillo dorsal
      for (let i = 0; i < 8; i++) {
        const a = (i / 8) * Math.PI * 2 + Math.PI / 8;
        const nodo = new THREE.Mesh(new THREE.OctahedronGeometry(0.024, 0), i % 2 === 0 ? mat.plasmaLavanda : mat.plataMercurio);
        nodo.position.set(Math.cos(a) * rDorsal, Math.sin(a) * rDorsal, 0);
        anilloDorsal.add(nodo);
      }

      // 2 Pilones flotantes de descarga de argón (alas contenidas de laboratorio)
      [-1, 1].forEach((lado) => {
        const pilon = new THREE.Group();
        pilon.position.set(lado * 0.42, 0.06, -0.11);
        pilon.rotation.set(0.08, lado * -0.22, lado * -0.26);

        // Chasis superior e inferior en pizarra y plata
        const tapaSup = new THREE.Mesh(new THREE.ConeGeometry(0.052, 0.18, 8), mat.plataMercurio);
        tapaSup.position.y = 0.44;
        pilon.add(tapaSup);

        const tapaInf = new THREE.Mesh(new THREE.ConeGeometry(0.044, 0.22, 8), mat.pizarraOscura);
        tapaInf.rotation.x = Math.PI;
        tapaInf.position.y = -0.44;
        pilon.add(tapaInf);

        // Tubo de descarga central (filamento violeta dentro de vidrio)
        const filPilon = new THREE.Mesh(new THREE.CylinderGeometry(0.020, 0.020, 0.68, 10), mat.plasmaVioleta);
        pilon.add(filPilon);

        const vidPilon = new THREE.Mesh(new THREE.CylinderGeometry(0.046, 0.042, 0.70, 12), mat.vidrioContencion);
        pilon.add(vidPilon);

        // 3 aros de contención plateados
        [-0.24, 0.0, 0.24].forEach((py) => {
          const ring = new THREE.Mesh(new THREE.TorusGeometry(0.052, 0.008, 8, 8), mat.plataCepillada);
          ring.rotation.x = Math.PI / 2;
          ring.position.y = py;
          pilon.add(ring);
        });

        espalda.add(pilon);
      });

      // 10. 16 prismas de argón ordenados en doble órbita serena (1 Draw Call con InstancedMesh)
      const shardGeo = new THREE.OctahedronGeometry(0.042, 0);
      shardGeo.scale(0.50, 1.95, 0.50);
      const shardCount = 16;
      const shards = new THREE.InstancedMesh(shardGeo, mat.plasmaIndigo, shardCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < shardCount; i++) {
        const nivel = i < 8 ? 0 : 1;
        const idx = i % 8;
        const ang = (idx / 8) * Math.PI * 2 + (nivel * Math.PI / 8);
        const rad = nivel === 0 ? 0.58 : 0.70;
        const py = nivel === 0 ? 0.68 : 1.48;
        dummy.position.set(Math.cos(ang) * rad, py, Math.sin(ang) * rad);
        dummy.rotation.set(0.18 * (nivel ? -1 : 1), ang, 0.12);
        const sc = nivel === 0 ? 0.85 : 0.72;
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        shards.setMatrixAt(i, dummy.matrix);
      }
      shards.instanceMatrix.needsUpdate = true;
      cuerpo.add(shards);

      // 11. 64 partículas de gas argón ionizado (Violeta + Lavanda + Plata-Azul — 1 Draw Call)
      const pCount = 64;
      const pPos = new Float32Array(pCount * 3);
      const pCol = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        const ang = i * 2.39996;
        const rad = 0.25 + ((i * 47) % 100) / 100 * 0.62;
        pPos[i * 3] = Math.cos(ang) * rad;
        pPos[i * 3 + 1] = 0.12 + (i / pCount) * 2.02;
        pPos[i * 3 + 2] = Math.sin(ang) * rad;

        const mod = i % 3;
        if (mod === 0) {
          // Violeta argón
          pCol[i * 3] = 0.65; pCol[i * 3 + 1] = 0.34; pCol[i * 3 + 2] = 1.0;
        } else if (mod === 1) {
          // Lavanda brillante
          pCol[i * 3] = 0.88; pCol[i * 3 + 1] = 0.72; pCol[i * 3 + 2] = 1.0;
        } else {
          // Índigo-plata frío
          pCol[i * 3] = 0.74; pCol[i * 3 + 1] = 0.82; pCol[i * 3 + 2] = 1.0;
        }
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
      const particulas = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({
          map: crearTexGasArgon(),
          size: 0.088,
          vertexColors: true,
          transparent: true,
          opacity: 0.86,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      root.add(particulas);

      // Hook de animación serena y precisa para cuando lo lleves a tu juego
      root.userData.update = function (tiempo) {
        cuerpo.position.y = Math.sin(tiempo * 1.45) * 0.035;
        octetoCabeza.rotation.z = tiempo * 0.38;
        anilloDorsal.rotation.z = -tiempo * 0.26;
        cristalCetro.rotation.y = tiempo * 1.2;
        aroInternoEscudo.rotation.z = Math.PI / 8 + tiempo * 0.55;
        shards.rotation.y = tiempo * 0.22;
        particulas.rotation.y = -tiempo * 0.14;
      };

      return root;
    }
  });
})();
