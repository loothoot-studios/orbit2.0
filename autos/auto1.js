// autos/auto1.js — Sedán Ejecutivo (escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto1() {
    const g = new THREE.Group();
    const m = C.materiales();
    const pintura = C.crearPintura(0x163560, 0.76, 0.2);

    const W = 1.84;
    const ejeZ = 1.38;
    const rRueda = 0.34;

    // 1. Carrocería inferior con pasarruedas reales
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.22, 0.28);
    bodyShape.lineTo(-ejeZ - 0.42, 0.28);
    bodyShape.absarc(-ejeZ, 0.32, 0.43, Math.PI + 0.09, -0.09, true);
    bodyShape.lineTo(ejeZ - 0.42, 0.28);
    bodyShape.absarc(ejeZ, 0.32, 0.43, Math.PI + 0.09, -0.09, true);
    bodyShape.lineTo(2.22, 0.28);
    bodyShape.quadraticCurveTo(2.33, 0.32, 2.31, 0.56);
    bodyShape.quadraticCurveTo(2.28, 0.74, 2.04, 0.79);
    bodyShape.lineTo(1.06, 0.90);
    bodyShape.lineTo(-1.44, 0.93);
    bodyShape.lineTo(-2.14, 0.90);
    bodyShape.quadraticCurveTo(-2.31, 0.84, -2.30, 0.52);
    bodyShape.quadraticCurveTo(-2.30, 0.30, -2.22, 0.28);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.09, 0.045), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Chasis inferior oscuro (tapa los pasarruedas por dentro)
    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.24, 0.42, 3.92), m.negroMateMat);
    chasis.position.set(0, 0.46, 0);
    g.add(chasis);

    // Zócalos inferiores oscuros
    const zocalo = new THREE.Mesh(new THREE.BoxGeometry(W - 0.08, 0.07, 1.88), m.negroMateMat);
    zocalo.position.set(0, 0.24, 0);
    g.add(zocalo);

    // 2. Cabina vidriada (volumen único brillante)
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.54, 0.86);
    glassShape.lineTo(1.04, 0.86);
    glassShape.lineTo(0.42, 1.40);
    glassShape.quadraticCurveTo(-0.22, 1.45, -0.92, 1.40);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.79, 0.09, 0.035), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    // Techo pintado sobre el cristal
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.96, 1.37);
    roofShape.quadraticCurveTo(-0.22, 1.47, 0.44, 1.37);
    roofShape.lineTo(0.42, 1.42);
    roofShape.quadraticCurveTo(-0.22, 1.50, -0.94, 1.42);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.74, 0.06, 0.015), pintura);
    techo.castShadow = true;
    g.add(techo);

    // Pilares centrales B (negro brillo), moldura cromada y manijas
    [-1, 1].forEach((lado) => {
      const pilarB = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.48, 0.11), m.negroBrilloMat);
      pilarB.position.set(lado * (W * 0.39), 1.15, -0.18);
      pilarB.rotation.z = lado * 0.14;
      g.add(pilarB);

      const moldura = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.028, 2.38), m.cromoMat);
      moldura.position.set(lado * (W * 0.44), 0.90, -0.22);
      g.add(moldura);

      [0.14, -0.68].forEach((mz) => {
        const manija = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.028, 0.15), m.cromoMat);
        manija.position.set(lado * (W * 0.495), 0.80, mz);
        g.add(manija);
      });
    });

    // 3. Frente: parrilla ejecutiva, faros LED y toma baja
    const parrillaMarco = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.26, 0.06), m.cromoMat);
    parrillaMarco.position.set(0, 0.54, 2.33);
    g.add(parrillaMarco);

    const parrillaFondo = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.20, 0.07), m.negroMateMat);
    parrillaFondo.position.set(0, 0.54, 2.335);
    g.add(parrillaFondo);

    const tomaBaja = new THREE.Mesh(new THREE.BoxGeometry(1.42, 0.11, 0.05), m.negroMateMat);
    tomaBaja.position.set(0, 0.31, 2.31);
    g.add(tomaBaja);

    [-1, 1].forEach((lado) => {
      const faro = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.09, 0.12), m.faroDelMat);
      faro.position.set(lado * 0.66, 0.65, 2.26);
      faro.rotation.y = lado * -0.18;
      g.add(faro);

      const opticaTras = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.11, 0.09), m.faroTrasMat);
      opticaTras.position.set(lado * 0.63, 0.74, -2.29);
      g.add(opticaTras);

      const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.12, 12), m.cromoMat);
      escape.rotation.x = Math.PI / 2;
      escape.position.set(lado * 0.58, 0.28, -2.31);
      g.add(escape);
    });

    // Difusor trasero
    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.44, 0.14, 0.08), m.negroMateMat);
    difusor.position.set(0, 0.29, -2.29);
    g.add(difusor);

    // 4. Espejos
    C.agregarEspejos(g, W * 0.44, 0.94, 0.56, pintura);

    // 5. Las 4 ruedas (base exacta en y = 0)
    const xRueda = W * 0.5 - 0.11;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.23, lado: pos.lado,
        rayos: 5, colorLlanta: 0xd0d8e2, colorCaliper: 0x475569
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 4.65);
    return g;
  }

  C.registrar({
    codigo: 'A1',
    categoria: 'autos',
    archivo: 'autos/auto1.js',
    nombre: 'GT-400 Sedán',
    subtitulo: 'Sedán ejecutivo · Azul metálico',
    largo: 4.65,
    ancho: 1.84,
    alto: 1.46,
    crear: crearAuto1
  });
})();
