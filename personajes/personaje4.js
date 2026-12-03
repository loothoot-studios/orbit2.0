/* ============================================================================
 * PERSONAJE: Hydrion · Fusión Primordial (Hidrógeno — Escala Humana 2.20m)
 * Archivo:   personajes/personaje2.js
 * Motor:     Three.js r128 + window.PERSONAJE_CORE
 * ============================================================================ */
(function () {
  if (!window.PERSONAJE_CORE || !window.THREE) return;

  const cache = {};

  // --- Textura procedural: Armadura criogénica blanca-perla con circuitos de fusión ---
  function crearTexCriogenica() {
    if (cache.cryoTex) return cache.cryoTex;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');

    const g = ctx.createLinearGradient(0, 0, 0, 256);
    g.addColorStop(0.0, '#eef7ff');
    g.addColorStop(0.5, '#cbdcf0');
    g.addColorStop(1.0, '#8ea9c9');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    // Panelado hexagonal sutil
    ctx.strokeStyle = 'rgba(30, 62, 104, 0.22)';
    ctx.lineWidth = 2;
    for (let y = 16; y < 256; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(256, y);
      ctx.stroke();
    }

    // Venas de plasma cian y magenta (espectro Balmer del hidrógeno)
    ctx.strokeStyle = 'rgba(56, 232, 255, 0.78)';
    ctx.lineWidth = 3;
    for (let x = 32; x < 256; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + 10, 128);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }

    ctx.strokeStyle = 'rgba(255, 92, 184, 0.55)';
    ctx.lineWidth = 1.6;
    for (let x = 64; x < 256; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x - 8, 128);
      ctx.lineTo(x, 256);
      ctx.stroke();
    }

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    tex.wrapS = THREE.RepeatWrapping;
    tex.wrapT = THREE.RepeatWrapping;
    cache.cryoTex = tex;
    return tex;
  }

  // --- Textura procedural: Sello atómico criogénico en el suelo ---
  function crearTexSelloH() {
    if (cache.selloTex) return cache.selloTex;
    const c = document.createElement('canvas');
    c.width = 256;
    c.height = 256;
    const ctx = c.getContext('2d');
    ctx.clearRect(0, 0, 256, 256);

    const g = ctx.createRadialGradient(128, 128, 8, 128, 128, 122);
    g.addColorStop(0.0, 'rgba(255, 110, 198, 0.36)');
    g.addColorStop(0.38, 'rgba(64, 226, 255, 0.28)');
    g.addColorStop(0.75, 'rgba(42, 130, 255, 0.10)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 256, 256);

    // Aros concéntricos de contención
    ctx.strokeStyle = 'rgba(110, 240, 255, 0.8)';
    ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(128, 128, 108, 0, Math.PI * 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(255, 118, 200, 0.72)';
    ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.arc(128, 128, 76, 0, Math.PI * 2); ctx.stroke();

    // Órbitas elípticas cruzadas
    ctx.save();
    ctx.translate(128, 128);
    ctx.strokeStyle = 'rgba(190, 246, 255, 0.65)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < 3; i++) {
      ctx.rotate(Math.PI / 3);
      ctx.beginPath();
      ctx.ellipse(0, 0, 102, 34, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Punto central (Protón)
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.beginPath(); ctx.arc(128, 128, 9, 0, Math.PI * 2); ctx.fill();

    const tex = new THREE.CanvasTexture(c);
    tex.encoding = THREE.sRGBEncoding;
    cache.selloTex = tex;
    return tex;
  }

  // --- Textura procedural: Chispa de plasma ---
  function crearTexChispaH() {
    if (cache.chispaTex) return cache.chispaTex;
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d');
    const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
    g.addColorStop(0.0, 'rgba(255, 255, 255, 1.0)');
    g.addColorStop(0.28, 'rgba(180, 244, 255, 0.9)');
    g.addColorStop(0.65, 'rgba(255, 96, 188, 0.35)');
    g.addColorStop(1.0, 'rgba(0, 0, 0, 0.0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 64, 64);
    const tex = new THREE.CanvasTexture(c);
    cache.chispaTex = tex;
    return tex;
  }

  // --- Paleta de materiales PBR de Hidrógeno (Fusión + Criogenia) ---
  function obtenerMateriales() {
    if (cache.mats) return cache.mats;
    cache.mats = {
      titanioPerla: new THREE.MeshPhysicalMaterial({
        map: crearTexCriogenica(),
        color: 0xf4faff,
        metalness: 0.62,
        roughness: 0.20,
        clearcoat: 1.0,
        clearcoatRoughness: 0.06,
        envMapIntensity: 1.75
      }),
      platinoOscuro: new THREE.MeshStandardMaterial({
        color: 0x26354a,
        metalness: 0.85,
        roughness: 0.26,
        envMapIntensity: 1.55
      }),
      cromoHielo: new THREE.MeshStandardMaterial({
        color: 0xd8eeff,
        metalness: 0.95,
        roughness: 0.10,
        envMapIntensity: 1.9
      }),
      plasmaCian: new THREE.MeshStandardMaterial({
        color: 0xbef6ff,
        emissive: 0x22d3ee,
        emissiveIntensity: 1.75,
        roughness: 0.08,
        metalness: 0.1
      }),
      plasmaBalmer: new THREE.MeshStandardMaterial({
        color: 0xffd1ec,
        emissive: 0xff3da6,
        emissiveIntensity: 1.65,
        roughness: 0.1,
        metalness: 0.1
      }),
      nucleoBlanco: new THREE.MeshStandardMaterial({
        color: 0xffffff,
        emissive: 0xe6fbff,
        emissiveIntensity: 2.2,
        roughness: 0.05,
        metalness: 0.05
      }),
      hieloCristal: new THREE.MeshPhysicalMaterial({
        color: 0x8beeff,
        emissive: 0x1680b8,
        emissiveIntensity: 0.42,
        metalness: 0.15,
        roughness: 0.08,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 2.0,
        flatShading: true
      }),
      visorVacio: new THREE.MeshPhysicalMaterial({
        color: 0x071324,
        metalness: 0.45,
        roughness: 0.04,
        clearcoat: 1.0,
        clearcoatRoughness: 0.02,
        envMapIntensity: 2.2
      }),
      orbitaMat: new THREE.MeshBasicMaterial({
        color: 0x6cecff,
        transparent: true,
        opacity: 0.58,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      }),
      haloRosaMat: new THREE.MeshBasicMaterial({
        color: 0xff5ec0,
        transparent: true,
        opacity: 0.48,
        blending: THREE.AdditiveBlending,
        depthWrite: false
      })
    };
    return cache.mats;
  }

  // Helper para crear arcos curvos suaves (costillas magnéticas y prominencias solares)
  function crearArcoTube(puntos, radio, segs, mat) {
    const curva = new THREE.CatmullRomCurve3(puntos);
    const geo = new THREE.TubeGeometry(curva, segs || 18, radio, 8, false);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.castShadow = true;
    return mesh;
  }

  window.PERSONAJE_CORE.registrar({
    codigo: 'P2',
    categoria: 'autos',
    archivo: 'personajes/personaje2.js',
    nombre: 'Hydrion · Fusión Primordial', // Cambiá a "Hydrogen" si preferís el nombre directo
    subtitulo: 'Elemento #1 · Núcleo de protón, espectro Balmer y lanza de fusión (2.20m)',
    largo: 1.55,
    ancho: 1.45,
    alto: 2.20,
    crear: function () {
      const root = new THREE.Group();
      const mat = obtenerMateriales();

      // 1. Sombra de contacto + Sello atómico criogénico en el suelo (y = 0)
      window.PERSONAJE_CORE.agregarSombraContacto(root, 1.5, 1.5);
      const sello = new THREE.Mesh(
        new THREE.PlaneGeometry(1.65, 1.65),
        new THREE.MeshBasicMaterial({
          map: crearTexSelloH(),
          transparent: true,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      sello.rotation.x = -Math.PI / 2;
      sello.position.y = 0.022;
      root.add(sello);

      // Grupo principal levitando (animable vía userData.update)
      const cuerpo = new THREE.Group();
      root.add(cuerpo);

      // 2. Piernas acorazadas levitando sobre aros criogénicos (silueta ágil, distinta a Astrael)
      [-1, 1].forEach((lado) => {
        const pierna = new THREE.Group();
        pierna.position.set(lado * 0.125, 0, 0);

        // Muslo aerodinámico
        const muslo = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.056, 0.36, 10), mat.titanioPerla);
        muslo.position.set(0, 0.78, 0.01);
        muslo.rotation.z = lado * -0.04;
        muslo.castShadow = true;
        pierna.add(muslo);

        // Junta energética de rodilla
        const rodilla = new THREE.Mesh(new THREE.OctahedronGeometry(0.055, 0), mat.plasmaCian);
        rodilla.scale.set(0.85, 1.15, 0.95);
        rodilla.position.set(lado * 0.01, 0.59, 0.04);
        pierna.add(rodilla);

        // Greba estilizada con aleta trasera
        const greba = new THREE.Mesh(new THREE.CylinderGeometry(0.064, 0.038, 0.38, 10), mat.titanioPerla);
        greba.position.set(lado * 0.015, 0.38, -0.01);
        greba.castShadow = true;
        pierna.add(greba);

        const aletaPierna = new THREE.Mesh(new THREE.OctahedronGeometry(0.045, 0), mat.hieloCristal);
        aletaPierna.scale.set(0.32, 2.4, 0.95);
        aletaPierna.position.set(lado * 0.045, 0.42, -0.055);
        aletaPierna.rotation.x = -0.22;
        pierna.add(aletaPierna);

        // Bota flotante en punta + aro propulsor de plasma
        const bota = new THREE.Mesh(new THREE.ConeGeometry(0.054, 0.16, 8), mat.platinoOscuro);
        bota.rotation.x = Math.PI;
        bota.position.set(lado * 0.015, 0.16, 0.01);
        bota.castShadow = true;
        pierna.add(bota);

        const aroProp = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.009, 8, 22), mat.plasmaCian);
        aroProp.rotation.x = Math.PI / 2;
        aroProp.position.set(lado * 0.015, 0.11, 0.01);
        pierna.add(aroProp);

        cuerpo.add(pierna);
      });

      // 3. Cintura + Faldones partidos de cola de cometa
      const pelvis = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.11, 0.16, 8), mat.platinoOscuro);
      pelvis.scale.set(1.12, 1.0, 0.78);
      pelvis.position.y = 1.00;
      pelvis.castShadow = true;
      cuerpo.add(pelvis);

      const cintoH = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.016, 8, 26), mat.cromoHielo);
      cintoH.rotation.x = Math.PI / 2;
      cintoH.position.y = 1.05;
      cuerpo.add(cintoH);

      const gemaCinto = new THREE.Mesh(new THREE.OctahedronGeometry(0.042, 0), mat.plasmaBalmer);
      gemaCinto.position.set(0, 1.05, 0.16);
      cuerpo.add(gemaCinto);

      // Faldones laterales y traseros en V
      [-1, 1].forEach((lado) => {
        const faldon = new THREE.Mesh(new THREE.OctahedronGeometry(0.10, 0), mat.titanioPerla);
        faldon.scale.set(0.38, 2.75, 0.75);
        faldon.position.set(lado * 0.19, 0.76, -0.02);
        faldon.rotation.z = lado * 0.14;
        faldon.castShadow = true;
        cuerpo.add(faldon);
      });

      const colaTrasera = new THREE.Mesh(new THREE.OctahedronGeometry(0.11, 0), mat.hieloCristal);
      colaTrasera.scale.set(1.1, 3.2, 0.25);
      colaTrasera.position.set(0, 0.68, -0.15);
      colaTrasera.rotation.x = 0.22;
      cuerpo.add(colaTrasera);

      // 4. Torso: Caja Torácica de Contención Magnética + Núcleo de Protón Vivo
      const columna = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.055, 0.48, 8), mat.platinoOscuro);
      columna.position.set(0, 1.29, -0.09);
      columna.castShadow = true;
      cuerpo.add(columna);

      const clavicula = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.15, 0.11, 8), mat.titanioPerla);
      clavicula.scale.set(1.12, 1.0, 0.74);
      clavicula.position.set(0, 1.49, -0.01);
      clavicula.castShadow = true;
      cuerpo.add(clavicula);

      // 3 pares de costillas curvas de titanio abrazando el núcleo abierto
      for (let i = 0; i < 3; i++) {
        const yBase = 1.17 + i * 0.115;
        const ancho = 0.175 + i * 0.032;
        const salZ = 0.145 + (i === 1 ? 0.025 : 0.0);
        [-1, 1].forEach((lado) => {
          const pts = [
            new THREE.Vector3(lado * 0.04, yBase, -0.10),
            new THREE.Vector3(lado * ancho, yBase + 0.02, 0.01),
            new THREE.Vector3(lado * (ancho * 0.56), yBase + 0.01, salZ)
          ];
          cuerpo.add(crearArcoTube(pts, 0.016, 12, i === 1 ? mat.cromoHielo : mat.titanioPerla));
        });
      }

      // Núcleo de Protón (mini-estrella ardiendo dentro del pecho)
      const nucleoGroup = new THREE.Group();
      nucleoGroup.position.set(0, 1.31, 0.02);
      cuerpo.add(nucleoGroup);

      const protonEsfera = new THREE.Mesh(new THREE.IcosahedronGeometry(0.088, 1), mat.nucleoBlanco);
      nucleoGroup.add(protonEsfera);

      const protonAro1 = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.008, 8, 28), mat.plasmaCian);
      protonAro1.rotation.set(0.7, 0.4, 0);
      nucleoGroup.add(protonAro1);

      const protonAro2 = new THREE.Mesh(new THREE.TorusGeometry(0.132, 0.007, 8, 28), mat.plasmaBalmer);
      protonAro2.rotation.set(-0.6, 0.8, 0.5);
      nucleoGroup.add(protonAro2);

      // Hombreras aerodinámicas de doble hoja
      [-1, 1].forEach((lado) => {
        const homb = new THREE.Group();
        homb.position.set(lado * 0.28, 1.49, 0.0);

        const placa1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.135, 0), mat.titanioPerla);
        placa1.scale.set(1.35, 0.36, 0.82);
        placa1.rotation.z = lado * -0.35;
        placa1.castShadow = true;
        homb.add(placa1);

        const filo = new THREE.Mesh(new THREE.OctahedronGeometry(0.115, 0), mat.plasmaCian);
        filo.scale.set(1.45, 0.16, 0.35);
        filo.position.set(lado * 0.04, 0.055, -0.02);
        filo.rotation.z = lado * -0.52;
        homb.add(filo);

        cuerpo.add(homb);
      });

      // 5. Cabeza: Yelmo criogénico + Visor de vacío + Cresta de Prominencias Solares
      const cuello = new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.072, 0.13, 10), mat.platinoOscuro);
      cuello.position.y = 1.56;
      cuerpo.add(cuello);

      const cabeza = new THREE.Group();
      cabeza.position.set(0, 1.72, 0.01);
      cuerpo.add(cabeza);

      const yelmoGeo = new THREE.IcosahedronGeometry(0.138, 1);
      yelmoGeo.scale(0.82, 1.12, 0.96);
      const yelmo = new THREE.Mesh(yelmoGeo, mat.titanioPerla);
      yelmo.castShadow = true;
      cabeza.add(yelmo);

      // Visor oscuro pulido + línea ocular de plasma cian y marca Balmer
      const visorGeo = new THREE.SphereGeometry(0.122, 16, 12, -Math.PI * 0.38, Math.PI * 0.76, Math.PI * 0.24, Math.PI * 0.56);
      visorGeo.scale(0.82, 1.06, 0.96);
      const visor = new THREE.Mesh(visorGeo, mat.visorVacio);
      visor.rotation.y = Math.PI / 2;
      visor.position.z = 0.022;
      cabeza.add(visor);

      const viseraLuz = new THREE.Mesh(new THREE.TorusGeometry(0.105, 0.011, 8, 20, Math.PI * 0.66), mat.plasmaCian);
      viseraLuz.rotation.x = Math.PI / 2;
      viseraLuz.rotation.z = Math.PI * 0.17;
      viseraLuz.position.set(0, 0.015, 0.026);
      cabeza.add(viseraLuz);

      const gemaFrente = new THREE.Mesh(new THREE.OctahedronGeometry(0.022, 0), mat.plasmaBalmer);
      gemaFrente.scale.set(0.75, 1.45, 0.55);
      gemaFrente.position.set(0, 0.088, 0.118);
      cabeza.add(gemaFrente);

      // Cresta doble de prominencias solares (arcos de plasma curvados sobre el yelmo)
      [-1, 1].forEach((lado) => {
        const ptsCresta = [
          new THREE.Vector3(lado * 0.085, 0.04, 0.02),
          new THREE.Vector3(lado * 0.165, 0.18, -0.05),
          new THREE.Vector3(lado * 0.095, 0.35, -0.11),
          new THREE.Vector3(lado * 0.025, 0.42, -0.07)
        ];
        cabeza.add(crearArcoTube(ptsCresta, 0.013, 16, mat.cromoHielo));

        const ptsLlama = [
          new THREE.Vector3(lado * 0.095, 0.08, 0.0),
          new THREE.Vector3(lado * 0.19, 0.24, -0.08),
          new THREE.Vector3(lado * 0.07, 0.45, -0.10)
        ];
        cabeza.add(crearArcoTube(ptsLlama, 0.0085, 14, mat.plasmaBalmer));
      });

      // Halo estelar flotando detrás de la cresta
      const haloCabeza = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.007, 8, 32), mat.plasmaCian);
      haloCabeza.position.set(0, 0.24, -0.11);
      cabeza.add(haloCabeza);

      // 6. Brazos articulados
      // Brazo derecho (+X) sosteniendo la Lanza de Fusión
      const brazoDer = new THREE.Group();
      brazoDer.position.set(0.28, 1.44, 0.0);
      const bDerSup = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.28, 8), mat.platinoOscuro);
      bDerSup.position.set(0.05, -0.13, 0.03);
      bDerSup.rotation.z = 0.32;
      bDerSup.castShadow = true;
      brazoDer.add(bDerSup);

      const bDerInf = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.040, 0.26, 8), mat.titanioPerla);
      bDerInf.position.set(0.12, -0.26, 0.13);
      bDerInf.rotation.x = -0.82;
      bDerInf.rotation.z = 0.20;
      bDerInf.castShadow = true;
      brazoDer.add(bDerInf);

      const manoDer = new THREE.Mesh(new THREE.OctahedronGeometry(0.040, 0), mat.cromoHielo);
      manoDer.position.set(0.15, -0.32, 0.22);
      brazoDer.add(manoDer);
      cuerpo.add(brazoDer);

      // Brazo izquierdo (-X) canalizando la Protoestrella
      const brazoIzq = new THREE.Group();
      brazoIzq.position.set(-0.28, 1.44, 0.0);
      const bIzqSup = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.044, 0.28, 8), mat.platinoOscuro);
      bIzqSup.position.set(-0.04, -0.13, 0.04);
      bIzqSup.rotation.z = -0.25;
      bIzqSup.castShadow = true;
      brazoIzq.add(bIzqSup);

      const bIzqInf = new THREE.Mesh(new THREE.CylinderGeometry(0.054, 0.040, 0.26, 8), mat.titanioPerla);
      bIzqInf.position.set(-0.09, -0.24, 0.17);
      bIzqInf.rotation.x = -1.05;
      bIzqInf.rotation.z = -0.12;
      bIzqInf.castShadow = true;
      brazoIzq.add(bIzqInf);

      const manoIzq = new THREE.Mesh(new THREE.OctahedronGeometry(0.040, 0), mat.cromoHielo);
      manoIzq.position.set(-0.11, -0.26, 0.29);
      brazoIzq.add(manoIzq);
      cuerpo.add(brazoIzq);

      // Protoestrella en mano izquierda (-X)
      const protoEstrella = new THREE.Group();
      protoEstrella.position.set(-0.40, 1.32, 0.34);
      cuerpo.add(protoEstrella);

      protoEstrella.add(new THREE.Mesh(new THREE.IcosahedronGeometry(0.048, 1), mat.nucleoBlanco));
      const pAro1 = new THREE.Mesh(new THREE.TorusGeometry(0.092, 0.006, 8, 24), mat.plasmaBalmer);
      pAro1.rotation.set(0.9, 0.3, 0);
      protoEstrella.add(pAro1);
      const pAro2 = new THREE.Mesh(new THREE.TorusGeometry(0.118, 0.005, 8, 24), mat.plasmaCian);
      pAro2.rotation.set(-0.5, 0.8, 0.4);
      protoEstrella.add(pAro2);

      // 7. Lanza de Fusión Magnética en la mano derecha (+X, base libre sobre el suelo)
      const lanza = new THREE.Group();
      lanza.position.set(0.45, 1.13, 0.22);
      lanza.rotation.set(0.10, 0.0, -0.14);
      cuerpo.add(lanza);

      // Asta de titanio + núcleo central luminoso
      const asta = new THREE.Mesh(new THREE.CylinderGeometry(0.017, 0.015, 1.72, 10), mat.platinoOscuro);
      asta.position.y = -0.06;
      asta.castShadow = true;
      lanza.add(asta);

      const bandaAsta = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.32, 10), mat.cromoHielo);
      bandaAsta.position.y = 0.0;
      lanza.add(bandaAsta);

      // Regatón inferior criogénico (y local = -0.96 -> > 0.14m sobre el piso)
      const regaton = new THREE.Mesh(new THREE.ConeGeometry(0.032, 0.16, 6), mat.hieloCristal);
      regaton.rotation.x = Math.PI;
      regaton.position.y = -0.96;
      lanza.add(regaton);

      // Horquilla magnética superior que atrapa una micro-estrella de fusión
      [-1, 1].forEach((lado) => {
        const ptsPunta = [
          new THREE.Vector3(0, 0.72, 0),
          new THREE.Vector3(lado * 0.11, 0.86, 0),
          new THREE.Vector3(lado * 0.085, 1.03, 0),
          new THREE.Vector3(lado * 0.022, 1.16, 0)
        ];
        lanza.add(crearArcoTube(ptsPunta, 0.013, 14, mat.cromoHielo));
      });

      const microEstrella = new THREE.Group();
      microEstrella.position.y = 0.94;
      lanza.add(microEstrella);
      microEstrella.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.052, 0), mat.nucleoBlanco));
      const mAro = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.007, 8, 22), mat.plasmaBalmer);
      mAro.rotation.x = Math.PI / 3;
      microEstrella.add(mAro);

      const filoLanza = new THREE.Mesh(new THREE.ConeGeometry(0.034, 0.24, 4), mat.plasmaCian);
      filoLanza.position.y = 1.24;
      lanza.add(filoLanza);

      // 8. Alas de Prominencias Solares (espalda, 3 arcos por lado en cian y magenta Balmer)
      const alasGroup = new THREE.Group();
      alasGroup.position.set(0, 1.38, -0.15);
      cuerpo.add(alasGroup);

      [-1, 1].forEach((lado) => {
        const arcoSuperior = [
          new THREE.Vector3(lado * 0.06, 0.06, 0.0),
          new THREE.Vector3(lado * 0.38, 0.34, -0.14),
          new THREE.Vector3(lado * 0.74, 0.44, -0.22),
          new THREE.Vector3(lado * 0.56, 0.12, -0.16)
        ];
        alasGroup.add(crearArcoTube(arcoSuperior, 0.014, 18, mat.plasmaCian));

        const arcoMedio = [
          new THREE.Vector3(lado * 0.06, 0.0, 0.0),
          new THREE.Vector3(lado * 0.34, 0.12, -0.18),
          new THREE.Vector3(lado * 0.64, 0.06, -0.26),
          new THREE.Vector3(lado * 0.42, -0.18, -0.18)
        ];
        alasGroup.add(crearArcoTube(arcoMedio, 0.012, 16, mat.plasmaBalmer));

        const arcoInferior = [
          new THREE.Vector3(lado * 0.05, -0.06, 0.0),
          new THREE.Vector3(lado * 0.26, -0.16, -0.16),
          new THREE.Vector3(lado * 0.46, -0.40, -0.22)
        ];
        alasGroup.add(crearArcoTube(arcoInferior, 0.010, 14, mat.hieloCristal));
      });

      // 9. La Órbita del Electrón Solitario (Símbolo del Elemento #1 rodeando al personaje)
      const orbitaContainer = new THREE.Group();
      orbitaContainer.position.set(0, 1.24, 0);
      orbitaContainer.rotation.set(1.12, 0.32, 0.44);
      cuerpo.add(orbitaContainer);

      const rOrb = 0.74;
      const anilloOrbita = new THREE.Mesh(new THREE.TorusGeometry(rOrb, 0.0055, 8, 64), mat.orbitaMat);
      orbitaContainer.add(anilloOrbita);

      const anilloSec = new THREE.Mesh(new THREE.TorusGeometry(rOrb * 1.03, 0.003, 6, 48), mat.haloRosaMat);
      anilloSec.rotation.x = 0.06;
      orbitaContainer.add(anilloSec);

      const electronPivot = new THREE.Group();
      orbitaContainer.add(electronPivot);

      const electronEsfera = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 12), mat.nucleoBlanco);
      electronEsfera.position.set(rOrb, 0, 0);
      electronPivot.add(electronEsfera);

      const electronAro = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.006, 8, 22), mat.plasmaCian);
      electronAro.position.set(rOrb, 0, 0);
      electronAro.rotation.y = Math.PI / 2;
      electronPivot.add(electronAro);

      // Estela de cometa del electrón (4 cuentas luminosas detrás en la órbita)
      for (let t = 1; t <= 4; t++) {
        const angLag = -t * 0.11;
        const radioEstela = 0.036 * (1 - t * 0.18);
        const cuenta = new THREE.Mesh(
          new THREE.SphereGeometry(radioEstela, 8, 8),
          t % 2 === 1 ? mat.plasmaCian : mat.plasmaBalmer
        );
        cuenta.position.set(Math.cos(angLag) * rOrb, Math.sin(angLag) * rOrb, 0);
        electronPivot.add(cuenta);
      }

      // 10. 16 cristales hexagonales criogénicos flotando (1 solo Draw Call con InstancedMesh)
      const cryoGeo = new THREE.CylinderGeometry(0.012, 0.034, 0.14, 6);
      const cryoCount = 16;
      const cryoShards = new THREE.InstancedMesh(cryoGeo, mat.hieloCristal, cryoCount);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < cryoCount; i++) {
        const ang = (i / cryoCount) * Math.PI * 2;
        const rad = 0.44 + (i % 3) * 0.14;
        const py = 0.22 + (i % 5) * 0.34;
        dummy.position.set(Math.cos(ang) * rad, py, Math.sin(ang) * rad);
        dummy.rotation.set(0.35 * (i % 3), ang, (i % 2 === 0 ? 1 : -1) * 0.3);
        const sc = 0.65 + (i % 4) * 0.2;
        dummy.scale.set(sc, sc, sc);
        dummy.updateMatrix();
        cryoShards.setMatrixAt(i, dummy.matrix);
      }
      cryoShards.instanceMatrix.needsUpdate = true;
      cuerpo.add(cryoShards);

      // 11. 64 partículas de fusión con espectro Balmer (Cian + Magenta + Blanco — 1 Draw Call)
      const pCount = 64;
      const pPos = new Float32Array(pCount * 3);
      const pCol = new Float32Array(pCount * 3);
      for (let i = 0; i < pCount; i++) {
        const ang = i * 2.39996;
        const rad = 0.22 + ((i * 41) % 100) / 100 * 0.60;
        pPos[i * 3] = Math.cos(ang) * rad;
        pPos[i * 3 + 1] = 0.14 + (i / pCount) * 1.98;
        pPos[i * 3 + 2] = Math.sin(ang) * rad;

        if (i % 3 === 0) {
          // Balmer H-alpha (magenta/rosa estelar)
          pCol[i * 3] = 1.0; pCol[i * 3 + 1] = 0.38; pCol[i * 3 + 2] = 0.76;
        } else if (i % 3 === 1) {
          // Balmer H-beta (cian eléctrico)
          pCol[i * 3] = 0.32; pCol[i * 3 + 1] = 0.94; pCol[i * 3 + 2] = 1.0;
        } else {
          // Blanco incandescente
          pCol[i * 3] = 0.96; pCol[i * 3 + 1] = 0.99; pCol[i * 3 + 2] = 1.0;
        }
      }
      const pGeo = new THREE.BufferGeometry();
      pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
      pGeo.setAttribute('color', new THREE.BufferAttribute(pCol, 3));
      const particulas = new THREE.Points(
        pGeo,
        new THREE.PointsMaterial({
          map: crearTexChispaH(),
          size: 0.09,
          vertexColors: true,
          transparent: true,
          opacity: 0.88,
          blending: THREE.AdditiveBlending,
          depthWrite: false
        })
      );
      root.add(particulas);

      // Hook listo para animarlo en tiempo real cuando lo importes a tu juego
      root.userData.update = function (tiempo) {
        cuerpo.position.y = Math.sin(tiempo * 2.2) * 0.055;
        protonEsfera.rotation.y = tiempo * 1.8;
        protonAro1.rotation.z = tiempo * 2.4;
        protonAro2.rotation.x = -0.6 + tiempo * 1.9;
        electronPivot.rotation.z = tiempo * 2.6;
        protoEstrella.rotation.y = -tiempo * 1.7;
        pAro1.rotation.z = tiempo * 1.9;
        microEstrella.rotation.y = tiempo * 2.1;
        haloCabeza.rotation.z = -tiempo * 0.9;
        cryoShards.rotation.y = -tiempo * 0.42;
        particulas.rotation.y = tiempo * 0.26;
      };

      return root;
    }
  });
})();
