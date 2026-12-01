// autos/auto13.js — Aurelion Cielo (Speedster biplaza Blanco perla y oro, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto13() {
    const g = new THREE.Group();
    const m = C.materiales();

    // Blanco perla, nada que ver con el rojo del A10/A11 ni el gris del A12
    const pintura = C.crearPintura(0xf2efe8, 0.70, 0.20);
    const carbono = new THREE.MeshStandardMaterial({
      color: 0x0e0e10, metalness: 0.6, roughness: 0.35
    });
    const oro = new THREE.MeshStandardMaterial({
      color: 0xd8b36a, metalness: 0.95, roughness: 0.22
    });
    const cueroCognac = new THREE.MeshStandardMaterial({
      color: 0x8a4a1e, metalness: 0.05, roughness: 0.70
    });
    const cueroNegro = new THREE.MeshStandardMaterial({
      color: 0x141414, metalness: 0.05, roughness: 0.70
    });

    const W = 2.02;
    const ejeZ = 1.40;
    const rRueda = 0.34;
    const ySill = 0.13;
    const yArch = 0.33;
    const rArch = 0.42;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería larga, baja y redonda, capó largo de speedster
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.35, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.35, ySill);
    bodyShape.quadraticCurveTo(2.50, 0.18, 2.44, 0.38);
    bodyShape.quadraticCurveTo(2.38, 0.52, 2.00, 0.60);
    bodyShape.quadraticCurveTo(1.30, 0.66, 0.75, 0.68);
    bodyShape.lineTo(-0.30, 0.70);
    bodyShape.quadraticCurveTo(-1.20, 0.72, -1.75, 0.74);
    bodyShape.quadraticCurveTo(-2.25, 0.76, -2.35, 0.50);
    bodyShape.quadraticCurveTo(-2.38, 0.28, -2.35, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.10, 0.032, 16), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Guardabarros redondos, mismo truco del A10/A11 pero más finos
    const geoGuardabarros = new THREE.SphereGeometry(1, 12, 8);
    [
      { x: 0.85, y: 0.50, z: 1.40, sx: 0.26, sy: 0.22, sz: 0.48 },
      { x: -0.85, y: 0.50, z: 1.40, sx: 0.26, sy: 0.22, sz: 0.48 },
      { x: 0.88, y: 0.55, z: -1.40, sx: 0.29, sy: 0.28, sz: 0.56 },
      { x: -0.88, y: 0.55, z: -1.40, sx: 0.29, sy: 0.28, sz: 0.56 }
    ].forEach((p) => {
      const fender = new THREE.Mesh(geoGuardabarros, pintura);
      fender.position.set(p.x, p.y, p.z);
      fender.scale.set(p.sx, p.sy, p.sz);
      fender.castShadow = true;
      g.add(fender);
    });

    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.38, 3.90), m.negroMateMat);
    chasis.position.set(0, 0.38, 0);
    g.add(chasis);

    // 2. Cockpit abierto, sin techo, lo que lo hace totalmente distinto
    const pisoCockpit = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.04, 1.40), cueroNegro);
    pisoCockpit.position.set(0, 0.68, -0.30);
    g.add(pisoCockpit);

    // Asientos cognac, se ven un montón porque no hay techo
    [-0.40, 0.40].forEach((ax) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.12, 0.50), cueroCognac);
      base.position.set(ax, 0.72, -0.35);
      g.add(base);

      const respaldo = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.58, 0.10), cueroCognac);
      respaldo.position.set(ax, 1.00, -0.62);
      respaldo.rotation.x = -0.10;
      g.add(respaldo);

      const apoya = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.07), cueroCognac);
      apoya.position.set(ax, 1.32, -0.65);
      g.add(apoya);
    });

    const tablero = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.14, 0.26), cueroNegro);
    tablero.position.set(0, 0.82, 0.30);
    g.add(tablero);

    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 6, 16), cueroNegro);
    volante.position.set(-0.40, 0.88, 0.08);
    volante.rotation.x = 0.6;
    g.add(volante);

    // Parabrisas bajo, chiquito, de speedster de verdad
    const parabrisasShape = new THREE.Shape();
    parabrisasShape.moveTo(-0.10, 0.68);
    parabrisasShape.lineTo(0.65, 0.66);
    parabrisasShape.quadraticCurveTo(0.55, 0.88, 0.35, 0.95);
    parabrisasShape.lineTo(-0.05, 0.96);
    parabrisasShape.quadraticCurveTo(-0.15, 0.85, -0.10, 0.68);
    parabrisasShape.closePath();

    const parabrisas = new THREE.Mesh(C.extruirPerfil(parabrisasShape, W * 0.68, 0.08, 0.015, 10), m.vidrioMat);
    parabrisas.castShadow = true;
    g.add(parabrisas);

    // Doble joroba detrás de los asientos, la firma del speedster
    const geoJoroba = new THREE.SphereGeometry(1, 12, 8);
    [-0.40, 0.40].forEach((ax) => {
      const joroba = new THREE.Mesh(geoJoroba, pintura);
      joroba.position.set(ax, 0.72, -0.95);
      joroba.scale.set(0.32, 0.18, 0.55);
      joroba.castShadow = true;
      g.add(joroba);

      // Punta dorada de la joroba
      const punta = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), oro);
      punta.position.set(ax, 0.78, -1.38);
      g.add(punta);
    });

    // Arcos antivuelco dorados, se ven desde atrás y venden premium
    const geoArco = new THREE.TorusGeometry(0.16, 0.02, 6, 14, Math.PI);
    [-0.40, 0.40].forEach((ax) => {
      const arco = new THREE.Mesh(geoArco, oro);
      arco.position.set(ax, 0.98, -0.70);
      arco.rotation.y = Math.PI / 2;
      g.add(arco);
    });

    // 3. S-Duct + splitter carbono con labio dorado
    const sduct = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.02, 0.60), carbono);
    sduct.position.set(0, 0.69, 1.45);
    g.add(sduct);

    const tomaDel = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.13, 0.08), m.negroMateMat);
    tomaDel.position.set(0, 0.26, 2.40);
    g.add(tomaDel);

    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.03, 0.30), carbono);
    splitter.position.set(0, 0.11, 2.32);
    g.add(splitter);

    const labioOro = new THREE.Mesh(new THREE.BoxGeometry(W, 0.012, 0.04), oro);
    labioOro.position.set(0, 0.13, 2.47);
    g.add(labioOro);

    const faldon = new THREE.Mesh(new THREE.BoxGeometry(W + 0.04, 0.05, 1.90), carbono);
    faldon.position.set(0, 0.13, 0);
    g.add(faldon);

    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.18, 0.20), carbono);
    difusor.position.set(0, 0.22, -2.38);
    g.add(difusor);

    [-0.35, 0, 0.35].forEach((ax) => {
      const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.14, 0.22), oro);
      aleta.position.set(ax, 0.20, -2.42);
      g.add(aleta);
    });

    // 4. Frente: escudo dorado + faros redondos con anillo
    const escudo = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.16, 0.01), oro);
    escudo.position.set(0, 0.60, 2.45);
    escudo.rotation.x = -0.30;
    g.add(escudo);

    const geoFaro = new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12);
    const geoAnillo = new THREE.TorusGeometry(0.11, 0.008, 6, 16);
    [-1, 1].forEach((lado) => {
      const carcasa = new THREE.Mesh(geoFaro, m.negroBrilloMat);
      carcasa.rotation.x = Math.PI / 2;
      carcasa.position.set(lado * 0.62, 0.56, 2.41);
      g.add(carcasa);

      const faro = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.065, 12), m.faroDelMat);
      faro.rotation.x = Math.PI / 2;
      faro.position.set(lado * 0.62, 0.56, 2.42);
      g.add(faro);

      const anillo = new THREE.Mesh(geoAnillo, m.faroDelMat);
      anillo.position.set(lado * 0.62, 0.56, 2.45);
      g.add(anillo);

      // Toma lateral + línea dorada continua
      const tomaLat = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 0.65), m.negroMateMat);
      tomaLat.position.set(lado * (W * 0.5 + 0.01), 0.50, -0.25);
      g.add(tomaLat);

      const lineaOro = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.015, 2.10), oro);
      lineaOro.position.set(lado * (W * 0.5 + 0.012), 0.60, 0);
      g.add(lineaOro);
    });

    // 5. Trasera: faros dobles redondos + escapes dobles dorados
    const geoTras = new THREE.CylinderGeometry(0.07, 0.07, 0.05, 12);
    [-1, 1].forEach((lado) => {
      [0.55, 0.76].forEach((ax) => {
        const luz = new THREE.Mesh(geoTras, m.faroTrasMat);
        luz.rotation.x = Math.PI / 2;
        luz.position.set(lado * ax, 0.62, -2.39);
        g.add(luz);
      });
    });

    [-0.18, 0.18].forEach((ax) => {
      const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 12), oro);
      escape.rotation.x = Math.PI / 2;
      escape.position.set(ax, 0.28, -2.44);
      g.add(escape);
    });

    // 6. Espejos blanco perla con base dorada
    C.agregarEspejos(g, W * 0.48, 0.82, 0.45, pintura);

    // 7. Ruedas de 10 rayos doradas + calipers dorados, full oro
    const xRueda = W * 0.5 - 0.16;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.27, lado: pos.lado,
        rayos: 10, colorLlanta: 0xd8b36a, colorCaliper: 0xd8b36a
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 4.70);
    return g;
  }

  C.registrar({
    codigo: 'A13',
    categoria: 'autos',
    archivo: 'autos/auto13.js',
    nombre: 'Aurelion Cielo',
    subtitulo: 'Speedster biplaza · Blanco perla y oro',
    largo: 4.70,
    ancho: 2.02,
    alto: 1.05,
    crear: crearAuto13
  });
})();
