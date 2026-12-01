// autos/auto9.js — Valtorre Majestad (Sedán de lujo insignia Negro ónix y plata champagne, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto9() {
    const g = new THREE.Group();
    const m = C.materiales();

    // Dos tonos de lujo: negro ónix abajo, plata champagne arriba
    const pintura = C.crearPintura(0x0a0a0c, 0.70, 0.18);
    const plata = C.crearPintura(0xd8d2c0, 0.75, 0.22);
    const oro = new THREE.MeshStandardMaterial({
      color: 0xd8b36a, metalness: 0.9, roughness: 0.24
    });
    const cueroCrema = new THREE.MeshStandardMaterial({
      color: 0xe8ddc8, metalness: 0.05, roughness: 0.75
    });
    const madera = new THREE.MeshStandardMaterial({
      color: 0x4a2c14, metalness: 0.10, roughness: 0.55
    });
    const blancoPared = new THREE.MeshStandardMaterial({
      color: 0xf2f0ea, metalness: 0.0, roughness: 0.60
    });

    const W = 2.05;
    const ejeZ = 1.85;
    const rRueda = 0.365;
    const ySill = 0.22;
    const yArch = 0.38;
    const rArch = 0.47;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería: larga, alta, recta e imponente. Nada deportivo, todo señorial
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.90, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.90, ySill);
    bodyShape.lineTo(2.92, 0.88);
    bodyShape.quadraticCurveTo(2.92, 1.04, 2.72, 1.06);
    bodyShape.lineTo(1.15, 1.09);
    bodyShape.quadraticCurveTo(0.85, 1.11, 0.55, 1.09);
    bodyShape.lineTo(-1.15, 1.11);
    bodyShape.quadraticCurveTo(-2.35, 1.11, -2.72, 1.03);
    bodyShape.quadraticCurveTo(-2.90, 0.96, -2.90, 0.60);
    bodyShape.lineTo(-2.90, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.10, 0.032, 12), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.42, 5.20), m.negroMateMat);
    chasis.position.set(0, 0.44, 0);
    g.add(chasis);

    // 2. Interior de lujo: 4 butacas crema, madera y consola trasera
    const posAsientos = [
      { x: -0.45, z: 0.35 }, { x: 0.45, z: 0.35 },
      { x: -0.45, z: -1.10 }, { x: 0.45, z: -1.10 }
    ];
    posAsientos.forEach((p) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.12, 0.55), cueroCrema);
      base.position.set(p.x, 0.62, p.z);
      g.add(base);

      const respaldo = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.62, 0.10), cueroCrema);
      respaldo.position.set(p.x, 0.95, p.z - 0.30);
      respaldo.rotation.x = -0.08;
      g.add(respaldo);

      const apoya = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.14, 0.08), cueroCrema);
      apoya.position.set(p.x, 1.30, p.z - 0.32);
      g.add(apoya);
    });

    const tablero = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.16, 0.30), madera);
    tablero.position.set(0, 0.98, 0.78);
    g.add(tablero);

    const consolaTras = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.14, 0.55), madera);
    consolaTras.position.set(0, 0.68, -1.10);
    g.add(consolaTras);

    const volanteCol = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.30, 8), m.negroMateMat);
    volanteCol.position.set(-0.45, 0.94, 0.58);
    volanteCol.rotation.x = 0.9;
    g.add(volanteCol);

    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.018, 6, 16), m.negroMateMat);
    volante.position.set(-0.45, 1.02, 0.48);
    volante.rotation.x = 0.6;
    g.add(volante);

    // 3. Cabina alta y vertical + techo en plata champagne, dos tonos real
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-2.00, 1.09);
    glassShape.lineTo(0.75, 1.09);
    glassShape.quadraticCurveTo(0.62, 1.42, 0.30, 1.54);
    glassShape.lineTo(-1.45, 1.57);
    glassShape.quadraticCurveTo(-1.80, 1.55, -2.00, 1.09);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.86, 0.10, 0.028, 12), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    const roofShape = new THREE.Shape();
    roofShape.moveTo(-1.45, 1.56);
    roofShape.quadraticCurveTo(-0.55, 1.62, 0.30, 1.55);
    roofShape.lineTo(0.28, 1.58);
    roofShape.quadraticCurveTo(-0.55, 1.66, -1.48, 1.60);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.84, 0.05, 0.015, 10), plata);
    techo.castShadow = true;
    g.add(techo);

    // Pilares que dividen las ventanas, como un sedán de lujo de verdad
    [-1, 1].forEach((lado) => {
      const pilarB = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.44, 0.10), m.negroBrilloMat);
      pilarB.position.set(lado * (W * 0.43), 1.32, -0.15);
      g.add(pilarB);

      const pilarC = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.44, 0.16), m.negroBrilloMat);
      pilarC.position.set(lado * (W * 0.43), 1.32, -1.55);
      g.add(pilarC);
    });

    // 4. Parrilla vertical imponente, genérica, sin logo de marca
    const parrilla = new THREE.Mesh(new THREE.BoxGeometry(0.88, 0.68, 0.08), m.negroMateMat);
    parrilla.position.set(0, 0.68, 2.94);
    g.add(parrilla);

    // Marco cromado de la parrilla, 4 piezas reutilizadas
    const marcoParrillaSup = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.03, 0.09), m.cromoMat);
    marcoParrillaSup.position.set(0, 1.03, 2.94);
    g.add(marcoParrillaSup);

    const marcoParrillaInf = new THREE.Mesh(new THREE.BoxGeometry(0.94, 0.03, 0.09), m.cromoMat);
    marcoParrillaInf.position.set(0, 0.33, 2.94);
    g.add(marcoParrillaInf);

    [-0.45, 0.45].forEach((ax) => {
      const marcoLat = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.72, 0.09), m.cromoMat);
      marcoLat.position.set(ax, 0.68, 2.94);
      g.add(marcoLat);
    });

    // Barras verticales cromadas, una sola geometría reutilizada para no gastar draw calls
    const geoBarra = new THREE.BoxGeometry(0.035, 0.62, 0.02);
    [-0.32, -0.16, 0, 0.16, 0.32].forEach((ax) => {
      const barra = new THREE.Mesh(geoBarra, m.cromoMat);
      barra.position.set(ax, 0.68, 2.99);
      g.add(barra);
    });

    // 5. Emblema de proa abstracto, no es una figura alada, es una escultura genérica
    const baseEmblema = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.06, 0.02, 12), m.cromoMat);
    baseEmblema.position.set(0, 1.08, 2.78);
    g.add(baseEmblema);

    const talloEmblema = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.018, 0.20, 8), m.cromoMat);
    talloEmblema.position.set(0, 1.19, 2.78);
    g.add(talloEmblema);

    const puntaEmblema = new THREE.Mesh(new THREE.SphereGeometry(0.03, 10, 8), m.cromoMat);
    puntaEmblema.position.set(0, 1.31, 2.78);
    g.add(puntaEmblema);

    // 6. Faros rectangulares con marco cromado, nada de tira LED deportiva
    [-1, 1].forEach((lado) => {
      const marcoFaro = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.20, 0.06), m.cromoMat);
      marcoFaro.position.set(lado * 0.78, 0.82, 2.92);
      g.add(marcoFaro);

      const faro = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.14, 0.07), m.faroDelMat);
      faro.position.set(lado * 0.78, 0.82, 2.93);
      g.add(faro);

      const puntoFaro = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.08, 0.07), m.faroDelMat);
      puntoFaro.position.set(lado * 0.78, 0.82, 2.94);
      g.add(puntoFaro);
    });

    // 7. Laterales: coachline dorada, moldura cromada y puertas tipo coach
    [-1, 1].forEach((lado) => {
      const coachline = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.015, 5.20), oro);
      coachline.position.set(lado * (W * 0.5 + 0.008), 0.96, 0);
      g.add(coachline);

      const moldura = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.06, 5.10), m.cromoMat);
      moldura.position.set(lado * (W * 0.5 + 0.008), 0.34, 0);
      g.add(moldura);

      // Junta de puerta delantera y trasera, se ve la división de puertas suicidas
      const juntaDel = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.68, 0.015), m.negroMateMat);
      juntaDel.position.set(lado * (W * 0.5 + 0.008), 0.72, 0.55);
      g.add(juntaDel);

      const juntaTras = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.68, 0.015), m.negroMateMat);
      juntaTras.position.set(lado * (W * 0.5 + 0.008), 0.72, -0.85);
      g.add(juntaTras);

      // Manijas enfrentadas, típico de puerta coach: la delantera atrás, la trasera adelante
      const manijaDel = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.24), m.cromoMat);
      manijaDel.position.set(lado * (W * 0.5 + 0.015), 0.82, 0.45);
      g.add(manijaDel);

      const manijaTras = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.24), m.cromoMat);
      manijaTras.position.set(lado * (W * 0.5 + 0.015), 0.82, -0.75);
      g.add(manijaTras);
    });

    // 8. Paragolpes cromados delantero y trasero, no difusor deportivo
    const paragolpeDel = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.10, 0.12), m.cromoMat);
    paragolpeDel.position.set(0, 0.32, 2.94);
    g.add(paragolpeDel);

    const paragolpeTras = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.10, 0.12), m.cromoMat);
    paragolpeTras.position.set(0, 0.32, -2.94);
    g.add(paragolpeTras);

    // Trasera vertical: luces rectangulares verticales + placa cromada
    [-1, 1].forEach((lado) => {
      const marcoTras = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.36, 0.06), m.cromoMat);
      marcoTras.position.set(lado * 0.82, 0.78, -2.94);
      g.add(marcoTras);

      const luzTras = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.30, 0.07), m.faroTrasMat);
      luzTras.position.set(lado * 0.82, 0.78, -2.95);
      g.add(luzTras);
    });

    const placaTras = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.10, 0.02), m.cromoMat);
    placaTras.position.set(0, 0.52, -2.95);
    g.add(placaTras);

    // Escape discreto escondido, no deportivo
    const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.10, 10), m.cromoMat);
    escape.rotation.x = Math.PI / 2;
    escape.position.set(0.55, 0.24, -2.96);
    g.add(escape);

    // 9. Espejos grandes cromados
    C.agregarEspejos(g, W * 0.50, 1.02, 0.55, m.cromoMat);

    // 10. Ruedas grandes con banda blanca y tapacubo cromado, estilo limusina clásica
    const xRueda = W * 0.5 - 0.18;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.26, lado: pos.lado,
        rayos: 12, colorLlanta: 0xd8d8d8, colorCaliper: 0x111111
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);

      // Banda blanca, un toroide barato que lo hace ver premium al instante
      const banda = new THREE.Mesh(new THREE.TorusGeometry(rRueda - 0.03, 0.012, 6, 24), blancoPared);
      banda.position.set(pos.x, rRueda, pos.z);
      banda.rotation.y = Math.PI / 2;
      g.add(banda);
    });

    C.agregarSombraContacto(g, W, 5.80);
    return g;
  }

  C.registrar({
    codigo: 'A9',
    categoria: 'autos',
    archivo: 'autos/auto9.js',
    nombre: 'Valtorre Majestad',
    subtitulo: 'Sedán de lujo insignia · Negro ónix y plata champagne',
    largo: 5.80,
    ancho: 2.05,
    alto: 1.62,
    crear: crearAuto9
  });
})();
