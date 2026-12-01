// autos/auto8.js — Valtorre Imperiale (Hyper GT insignia Verde esmeralda y oro champagne, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto8() {
    const g = new THREE.Group();
    const m = C.materiales();

    // Verde esmeralda profundo con laca bicapa, se diferencia del azul medianoche del A7
    const pintura = C.crearPintura(0x06231c, 0.78, 0.14);
    const oro = new THREE.MeshStandardMaterial({
      color: 0xd8b36a, metalness: 0.9, roughness: 0.24
    });
    const carbono = new THREE.MeshStandardMaterial({
      color: 0x0e0e10, metalness: 0.6, roughness: 0.35
    });
    const cuero = new THREE.MeshStandardMaterial({
      color: 0x3a2413, metalness: 0.05, roughness: 0.75
    });

    const W = 2.02;
    const ejeZ = 1.52;
    const rRueda = 0.36;
    const ySill = 0.18;
    const yArch = 0.36;
    const rArch = 0.45;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería: más larga y baja que el A7, trompa más afilada, cola más tensa
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.45, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.45, ySill);
    bodyShape.quadraticCurveTo(2.58, 0.24, 2.54, 0.44);
    bodyShape.quadraticCurveTo(2.48, 0.62, 2.02, 0.72);
    bodyShape.quadraticCurveTo(1.35, 0.82, 0.80, 0.84);
    bodyShape.lineTo(-1.05, 0.88);
    bodyShape.quadraticCurveTo(-1.85, 0.94, -2.32, 0.84);
    bodyShape.quadraticCurveTo(-2.50, 0.74, -2.48, 0.40);
    bodyShape.quadraticCurveTo(-2.47, 0.22, -2.45, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.10, 0.032, 16), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Chasis interior oscuro
    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.40, 4.20), m.negroMateMat);
    chasis.position.set(0, 0.42, 0);
    g.add(chasis);

    // 2. Interior visible por el vidrio: asientos, tablero y volante, todo low-poly
    [-0.42, 0.42].forEach((ax) => {
      const baseAsiento = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.52), cuero);
      baseAsiento.position.set(ax, 0.58, -0.42);
      g.add(baseAsiento);

      const respaldo = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.58, 0.10), cuero);
      respaldo.position.set(ax, 0.88, -0.72);
      respaldo.rotation.x = -0.12;
      g.add(respaldo);

      const apoyaCabeza = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.14, 0.08), cuero);
      apoyaCabeza.position.set(ax, 1.20, -0.76);
      g.add(apoyaCabeza);
    });

    const tablero = new THREE.Mesh(new THREE.BoxGeometry(1.32, 0.16, 0.28), m.negroMateMat);
    tablero.position.set(0, 0.80, 0.52);
    g.add(tablero);

    const volanteCol = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.30, 8), m.negroMateMat);
    volanteCol.position.set(-0.42, 0.78, 0.32);
    volanteCol.rotation.x = 0.9;
    g.add(volanteCol);

    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 6, 16), m.negroMateMat);
    volante.position.set(-0.42, 0.86, 0.22);
    volante.rotation.x = 0.6;
    g.add(volante);

    // 3. Cabina fastback + techo en carbono (no del color de la carrocería, eso lo hace insignia)
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.55, 0.86);
    glassShape.lineTo(0.98, 0.84);
    glassShape.quadraticCurveTo(0.60, 1.10, 0.18, 1.26);
    glassShape.quadraticCurveTo(-0.55, 1.33, -0.98, 1.22);
    glassShape.quadraticCurveTo(-1.32, 1.08, -1.55, 0.86);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.74, 0.10, 0.028, 14), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.95, 1.21);
    roofShape.quadraticCurveTo(-0.50, 1.35, 0.17, 1.27);
    roofShape.lineTo(0.15, 1.30);
    roofShape.quadraticCurveTo(-0.50, 1.39, -0.98, 1.25);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.64, 0.05, 0.015, 12), carbono);
    techo.castShadow = true;
    g.add(techo);

    // Toma de aire del capó en carbono
    const tomaCapo = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.02, 0.45), carbono);
    tomaCapo.position.set(0, 0.87, 1.45);
    g.add(tomaCapo);

    const nervioCapo = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.012, 1.15), oro);
    nervioCapo.position.set(0, 0.88, 1.55);
    g.add(nervioCapo);

    // Insignia dorada sobre el capó
    const insigniaCapo = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.012, 0.16), oro);
    insigniaCapo.position.set(0, 0.88, 2.08);
    g.add(insigniaCapo);

    // 4. Aero carbono + labio dorado doble
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W + 0.04, 0.035, 0.36), carbono);
    splitter.position.set(0, 0.14, 2.38);
    g.add(splitter);

    const labio = new THREE.Mesh(new THREE.BoxGeometry(W, 0.012, 0.05), oro);
    labio.position.set(0, 0.16, 2.56);
    g.add(labio);

    const faldon = new THREE.Mesh(new THREE.BoxGeometry(W + 0.06, 0.06, 2.00), carbono);
    faldon.position.set(0, 0.17, 0);
    g.add(faldon);

    // Alerón activo: ala en carbono + soportes + base dorada
    const ala = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.035, 0.32), carbono);
    ala.position.set(0, 1.02, -2.38);
    ala.rotation.x = -0.08;
    ala.castShadow = true;
    g.add(ala);

    [-0.55, 0.55].forEach((ax) => {
      const soporte = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.16, 0.18), carbono);
      soporte.position.set(ax, 0.92, -2.38);
      g.add(soporte);
    });

    const baseAla = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.02, 0.10), oro);
    baseAla.position.set(0, 0.86, -2.38);
    g.add(baseAla);

    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.70, 0.20, 0.22), carbono);
    difusor.position.set(0, 0.26, -2.44);
    g.add(difusor);

    [-0.40, 0, 0.40].forEach((ax) => {
      const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.16, 0.24), m.negroMateMat);
      aleta.position.set(ax, 0.24, -2.48);
      g.add(aleta);
    });

    // 5. Firma Valtorre: parrilla vertical con marco dorado y barras verticales
    const parrilla = new THREE.Mesh(new THREE.BoxGeometry(0.58, 0.22, 0.07), m.negroMateMat);
    parrilla.position.set(0, 0.45, 2.53);
    g.add(parrilla);

    [-0.18, 0, 0.18].forEach((ax) => {
      const barra = new THREE.Mesh(new THREE.BoxGeometry(0.015, 0.20, 0.075), oro);
      barra.position.set(ax, 0.45, 2.53);
      g.add(barra);
    });

    const marcoSup = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.025, 0.075), oro);
    marcoSup.position.set(0, 0.57, 2.53);
    g.add(marcoSup);

    const marcoInf = new THREE.Mesh(new THREE.BoxGeometry(0.64, 0.025, 0.075), oro);
    marcoInf.position.set(0, 0.33, 2.53);
    g.add(marcoInf);

    // 6. Laterales, faros Matrix, trasera y escapes cuádruples
    [-1, 1].forEach((lado) => {
      // Línea dorada continua entre ruedas, más larga que en el A7
      const linea = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.022, 2.10), oro);
      linea.position.set(lado * (W * 0.5 + 0.012), 0.62, 0);
      g.add(linea);

      // Branquia lateral en carbono con borde dorado
      const branquia = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.38), carbono);
      branquia.position.set(lado * (W * 0.5 + 0.01), 0.58, 0.95);
      g.add(branquia);

      // Manija enrasada dorada
      const manija = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.025, 0.22), oro);
      manija.position.set(lado * (W * 0.5 + 0.012), 0.74, -0.05);
      g.add(manija);

      // Toma de aire trasera antes de la rueda trasera
      const tomaLat = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.16, 0.42), m.negroMateMat);
      tomaLat.position.set(lado * (W * 0.5 + 0.01), 0.38, -1.05);
      g.add(tomaLat);

      // Faro Matrix: carcasa + tira principal + 2 puntos LED
      const carcasaFaro = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.07, 0.12), m.negroBrilloMat);
      carcasaFaro.position.set(lado * 0.68, 0.64, 2.42);
      carcasaFaro.rotation.x = 0.5;
      carcasaFaro.rotation.y = lado * -0.2;
      g.add(carcasaFaro);

      const ledFaro = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.03, 0.13), m.faroDelMat);
      ledFaro.position.set(lado * 0.68, 0.655, 2.425);
      ledFaro.rotation.x = 0.5;
      ledFaro.rotation.y = lado * -0.2;
      g.add(ledFaro);

      [0.56, 0.80].forEach((ax) => {
        const punto = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.035, 0.10), m.faroDelMat);
        punto.position.set(lado * ax, 0.60, 2.44);
        punto.rotation.x = 0.5;
        punto.rotation.y = lado * -0.2;
        g.add(punto);
      });

      // Escapes cuádruples con punta dorada
      [-0.52, -0.34].forEach((ax) => {
        const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.12, 12), oro);
        escape.rotation.x = Math.PI / 2;
        escape.position.set(lado * Math.abs(ax), 0.28, -2.50);
        g.add(escape);
      });
    });

    // Trasera: cavidad negra + barra LED continua + placa dorada
    const cavidadTras = new THREE.Mesh(new THREE.BoxGeometry(1.74, 0.20, 0.07), m.negroMateMat);
    cavidadTras.position.set(0, 0.62, -2.49);
    g.add(cavidadTras);

    const barraLEDTras = new THREE.Mesh(new THREE.BoxGeometry(1.76, 0.04, 0.08), m.faroTrasMat);
    barraLEDTras.position.set(0, 0.74, -2.51);
    g.add(barraLEDTras);

    const placaTras = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.01), oro);
    placaTras.position.set(0, 0.52, -2.53);
    g.add(placaTras);

    // 7. Espejos en carbono
    C.agregarEspejos(g, W * 0.48, 0.92, 0.45, carbono);

    // 8. Ruedas de 12 rayos negras satinadas + calipers oro champagne
    const xRueda = W * 0.5 - 0.15;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.28, lado: pos.lado,
        rayos: 12, colorLlanta: 0x1c1e22, colorCaliper: 0xd8b36a
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 5.06);
    return g;
  }

  C.registrar({
    codigo: 'A8',
    categoria: 'autos',
    archivo: 'autos/auto8.js',
    nombre: 'Valtorre Imperiale',
    subtitulo: 'Hyper GT insignia · Verde esmeralda y oro champagne',
    largo: 5.06,
    ancho: 2.02,
    alto: 1.38,
    crear: crearAuto8
  });
})();
