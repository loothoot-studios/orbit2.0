// autos/auto10.js — Valtorre Rubino Corsa (Berlinetta redondeada Rojo rubí y negro carbono, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto10() {
    const g = new THREE.Group();
    const m = C.materiales();

    // Rojo rubí profundo, bien lacado, nada de rojo plano
    const pintura = C.crearPintura(0xb40000, 0.75, 0.12);
    const carbono = new THREE.MeshStandardMaterial({
      color: 0x0e0e10, metalness: 0.6, roughness: 0.35
    });
    const amarillo = new THREE.MeshStandardMaterial({
      color: 0xf2c200, metalness: 0.40, roughness: 0.35
    });
    const cuero = new THREE.MeshStandardMaterial({
      color: 0x1a1a1a, metalness: 0.05, roughness: 0.75
    });
    const cueroRojo = new THREE.MeshStandardMaterial({
      color: 0x8a0f0f, metalness: 0.05, roughness: 0.70
    });

    const W = 2.00;
    const ejeZ = 1.35;
    const rRueda = 0.34;
    const ySill = 0.14;
    const yArch = 0.34;
    const rArch = 0.42;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería redondeada: trompa baja y curva, cadera trasera alta y redonda
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.32, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.32, ySill);
    bodyShape.quadraticCurveTo(2.48, 0.18, 2.42, 0.38);
    bodyShape.quadraticCurveTo(2.35, 0.55, 1.95, 0.62);
    bodyShape.quadraticCurveTo(1.30, 0.68, 0.75, 0.70);
    bodyShape.lineTo(-0.20, 0.72);
    bodyShape.quadraticCurveTo(-1.10, 0.75, -1.65, 0.78);
    bodyShape.quadraticCurveTo(-2.20, 0.82, -2.32, 0.55);
    bodyShape.quadraticCurveTo(-2.36, 0.30, -2.32, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.10, 0.032, 16), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Guardabarros redondos en 3D, esto es lo que lo hace ver redondeado y no plano
    const geoGuardabarros = new THREE.SphereGeometry(1, 12, 8);
    [
      { x: 0.85, y: 0.52, z: 1.35, sx: 0.28, sy: 0.24, sz: 0.48 },
      { x: -0.85, y: 0.52, z: 1.35, sx: 0.28, sy: 0.24, sz: 0.48 },
      { x: 0.88, y: 0.58, z: -1.35, sx: 0.30, sy: 0.30, sz: 0.58 },
      { x: -0.88, y: 0.58, z: -1.35, sx: 0.30, sy: 0.30, sz: 0.58 }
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

    // 2. Cabina burbuja, bien redonda y adelantada como un motor central
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.20, 0.70);
    glassShape.lineTo(0.90, 0.68);
    glassShape.quadraticCurveTo(0.60, 0.92, 0.15, 1.04);
    glassShape.quadraticCurveTo(-0.45, 1.12, -0.90, 1.02);
    glassShape.quadraticCurveTo(-1.18, 0.88, -1.20, 0.70);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.72, 0.10, 0.028, 14), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.88, 1.01);
    roofShape.quadraticCurveTo(-0.40, 1.14, 0.15, 1.05);
    roofShape.lineTo(0.13, 1.08);
    roofShape.quadraticCurveTo(-0.40, 1.18, -0.90, 1.05);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.60, 0.05, 0.015, 12), carbono);
    techo.castShadow = true;
    g.add(techo);

    // 3. Interior rojo y negro
    [-0.40, 0.40].forEach((ax) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.12, 0.50), cuero);
      base.position.set(ax, 0.48, -0.15);
      g.add(base);

      const respaldo = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.55, 0.10), cueroRojo);
      respaldo.position.set(ax, 0.78, -0.42);
      respaldo.rotation.x = -0.12;
      g.add(respaldo);
    });

    const tablero = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.14, 0.26), m.negroMateMat);
    tablero.position.set(0, 0.68, 0.42);
    g.add(tablero);

    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 6, 16), m.negroMateMat);
    volante.position.set(-0.40, 0.74, 0.18);
    volante.rotation.x = 0.6;
    g.add(volante);

    // 4. Motor central visible bajo tapa de vidrio
    const motor = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.20, 0.60), m.negroMateMat);
    motor.position.set(0, 0.66, -1.35);
    g.add(motor);

    const tapaMotor = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.03, 0.78), m.vidrioMat);
    tapaMotor.position.set(0, 0.78, -1.35);
    g.add(tapaMotor);

    [-0.22, 0, 0.22].forEach((ax) => {
      const rejilla = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.015, 0.70), carbono);
      rejilla.position.set(ax, 0.80, -1.35);
      g.add(rejilla);
    });

    // 5. S-Duct en el capó y toma delantera baja y redonda
    const sduct = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.02, 0.60), carbono);
    sduct.position.set(0, 0.69, 1.45);
    g.add(sduct);

    const tomaDel = new THREE.Mesh(new THREE.BoxGeometry(0.90, 0.14, 0.08), m.negroMateMat);
    tomaDel.position.set(0, 0.26, 2.40);
    g.add(tomaDel);

    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.03, 0.30), carbono);
    splitter.position.set(0, 0.11, 2.32);
    g.add(splitter);

    const faldon = new THREE.Mesh(new THREE.BoxGeometry(W + 0.04, 0.05, 1.90), carbono);
    faldon.position.set(0, 0.13, 0);
    g.add(faldon);

    // Spoiler trasero chiquito e integrado, no alerón de GT
    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.025, 0.18), pintura);
    spoiler.position.set(0, 0.82, -2.28);
    spoiler.rotation.x = 0.10;
    g.add(spoiler);

    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.18, 0.20), carbono);
    difusor.position.set(0, 0.22, -2.38);
    g.add(difusor);

    [-0.35, 0, 0.35].forEach((ax) => {
      const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.14, 0.22), m.negroMateMat);
      aleta.position.set(ax, 0.20, -2.42);
      g.add(aleta);
    });

    // 6. Faros redondos delanteros + escudo amarillo genérico en la trompa
    const escudo = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.15, 0.01), amarillo);
    escudo.position.set(0, 0.60, 2.44);
    escudo.rotation.x = -0.30;
    g.add(escudo);

    const geoFaroRedondo = new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12);
    [-1, 1].forEach((lado) => {
      const carcasa = new THREE.Mesh(geoFaroRedondo, m.negroBrilloMat);
      carcasa.rotation.x = Math.PI / 2;
      carcasa.position.set(lado * 0.62, 0.56, 2.40);
      g.add(carcasa);

      const faro = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.065, 12), m.faroDelMat);
      faro.rotation.x = Math.PI / 2;
      faro.position.set(lado * 0.62, 0.56, 2.41);
      g.add(faro);

      // Toma de aire lateral grande y redondeada, motor central
      const tomaLat = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.30, 0.70), m.negroMateMat);
      tomaLat.position.set(lado * (W * 0.5 + 0.01), 0.50, -0.25);
      g.add(tomaLat);

      const labioToma = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.32, 0.06), carbono);
      labioToma.position.set(lado * (W * 0.5 + 0.01), 0.50, 0.10);
      g.add(labioToma);
    });

    // 7. Trasera: faros dobles redondos por lado + escapes dobles
    const geoTrasRedondo = new THREE.CylinderGeometry(0.07, 0.07, 0.05, 12);
    [-1, 1].forEach((lado) => {
      [0.55, 0.76].forEach((ax) => {
        const luz = new THREE.Mesh(geoTrasRedondo, m.faroTrasMat);
        luz.rotation.x = Math.PI / 2;
        luz.position.set(lado * ax, 0.62, -2.38);
        g.add(luz);
      });
    });

    [-0.18, 0.18].forEach((ax) => {
      const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 12), m.cromoMat);
      escape.rotation.x = Math.PI / 2;
      escape.position.set(ax, 0.28, -2.44);
      g.add(escape);
    });

    // 8. Espejos del color de la carrocería
    C.agregarEspejos(g, W * 0.48, 0.82, 0.45, pintura);

    // 9. Ruedas de 5 rayos estrella + calipers amarillos
    const xRueda = W * 0.5 - 0.16;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.27, lado: pos.lado,
        rayos: 5, colorLlanta: 0x1a1a1a, colorCaliper: 0xf2c200
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 4.65);
    return g;
  }

  C.registrar({
    codigo: 'A10',
    categoria: 'autos',
    archivo: 'autos/auto10.js',
    nombre: 'Valtorre Rubino Corsa',
    subtitulo: 'Berlinetta redondeada · Rojo rubí y negro carbono',
    largo: 4.65,
    ancho: 2.00,
    alto: 1.18,
    crear: crearAuto10
  });
})();
