// autos/auto11.js — Aurelion Eclisse (Hyper Berlinetta redondeada Rojo magma y oro, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto11() {
    const g = new THREE.Group();
    const m = C.materiales();

    // Rojo magma con más metalizado que el Rubino, se ve más caro en el sol
    const pintura = C.crearPintura(0x9e0808, 0.82, 0.10);
    const carbono = new THREE.MeshStandardMaterial({
      color: 0x0e0e10, metalness: 0.6, roughness: 0.35
    });
    const oro = new THREE.MeshStandardMaterial({
      color: 0xd8b36a, metalness: 0.95, roughness: 0.22
    });
    const cuero = new THREE.MeshStandardMaterial({
      color: 0x141414, metalness: 0.05, roughness: 0.70
    });
    const cueroRojo = new THREE.MeshStandardMaterial({
      color: 0x7a0a0a, metalness: 0.05, roughness: 0.65
    });

    const W = 2.05;
    const ejeZ = 1.38;
    const rRueda = 0.345;
    const ySill = 0.13;
    const yArch = 0.33;
    const rArch = 0.43;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería todavía más redonda: trompa más baja, cadera más alta y gorda
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.39, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.39, ySill);
    bodyShape.quadraticCurveTo(2.55, 0.16, 2.48, 0.36);
    bodyShape.quadraticCurveTo(2.42, 0.52, 2.02, 0.60);
    bodyShape.quadraticCurveTo(1.35, 0.66, 0.80, 0.68);
    bodyShape.lineTo(-0.15, 0.70);
    bodyShape.quadraticCurveTo(-1.05, 0.72, -1.60, 0.76);
    bodyShape.quadraticCurveTo(-2.15, 0.80, -2.32, 0.58);
    bodyShape.quadraticCurveTo(-2.42, 0.32, -2.39, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.10, 0.032, 16), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Guardabarros redondos en 3D, misma idea del A10 pero más anchos atrás
    const geoGuardabarros = new THREE.SphereGeometry(1, 12, 8);
    [
      { x: 0.86, y: 0.50, z: 1.38, sx: 0.28, sy: 0.23, sz: 0.48 },
      { x: -0.86, y: 0.50, z: 1.38, sx: 0.28, sy: 0.23, sz: 0.48 },
      { x: 0.90, y: 0.56, z: -1.38, sx: 0.32, sy: 0.30, sz: 0.60 },
      { x: -0.90, y: 0.56, z: -1.38, sx: 0.32, sy: 0.30, sz: 0.60 }
    ].forEach((p) => {
      const fender = new THREE.Mesh(geoGuardabarros, pintura);
      fender.position.set(p.x, p.y, p.z);
      fender.scale.set(p.sx, p.sy, p.sz);
      fender.castShadow = true;
      g.add(fender);
    });

    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.38, 4.00), m.negroMateMat);
    chasis.position.set(0, 0.38, 0);
    g.add(chasis);

    // 2. Cabina burbuja + techo doble burbuja, el detalle que lo separa del Rubino
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.25, 0.68);
    glassShape.lineTo(0.95, 0.66);
    glassShape.quadraticCurveTo(0.65, 0.90, 0.20, 1.02);
    glassShape.quadraticCurveTo(-0.45, 1.10, -0.90, 1.00);
    glassShape.quadraticCurveTo(-1.20, 0.86, -1.25, 0.68);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.72, 0.10, 0.028, 14), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.92, 0.99);
    roofShape.quadraticCurveTo(-0.40, 1.12, 0.20, 1.03);
    roofShape.lineTo(0.18, 1.06);
    roofShape.quadraticCurveTo(-0.40, 1.16, -0.94, 1.03);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.60, 0.05, 0.015, 12), carbono);
    techo.castShadow = true;
    g.add(techo);

    // Doble burbuja en carbono, dos lomos redondos sobre el techo
    const geoBurbuja = new THREE.SphereGeometry(1, 12, 8);
    [-0.22, 0.22].forEach((ax) => {
      const burbuja = new THREE.Mesh(geoBurbuja, carbono);
      burbuja.position.set(ax, 1.06, -0.45);
      burbuja.scale.set(0.28, 0.08, 0.38);
      g.add(burbuja);
    });

    // 3. Interior negro y rojo con costura dorada
    [-0.40, 0.40].forEach((ax) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.12, 0.50), cuero);
      base.position.set(ax, 0.48, -0.15);
      g.add(base);

      const respaldo = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.55, 0.10), cueroRojo);
      respaldo.position.set(ax, 0.78, -0.42);
      respaldo.rotation.x = -0.12;
      g.add(respaldo);

      const costura = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.45, 0.01), oro);
      costura.position.set(ax, 0.78, -0.36);
      g.add(costura);
    });

    const tablero = new THREE.Mesh(new THREE.BoxGeometry(1.25, 0.14, 0.26), m.negroMateMat);
    tablero.position.set(0, 0.68, 0.42);
    g.add(tablero);

    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 6, 16), m.negroMateMat);
    volante.position.set(-0.40, 0.74, 0.18);
    volante.rotation.x = 0.6;
    g.add(volante);

    // 4. Motor central con tapas doradas bajo vidrio
    const motor = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.20, 0.60), m.negroMateMat);
    motor.position.set(0, 0.66, -1.35);
    g.add(motor);

    [-0.20, 0.20].forEach((ax) => {
      const tapaOro = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.06, 0.50), oro);
      tapaOro.position.set(ax, 0.76, -1.35);
      g.add(tapaOro);
    });

    const tapaMotor = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.03, 0.78), m.vidrioMat);
    tapaMotor.position.set(0, 0.80, -1.35);
    g.add(tapaMotor);

    [-0.22, 0, 0.22].forEach((ax) => {
      const rejilla = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.015, 0.70), carbono);
      rejilla.position.set(ax, 0.82, -1.35);
      g.add(rejilla);
    });

    // 5. S-Duct más grande + splitter carbono con labio dorado
    const sduct = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.02, 0.65), carbono);
    sduct.position.set(0, 0.69, 1.45);
    g.add(sduct);

    const tomaDel = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.14, 0.08), m.negroMateMat);
    tomaDel.position.set(0, 0.25, 2.47);
    g.add(tomaDel);

    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.03, 0.30), carbono);
    splitter.position.set(0, 0.10, 2.39);
    g.add(splitter);

    const labioOro = new THREE.Mesh(new THREE.BoxGeometry(W, 0.012, 0.04), oro);
    labioOro.position.set(0, 0.12, 2.54);
    g.add(labioOro);

    const faldon = new THREE.Mesh(new THREE.BoxGeometry(W + 0.04, 0.05, 1.90), carbono);
    faldon.position.set(0, 0.12, 0);
    g.add(faldon);

    const spoiler = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.025, 0.20), carbono);
    spoiler.position.set(0, 0.82, -2.32);
    spoiler.rotation.x = 0.10;
    g.add(spoiler);

    [-0.50, 0.50].forEach((ax) => {
      const soporte = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.10, 0.14), oro);
      soporte.position.set(ax, 0.75, -2.32);
      g.add(soporte);
    });

    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.18, 0.20), carbono);
    difusor.position.set(0, 0.21, -2.42);
    g.add(difusor);

    [-0.35, 0, 0.35].forEach((ax) => {
      const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.14, 0.22), oro);
      aleta.position.set(ax, 0.19, -2.46);
      g.add(aleta);
    });

    // 6. Faros redondos con anillo LED, escudo dorado Aurelion genérico
    const escudo = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.16, 0.01), oro);
    escudo.position.set(0, 0.58, 2.51);
    escudo.rotation.x = -0.30;
    g.add(escudo);

    const geoFaroRedondo = new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12);
    const geoAnillo = new THREE.TorusGeometry(0.11, 0.008, 6, 16);
    [-1, 1].forEach((lado) => {
      const carcasa = new THREE.Mesh(geoFaroRedondo, m.negroBrilloMat);
      carcasa.rotation.x = Math.PI / 2;
      carcasa.position.set(lado * 0.63, 0.55, 2.47);
      g.add(carcasa);

      const faro = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.065, 12), m.faroDelMat);
      faro.rotation.x = Math.PI / 2;
      faro.position.set(lado * 0.63, 0.55, 2.48);
      g.add(faro);

      const anillo = new THREE.Mesh(geoAnillo, m.faroDelMat);
      anillo.position.set(lado * 0.63, 0.55, 2.51);
      g.add(anillo);

      // Toma lateral grande + cuchilla carbono con borde dorado
      const tomaLat = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.32, 0.75), m.negroMateMat);
      tomaLat.position.set(lado * (W * 0.5 + 0.01), 0.50, -0.25);
      g.add(tomaLat);

      const cuchilla = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.34, 0.06), carbono);
      cuchilla.position.set(lado * (W * 0.5 + 0.01), 0.50, 0.12);
      g.add(cuchilla);

      const filoOro = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.015, 2.20), oro);
      filoOro.position.set(lado * (W * 0.5 + 0.012), 0.60, 0);
      g.add(filoOro);
    });

    // 7. Trasera: faros dobles redondos con aro dorado + escape triple central
    const geoTrasRedondo = new THREE.CylinderGeometry(0.07, 0.07, 0.05, 12);
    const geoAroOro = new THREE.CylinderGeometry(0.082, 0.082, 0.03, 12);
    [-1, 1].forEach((lado) => {
      [0.56, 0.78].forEach((ax) => {
        const aro = new THREE.Mesh(geoAroOro, oro);
        aro.rotation.x = Math.PI / 2;
        aro.position.set(lado * ax, 0.62, -2.43);
        g.add(aro);

        const luz = new THREE.Mesh(geoTrasRedondo, m.faroTrasMat);
        luz.rotation.x = Math.PI / 2;
        luz.position.set(lado * ax, 0.62, -2.44);
        g.add(luz);
      });
    });

    [-0.12, 0, 0.12].forEach((ax) => {
      const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.14, 12), oro);
      escape.rotation.x = Math.PI / 2;
      escape.position.set(ax, 0.30, -2.48);
      g.add(escape);
    });

    // 8. Espejos carbono con punta dorada
    C.agregarEspejos(g, W * 0.48, 0.82, 0.45, carbono);

    // 9. Ruedas 5 rayos estrella negras + calipers dorados
    const xRueda = W * 0.5 - 0.16;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.28, lado: pos.lado,
        rayos: 5, colorLlanta: 0x111111, colorCaliper: 0xd8b36a
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 4.78);
    return g;
  }

  C.registrar({
    codigo: 'A11',
    categoria: 'autos',
    archivo: 'autos/auto11.js',
    nombre: 'Aurelion Eclisse',
    subtitulo: 'Hyper Berlinetta redondeada · Rojo magma y oro',
    largo: 4.78,
    ancho: 2.05,
    alto: 1.16,
    crear: crearAuto11
  });
})();
