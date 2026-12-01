// autos/auto12.js — Aurelion Vantara (SUV de lujo insignia Gris grafito y cobre, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto12() {
    const g = new THREE.Group();
    const m = C.materiales();

    // Gris grafito con laca, se ve caro y no compite con el rojo del A10/A11
    const pintura = C.crearPintura(0x1e2428, 0.70, 0.20);
    const carbono = new THREE.MeshStandardMaterial({
      color: 0x0e0e10, metalness: 0.6, roughness: 0.35
    });
    const cobre = new THREE.MeshStandardMaterial({
      color: 0xb87333, metalness: 0.90, roughness: 0.28
    });
    const cuero = new THREE.MeshStandardMaterial({
      color: 0x2a1a12, metalness: 0.05, roughness: 0.75
    });
    const cueroClaro = new THREE.MeshStandardMaterial({
      color: 0xd8cdb8, metalness: 0.05, roughness: 0.75
    });

    const W = 2.08;
    const ejeZ = 1.65;
    const rRueda = 0.40;
    const ySill = 0.28;
    const yArch = 0.48;
    const rArch = 0.50;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería alta y vertical, nada de berlinetta baja
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.55, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.55, ySill);
    bodyShape.lineTo(2.58, 0.95);
    bodyShape.quadraticCurveTo(2.58, 1.10, 2.40, 1.12);
    bodyShape.lineTo(1.10, 1.15);
    bodyShape.quadraticCurveTo(0.80, 1.16, 0.55, 1.15);
    bodyShape.lineTo(-1.70, 1.18);
    bodyShape.quadraticCurveTo(-2.35, 1.18, -2.52, 1.05);
    bodyShape.quadraticCurveTo(-2.58, 0.90, -2.58, 0.60);
    bodyShape.lineTo(-2.55, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.10, 0.032, 12), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.42, 4.70), m.negroMateMat);
    chasis.position.set(0, 0.48, 0);
    g.add(chasis);

    // Guardabarros musculosos, cajas cuadradas que le dan hombros al SUV
    [
      { x: 1.02, z: 1.65 }, { x: -1.02, z: 1.65 },
      { x: 1.02, z: -1.65 }, { x: -1.02, z: -1.65 }
    ].forEach((p) => {
      const flare = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.14, 1.05), carbono);
      flare.position.set(p.x, 0.62, p.z);
      g.add(flare);
    });

    // 2. Interior de 3 filas, se ve por el vidrio grande
    const filas = [0.55, -0.45, -1.35];
    filas.forEach((z, fila) => {
      [-0.45, 0.45].forEach((ax) => {
        const mat = fila === 0 ? cuero : cueroClaro;
        const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.48), mat);
        base.position.set(ax, 0.68, z);
        g.add(base);

        const respaldo = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.60, 0.10), mat);
        respaldo.position.set(ax, 1.00, z - 0.28);
        respaldo.rotation.x = -0.06;
        g.add(respaldo);
      });
    });

    const tablero = new THREE.Mesh(new THREE.BoxGeometry(1.45, 0.16, 0.30), m.negroMateMat);
    tablero.position.set(0, 1.05, 0.85);
    g.add(tablero);

    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.018, 6, 16), m.negroMateMat);
    volante.position.set(-0.45, 1.10, 0.60);
    volante.rotation.x = 0.6;
    g.add(volante);

    // 3. Cabina alta + techo panorámico + barras de techo
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-2.15, 1.15);
    glassShape.lineTo(0.65, 1.15);
    glassShape.quadraticCurveTo(0.50, 1.55, 0.20, 1.68);
    glassShape.lineTo(-1.55, 1.70);
    glassShape.quadraticCurveTo(-1.95, 1.68, -2.15, 1.15);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.86, 0.10, 0.028, 12), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    const roofShape = new THREE.Shape();
    roofShape.moveTo(-1.55, 1.69);
    roofShape.quadraticCurveTo(-0.60, 1.76, 0.20, 1.68);
    roofShape.lineTo(0.18, 1.71);
    roofShape.quadraticCurveTo(-0.60, 1.80, -1.57, 1.73);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.82, 0.05, 0.015, 10), carbono);
    techo.castShadow = true;
    g.add(techo);

    // Techo panorámico de vidrio en el medio del techo
    const panoramico = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.02, 1.80), m.vidrioMat);
    panoramico.position.set(0, 1.75, -0.65);
    g.add(panoramico);

    // Barras de techo, típico SUV premium
    [-0.62, 0.62].forEach((ax) => {
      const barra = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.04, 2.30), carbono);
      barra.position.set(ax, 1.79, -0.65);
      g.add(barra);
    });

    // 4. Frente vertical imponente, parrilla grande con cobre
    const parrilla = new THREE.Mesh(new THREE.BoxGeometry(1.20, 0.45, 0.08), m.negroMateMat);
    parrilla.position.set(0, 0.78, 2.59);
    g.add(parrilla);

    const marcoParrilla = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.03, 0.09), cobre);
    marcoParrilla.position.set(0, 1.02, 2.59);
    g.add(marcoParrilla);

    const marcoParrillaInf = new THREE.Mesh(new THREE.BoxGeometry(1.26, 0.03, 0.09), cobre);
    marcoParrillaInf.position.set(0, 0.54, 2.59);
    g.add(marcoParrillaInf);

    // Barras horizontales de la parrilla, una sola geometría reutilizada
    const geoBarraH = new THREE.BoxGeometry(1.14, 0.03, 0.02);
    [0.68, 0.78, 0.88].forEach((y) => {
      const barra = new THREE.Mesh(geoBarraH, cobre);
      barra.position.set(0, y, 2.64);
      g.add(barra);
    });

    // Escudo Aurelion en cobre
    const escudo = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.16, 0.02), cobre);
    escudo.position.set(0, 1.18, 2.60);
    g.add(escudo);

    // Faros finos LED, nada redondo como en el A10/A11
    [-1, 1].forEach((lado) => {
      const faro = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.07, 0.10), m.faroDelMat);
      faro.position.set(lado * 0.74, 0.96, 2.58);
      g.add(faro);

      const tomaDel = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.12, 0.06), m.negroMateMat);
      tomaDel.position.set(lado * 0.72, 0.42, 2.59);
      g.add(tomaDel);
    });

    // Protector bajo delantero en cobre
    const skidDel = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.10, 0.12), cobre);
    skidDel.position.set(0, 0.30, 2.60);
    g.add(skidDel);

    const paragolpeDel = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.12, 0.14), carbono);
    paragolpeDel.position.set(0, 0.38, 2.60);
    g.add(paragolpeDel);

    // 5. Laterales: revestimiento, estribos y manijas
    [-1, 1].forEach((lado) => {
      const cladding = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.20, 4.80), carbono);
      cladding.position.set(lado * (W * 0.5 + 0.01), 0.40, 0);
      g.add(cladding);

      const lineaCobre = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.018, 4.60), cobre);
      lineaCobre.position.set(lado * (W * 0.5 + 0.015), 0.98, 0);
      g.add(lineaCobre);

      const estribo = new THREE.Mesh(new THREE.BoxGeometry(0.20, 0.05, 1.40), carbono);
      estribo.position.set(lado * (W * 0.5 + 0.08), 0.30, 0.10);
      g.add(estribo);

      // Manijas y juntas de puertas delanteras y traseras
      [0.55, -0.75].forEach((z) => {
        const manija = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.03, 0.24), cobre);
        manija.position.set(lado * (W * 0.5 + 0.015), 0.82, z);
        g.add(manija);
      });

      const junta = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.70, 0.015), m.negroMateMat);
      junta.position.set(lado * (W * 0.5 + 0.008), 0.78, -0.15);
      g.add(junta);

      // Pilares que dividen las ventanas
      const pilar = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.52, 0.10), m.negroBrilloMat);
      pilar.position.set(lado * (W * 0.43), 1.42, -0.15);
      g.add(pilar);
    });

    // 6. Trasera vertical: portón, luces finas y alerón chiquito
    const porton = new THREE.Mesh(new THREE.BoxGeometry(1.70, 0.55, 0.06), pintura);
    porton.position.set(0, 0.85, -2.58);
    g.add(porton);

    [-1, 1].forEach((lado) => {
      const luzTras = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.07, 0.08), m.faroTrasMat);
      luzTras.position.set(lado * 0.74, 1.02, -2.60);
      g.add(luzTras);
    });

    const aleron = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.04, 0.25), carbono);
    aleron.position.set(0, 1.70, -2.52);
    g.add(aleron);

    const paragolpeTras = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.12, 0.14), carbono);
    paragolpeTras.position.set(0, 0.38, -2.60);
    g.add(paragolpeTras);

    const skidTras = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.10, 0.12), cobre);
    skidTras.position.set(0, 0.30, -2.62);
    g.add(skidTras);

    const placaTras = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.10, 0.02), cobre);
    placaTras.position.set(0, 0.62, -2.62);
    g.add(placaTras);

    [-0.55, 0.55].forEach((ax) => {
      const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 12), m.cromoMat);
      escape.rotation.x = Math.PI / 2;
      escape.position.set(ax, 0.28, -2.64);
      g.add(escape);
    });

    // 7. Espejos grandes de SUV
    C.agregarEspejos(g, W * 0.52, 1.12, 0.60, carbono);

    // 8. Ruedas grandes de 6 rayos + calipers cobre
    const xRueda = W * 0.5 - 0.18;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.30, lado: pos.lado,
        rayos: 6, colorLlanta: 0x1a1a1a, colorCaliper: 0xb87333
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 5.10);
    return g;
  }

  C.registrar({
    codigo: 'A12',
    categoria: 'autos',
    archivo: 'autos/auto12.js',
    nombre: 'Aurelion Vantara',
    subtitulo: 'SUV de lujo insignia · Gris grafito y cobre',
    largo: 5.10,
    ancho: 2.08,
    alto: 1.82,
    crear: crearAuto12
  });
})();
