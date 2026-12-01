// autos/auto7.js — Valtorre Sovrano (Gran turismo premium Azul medianoche y dorado, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto7() {
    const g = new THREE.Group();
    const m = C.materiales();

    // Azul medianoche metálico con laca bicapa
    const pintura = C.crearPintura(0x10182e, 0.72, 0.16);
    const dorado = new THREE.MeshStandardMaterial({
      color: 0xc9a96a, metalness: 0.85, roughness: 0.28
    });

    const W = 1.96;
    const ejeZ = 1.5;
    const rRueda = 0.355;
    const ySill = 0.19;
    const yArch = 0.355;
    const rArch = 0.44;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería: capó largo, cola corta, silueta de gran turismo
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.40, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.40, ySill);
    bodyShape.quadraticCurveTo(2.52, 0.26, 2.50, 0.46);
    bodyShape.quadraticCurveTo(2.42, 0.66, 1.95, 0.76);
    bodyShape.quadraticCurveTo(1.30, 0.86, 0.75, 0.88);
    bodyShape.lineTo(-1.10, 0.92);
    bodyShape.quadraticCurveTo(-1.90, 0.97, -2.35, 0.86);
    bodyShape.quadraticCurveTo(-2.50, 0.78, -2.48, 0.42);
    bodyShape.quadraticCurveTo(-2.47, 0.24, -2.40, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.10, 0.032, 16), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Chasis interior oscuro (cierra los huecos detrás de las ruedas)
    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.42, 4.10), m.negroMateMat);
    chasis.position.set(0, 0.44, 0);
    g.add(chasis);

    // 2. Cabina fastback + techo del color de la carrocería
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.50, 0.90);
    glassShape.lineTo(0.95, 0.88);
    glassShape.quadraticCurveTo(0.55, 1.15, 0.15, 1.30);
    glassShape.quadraticCurveTo(-0.60, 1.36, -1.00, 1.25);
    glassShape.quadraticCurveTo(-1.30, 1.10, -1.50, 0.90);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.74, 0.10, 0.028, 14), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.95, 1.24);
    roofShape.quadraticCurveTo(-0.50, 1.38, 0.17, 1.30);
    roofShape.lineTo(0.15, 1.33);
    roofShape.quadraticCurveTo(-0.50, 1.42, -0.98, 1.28);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.64, 0.05, 0.015, 12), pintura);
    techo.castShadow = true;
    g.add(techo);

    // Pestaña tipo "ducktail" en la cola
    const ducktail = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.03, 0.20), pintura);
    ducktail.position.set(0, 0.94, -2.28);
    ducktail.rotation.x = 0.15;
    g.add(ducktail);

    // 3. Paquete inferior negro brillo + labio dorado
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.035, 0.34), m.negroBrilloMat);
    splitter.position.set(0, 0.15, 2.36);
    g.add(splitter);

    const labio = new THREE.Mesh(new THREE.BoxGeometry(W, 0.012, 0.04), dorado);
    labio.position.set(0, 0.17, 2.53);
    g.add(labio);

    const faldon = new THREE.Mesh(new THREE.BoxGeometry(W + 0.04, 0.055, 1.90), m.negroBrilloMat);
    faldon.position.set(0, 0.175, 0);
    g.add(faldon);

    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.20, 0.20), m.negroBrilloMat);
    difusor.position.set(0, 0.26, -2.42);
    g.add(difusor);

    [-0.40, 0, 0.40].forEach((ax) => {
      const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.16, 0.22), m.negroMateMat);
      aleta.position.set(ax, 0.24, -2.46);
      g.add(aleta);
    });

    // 4. Firma Valtorre: parrilla vertical con marco dorado
    const parrilla = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.20, 0.07), m.negroMateMat);
    parrilla.position.set(0, 0.46, 2.50);
    g.add(parrilla);

    const marcoSup = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.025, 0.075), dorado);
    marcoSup.position.set(0, 0.58, 2.50);
    g.add(marcoSup);

    const marcoInf = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.025, 0.075), dorado);
    marcoInf.position.set(0, 0.34, 2.50);
    g.add(marcoInf);

    // 5. Laterales, faros, trasera y escapes
    [-1, 1].forEach((lado) => {
      // Línea lateral dorada entre ruedas
      const linea = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.022, 1.90), dorado);
      linea.position.set(lado * (W * 0.5 + 0.012), 0.62, 0);
      g.add(linea);

      // Faro delantero: carcasa + tira LED
      const carcasaFaro = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.07, 0.12), m.negroBrilloMat);
      carcasaFaro.position.set(lado * 0.68, 0.64, 2.40);
      carcasaFaro.rotation.x = 0.5;
      carcasaFaro.rotation.y = lado * -0.2;
      g.add(carcasaFaro);

      const ledFaro = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.03, 0.13), m.faroDelMat);
      ledFaro.position.set(lado * 0.68, 0.655, 2.405);
      ledFaro.rotation.x = 0.5;
      ledFaro.rotation.y = lado * -0.2;
      g.add(ledFaro);

      // Escape cilíndrico cromado
      const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 12), m.cromoMat);
      escape.rotation.x = Math.PI / 2;
      escape.position.set(lado * 0.40, 0.30, -2.48);
      g.add(escape);
    });

    // Trasera: cavidad negra + barra LED roja continua
    const cavidadTras = new THREE.Mesh(new THREE.BoxGeometry(1.70, 0.20, 0.07), m.negroMateMat);
    cavidadTras.position.set(0, 0.62, -2.47);
    g.add(cavidadTras);

    const barraLEDTras = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.04, 0.08), m.faroTrasMat);
    barraLEDTras.position.set(0, 0.74, -2.49);
    g.add(barraLEDTras);

    // 6. Espejos del color de la carrocería
    C.agregarEspejos(g, W * 0.46, 0.94, 0.52, pintura);

    // 7. Ruedas de 10 rayos plateadas + calipers dorados
    const xRueda = W * 0.5 - 0.16;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.27, lado: pos.lado,
        rayos: 10, colorLlanta: 0xcfd4da, colorCaliper: 0xc9a96a
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 4.98);
    return g;
  }

  C.registrar({
    codigo: 'A7',
    categoria: 'autos',
    archivo: 'autos/auto7.js',
    nombre: 'Valtorre Sovrano',
    subtitulo: 'Gran turismo premium · Azul medianoche y dorado',
    largo: 4.98,
    ancho: 1.96,
    alto: 1.42,
    crear: crearAuto7
  });
})();
