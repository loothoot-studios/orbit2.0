// autos/auto5.js — Hyperion W16 (Hiperdeportivo Naranja y Negro, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto5() {
    const g = new THREE.Group();
    const m = C.materiales();

    // Naranja metálico vibrante con laca bicapa
    const pintura = C.crearPintura(0xf95700, 0.64, 0.18);
    const acentoNaranja = new THREE.MeshStandardMaterial({
      color: 0xff6200, metalness: 0.45, roughness: 0.25
    });

    const W = 2.04;
    const ejeZ = 1.36;
    const rRueda = 0.345;
    const ySill = 0.19;
    const yArch = 0.345;
    const rArch = 0.43;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería principal baja, ancha y aerodinámica
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.14, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.14, ySill);
    bodyShape.quadraticCurveTo(2.29, 0.24, 2.27, 0.44);
    bodyShape.quadraticCurveTo(2.18, 0.65, 1.72, 0.75);
    bodyShape.quadraticCurveTo(1.24, 0.84, 0.78, 0.81);
    bodyShape.lineTo(-0.56, 0.85);
    bodyShape.quadraticCurveTo(-1.32, 0.96, -2.14, 0.89);
    bodyShape.quadraticCurveTo(-2.28, 0.80, -2.26, 0.42);
    bodyShape.quadraticCurveTo(-2.25, 0.22, -2.14, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.10, 0.032, 16), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Chasis interior oscuro (cierra los huecos internos detrás de las ruedas)
    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.42, 3.96), m.negroMateMat);
    chasis.position.set(0, 0.44, 0);
    g.add(chasis);

    // 2. Paquete aerodinámico inferior en negro brillo (splitter, faldones y difusor)
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.038, 0.36), m.negroBrilloMat);
    splitter.position.set(0, 0.155, 2.15);
    g.add(splitter);

    const faldon = new THREE.Mesh(new THREE.BoxGeometry(W + 0.04, 0.055, 1.82), m.negroBrilloMat);
    faldon.position.set(0, 0.175, 0);
    g.add(faldon);

    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.22, 0.22), m.negroBrilloMat);
    difusor.position.set(0, 0.26, -2.20);
    g.add(difusor);

    [-0.58, -0.28, 0, 0.28, 0.58].forEach((ax) => {
      const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.18, 0.25), m.negroMateMat);
      aleta.position.set(ax, 0.24, -2.23);
      g.add(aleta);
    });

    // 3. Cabina hiperdeportiva en lágrima + techo negro brillo + aleta dorsal central
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.42, 0.84);
    glassShape.lineTo(0.90, 0.78);
    glassShape.lineTo(0.18, 1.18);
    glassShape.quadraticCurveTo(-0.36, 1.23, -0.84, 1.15);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.72, 0.10, 0.028, 14), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    // Techo negro brillo
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.82, 1.13);
    roofShape.quadraticCurveTo(-0.28, 1.24, 0.20, 1.16);
    roofShape.lineTo(0.18, 1.21);
    roofShape.quadraticCurveTo(-0.28, 1.28, -0.80, 1.18);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.62, 0.05, 0.015, 12), m.negroBrilloMat);
    techo.castShadow = true;
    g.add(techo);

    // Cubierta trasera del motor W16 (panel negro con rejillas de ventilación)
    const cubiertaMotor = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.05, 1.05), m.negroBrilloMat);
    cubiertaMotor.position.set(0, 0.94, -1.46);
    cubiertaMotor.rotation.x = -0.08;
    g.add(cubiertaMotor);

    // Aleta dorsal central que recorre techo y motor
    const aletaCentral = new THREE.Mesh(new THREE.BoxGeometry(0.032, 0.09, 1.86), m.negroBrilloMat);
    aletaCentral.position.set(0, 1.09, -0.92);
    aletaCentral.rotation.x = -0.15;
    g.add(aletaCentral);

    // Rejillas de ventilación del motor
    [-1.18, -1.36, -1.54, -1.72].forEach((rz) => {
      const rejilla = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.018, 0.06), m.negroMateMat);
      rejilla.position.set(0, 0.965 - (rz + 1.18) * 0.08, rz);
      g.add(rejilla);
    });

    // 4. Firma lateral: arco negro estilo hiperdeportivo + tomas profundas
    [-1, 1].forEach((lado) => {
      // Arco curvo negro que enmarca la cabina y la toma lateral
      const arcoLat = new THREE.Mesh(
        new THREE.TorusGeometry(0.46, 0.026, 8, 22, Math.PI * 1.18),
        m.negroBrilloMat
      );
      arcoLat.rotation.y = Math.PI / 2;
      arcoLat.rotation.x = -Math.PI * 0.56;
      arcoLat.position.set(lado * (W * 0.488), 0.72, -0.22);
      g.add(arcoLat);

      // Cavidad oscura de toma de aire lateral
      const tomaLat = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.34, 0.46), m.negroMateMat);
      tomaLat.position.set(lado * (W * 0.482), 0.54, -0.44);
      g.add(tomaLat);

      // Aleta divisoria naranja dentro de la toma negra
      const divisorLat = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.022, 0.34), acentoNaranja);
      divisorLat.position.set(lado * (W * 0.486), 0.54, -0.44);
      g.add(divisorLat);

      // Franja negra en el capot (respiradero delantero)
      const ventCapot = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.022, 0.32), m.negroMateMat);
      ventCapot.position.set(lado * 0.44, 0.765, 1.38);
      ventCapot.rotation.x = 0.14;
      g.add(ventCapot);
    });

    // 5. Frente: parrilla central en arco negro, tomas bajas y faros LED cuádruples
    const parrillaArco = new THREE.Mesh(
      new THREE.CylinderGeometry(0.24, 0.22, 0.08, 18),
      m.negroBrilloMat
    );
    parrillaArco.rotation.x = Math.PI / 2;
    parrillaArco.scale.set(1.05, 1.25, 1);
    parrillaArco.position.set(0, 0.38, 2.255);
    g.add(parrillaArco);

    const parrillaMalla = new THREE.Mesh(
      new THREE.CylinderGeometry(0.19, 0.17, 0.09, 16),
      m.negroMateMat
    );
    parrillaMalla.rotation.x = Math.PI / 2;
    parrillaMalla.scale.set(1.05, 1.25, 1);
    parrillaMalla.position.set(0, 0.38, 2.26);
    g.add(parrillaMalla);

    // 6. Trasera: cavidad negra completa, barra LED roja fina y alerón activo desplegado
    const cavidadTras = new THREE.Mesh(new THREE.BoxGeometry(1.82, 0.34, 0.08), m.negroMateMat);
    cavidadTras.position.set(0, 0.64, -2.255);
    g.add(cavidadTras);

    const barraLEDTras = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.036, 0.095), m.faroTrasMat);
    barraLEDTras.position.set(0, 0.72, -2.26);
    g.add(barraLEDTras);

    // Alerón trasero activo negro brillo
    const aleron = new THREE.Mesh(new THREE.BoxGeometry(1.64, 0.034, 0.28), m.negroBrilloMat);
    aleron.position.set(0, 1.04, -2.06);
    aleron.rotation.x = 0.11;
    aleron.castShadow = true;
    g.add(aleron);

    [-1, 1].forEach((lado) => {
      // Soportes hidráulicos negros del alerón
      const piston = new THREE.Mesh(new THREE.BoxGeometry(0.036, 0.18, 0.08), m.negroMateMat);
      piston.position.set(lado * 0.44, 0.94, -2.04);
      g.add(piston);

      // Tomas de aire frontales laterales negras
      const tomaF = new THREE.Mesh(new THREE.BoxGeometry(0.54, 0.20, 0.08), m.negroMateMat);
      tomaF.position.set(lado * 0.62, 0.34, 2.21);
      tomaF.rotation.y = lado * -0.18;
      g.add(tomaF);

      const barraTomaF = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.022, 0.09), m.negroBrilloMat);
      barraTomaF.position.set(lado * 0.62, 0.34, 2.215);
      barraTomaF.rotation.y = lado * -0.18;
      g.add(barraTomaF);

      // Carcasa oscura del faro delantero + tira LED fina
      const carcasaFaro = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.085, 0.14), m.negroBrilloMat);
      carcasaFaro.position.set(lado * 0.68, 0.57, 2.13);
      carcasaFaro.rotation.y = lado * -0.22;
      carcasaFaro.rotation.x = 0.12;
      g.add(carcasaFaro);

      const ledFaro = new THREE.Mesh(new THREE.BoxGeometry(0.40, 0.032, 0.15), m.faroDelMat);
      ledFaro.position.set(lado * 0.68, 0.572, 2.136);
      ledFaro.rotation.y = lado * -0.22;
      ledFaro.rotation.x = 0.12;
      g.add(ledFaro);

      // Doble salida de escape rectangular oscura/cromada en el difusor
      const escape = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.075, 0.12), m.negroBrilloMat);
      escape.position.set(lado * 0.36, 0.30, -2.29);
      g.add(escape);

      const bordeEscape = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.045, 0.13), m.cromoMat);
      bordeEscape.position.set(lado * 0.36, 0.30, -2.295);
      g.add(bordeEscape);
    });

    // 7. Espejos aerodinámicos negros
    C.agregarEspejos(g, W * 0.45, 0.86, 0.44, m.negroBrilloMat);

    // 8. Ruedas hiperdeportivas anchas (8 rayos negro grafito + calipers naranjas)
    const xRueda = W * 0.5 - 0.16;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.29, lado: pos.lado,
        rayos: 8, colorLlanta: 0x1e222a, colorCaliper: 0xff5500
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 4.54);
    return g;
  }

  C.registrar({
    codigo: 'A5',
    categoria: 'autos',
    archivo: 'autos/auto5.js',
    nombre: 'Hyperion W16',
    subtitulo: 'Hiperdeportivo · Naranja y negro',
    largo: 4.54,
    ancho: 2.04,
    alto: 1.22,
    crear: crearAuto5
  });
})();
