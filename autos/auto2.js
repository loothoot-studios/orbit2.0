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

    // 1. Carrocería deportiva en cuña con pasarruedas esculpidos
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

    // Chasis interior oscuro
    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.44, 3.88), m.negroMateMat);
    chasis.position.set(0, 0.45, 0);
    g.add(chasis);

    // Escultura de capot + entrada de aire
    const capotBulge = new THREE.Mesh(new THREE.BoxGeometry(0.92, 0.035, 0.95), pintura);
    capotBulge.position.set(0, 0.815, 1.38);
    capotBulge.rotation.x = 0.105;
    g.add(capotBulge);

    const tomaCapot = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.025, 0.24), m.negroMateMat);
    tomaCapot.position.set(0, 0.835, 1.24);
    tomaCapot.rotation.x = 0.105;
    g.add(tomaCapot);

    // 2. Paquete aerodinámico inferior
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

    // 3. Cabina fastback + techo negro brillo
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.56, 0.84);
    glassShape.lineTo(0.94, 0.81);
    glassShape.lineTo(0.24, 1.25);
    glassShape.quadraticCurveTo(-0.34, 1.30, -0.88, 1.21);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.74, 0.10, 0.03, 14), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.84, 1.19);
    roofShape.quadraticCurveTo(-0.28, 1.31, 0.26, 1.23);
    roofShape.lineTo(0.24, 1.28);
    roofShape.quadraticCurveTo(-0.28, 1.35, -0.82, 1.24);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.67, 0.05, 0.015, 12), m.negroBrilloMat);
    techo.castShadow = true;
    g.add(techo);

    [-1, 1].forEach((lado) => {
      const pilarB = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.36, 0.09), m.negroBrilloMat);
      pilarB.position.set(lado * (W * 0.365), 1.04, -0.18);
      pilarB.rotation.z = lado * 0.22;
      g.add(pilarB);

      const tomaLat = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.28, 0.42), m.negroMateMat);
      tomaLat.position.set(lado * (W * 0.495), 0.54, -0.52);
      g.add(tomaLat);

      const aletaLat = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.026, 0.36), pinturaOscura);
      aletaLat.position.set(lado * (W * 0.50), 0.54, -0.52);
      g.add(aletaLat);

      const manija = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.025, 0.14), m.negroBrilloMat);
      manija.position.set(lado * (W * 0.502), 0.74, -0.02);
      g.add(manija);
    });

    // 4. Alerón trasero GT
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

    // 5. Frente, ópticas y escapes
    const parrilla = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.22, 0.08), m.negroMateMat);
    parrilla.position.set(0, 0.36, 2.26);
    g.add(parrilla);

    const barraParrilla = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.028, 0.09), m.negroBrilloMat);
    barraParrilla.position.set(0, 0.37, 2.265);
    g.add(barraParrilla);

    const emblema = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.038, 0.03), m.cromoMat);
    emblema.position.set(0, 0.56, 2.24);
    g.add(emblema);

    const panelTras = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.14, 0.06), m.negroBrilloMat);
    panelTras.position.set(0, 0.74, -2.25);
    g.add(panelTras);

    const barraTras = new THREE.Mesh(new THREE.BoxGeometry(1.66, 0.045, 0.075), m.faroTrasMat);
    barraTras.position.set(0, 0.74, -2.255);
    g.add(barraTras);

    [-1, 1].forEach((lado) => {
      const tomaF = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.18, 0.08), m.negroMateMat);
      tomaF.position.set(lado * 0.74, 0.36, 2.21);
      tomaF.rotation.y = lado * -0.24;
      g.add(tomaF);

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

      [0.54, 0.67].forEach((ex) => {
        const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.15, 14), m.cromoMat);
        tubo.rotation.x = Math.PI / 2;
        tubo.position.set(lado * ex, 0.27, -2.28);
        g.add(tubo);
      });
    });

    // 6. Espejos
    C.agregarEspejos(g, W * 0.44, 0.88, 0.46, m.negroBrilloMat);

    // 7. Ruedas deportivas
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
