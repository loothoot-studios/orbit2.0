// autos/auto3.js — Kora Compact RS (Hatchback Urbano Deportivo, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto3() {
    const g = new THREE.Group();
    const m = C.materiales();
    const pintura = C.crearPintura(0xe7ecf2, 0.36, 0.16);
    const acentoRojo = new THREE.MeshStandardMaterial({
      color: 0xdc2626, metalness: 0.38, roughness: 0.28
    });

    const W = 1.78;
    const ejeZ = 1.22;
    const rRueda = 0.32;
    const ySill = 0.25;
    const yArch = 0.32;
    const rArch = 0.395;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería compacta hatchback con pasarruedas limpios
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-1.84, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(1.86, ySill);
    bodyShape.quadraticCurveTo(2.01, 0.30, 1.98, 0.56);
    bodyShape.quadraticCurveTo(1.94, 0.76, 1.66, 0.82);
    bodyShape.lineTo(0.98, 0.91);
    bodyShape.lineTo(-1.74, 0.95);
    bodyShape.quadraticCurveTo(-1.97, 0.89, -1.98, 0.54);
    bodyShape.quadraticCurveTo(-1.98, 0.28, -1.84, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.08, 0.035, 16), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Chasis interior oscuro (cierra los huecos detrás de las ruedas)
    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.42, 3.42), m.negroMateMat);
    chasis.position.set(0, 0.44, 0);
    g.add(chasis);

    // Nervadura sutil en el capot
    const capotLinea = new THREE.Mesh(new THREE.BoxGeometry(0.96, 0.025, 0.72), pintura);
    capotLinea.position.set(0, 0.865, 1.36);
    capotLinea.rotation.x = 0.13;
    g.add(capotLinea);

    // Zócalos deportivos + splitter delantero + línea roja RS
    const zocalo = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.068, 1.56), m.negroBrilloMat);
    zocalo.position.set(0, 0.215, 0);
    g.add(zocalo);

    const splitterDel = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, 0.036, 0.24), m.negroBrilloMat);
    splitterDel.position.set(0, 0.21, 1.94);
    g.add(splitterDel);

    const lineaRojaDel = new THREE.Mesh(new THREE.BoxGeometry(1.38, 0.016, 0.04), acentoRojo);
    lineaRojaDel.position.set(0, 0.205, 2.055);
    g.add(lineaRojaDel);

    // 2. Cabina hatchback alta con luneta trasera deportiva
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.82, 0.90);
    glassShape.lineTo(0.96, 0.87);
    glassShape.lineTo(0.36, 1.44);
    glassShape.quadraticCurveTo(-0.52, 1.49, -1.42, 1.45);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.82, 0.08, 0.028, 14), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    // Techo flotante negro brillo extendido hacia alerón trasero
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-1.52, 1.43);
    roofShape.quadraticCurveTo(-0.52, 1.50, 0.38, 1.42);
    roofShape.lineTo(0.36, 1.47);
    roofShape.quadraticCurveTo(-0.52, 1.55, -1.68, 1.49);
    roofShape.lineTo(-1.66, 1.44);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.78, 0.055, 0.015, 12), m.negroBrilloMat);
    techo.castShadow = true;
    g.add(techo);

    // Tercera luz de freno integrada en el alerón de techo
    const terceraLuz = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.022, 0.03), m.faroTrasMat);
    terceraLuz.position.set(0, 1.465, -1.68);
    g.add(terceraLuz);

    // Antena aleta de tiburón
    const antena = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.085, 0.17), m.negroBrilloMat);
    antena.position.set(0, 1.54, -1.10);
    antena.rotation.x = -0.35;
    g.add(antena);

    // Detalles laterales: pilares B/C, acento rojo RS en zócalo y manijas
    [-1, 1].forEach((lado) => {
      const pilarB = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.54, 0.11), m.negroBrilloMat);
      pilarB.position.set(lado * (W * 0.405), 1.19, -0.22);
      pilarB.rotation.z = lado * 0.12;
      g.add(pilarB);

      const pilarC = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.50, 0.14), m.negroBrilloMat);
      pilarC.position.set(lado * (W * 0.40), 1.19, -1.16);
      pilarC.rotation.z = lado * 0.12;
      g.add(pilarC);

      const aletaAleron = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.16, 0.14), m.negroBrilloMat);
      aletaAleron.position.set(lado * (W * 0.39), 1.38, -1.64);
      aletaAleron.rotation.x = 0.25;
      g.add(aletaAleron);

      const lineaRojaLat = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.02, 1.52), acentoRojo);
      lineaRojaLat.position.set(lado * (W * 0.512), 0.215, 0);
      g.add(lineaRojaLat);

      // Manijas (delantera + trasera)
      [0.10, -0.64].forEach((mz) => {
        const manija = new THREE.Mesh(new THREE.BoxGeometry(0.028, 0.026, 0.14), m.negroBrilloMat);
        manija.position.set(lado * (W * 0.50), 0.80, mz);
        g.add(manija);
      });
    });

    // 3. Frente RS: parrilla hexagonal, detalle rojo, tomas laterales y faros LED
    const parrillaMarco = new THREE.Mesh(new THREE.BoxGeometry(1.10, 0.29, 0.06), m.negroBrilloMat);
    parrillaMarco.position.set(0, 0.47, 1.98);
    g.add(parrillaMarco);

    const parrillaMalla = new THREE.Mesh(new THREE.BoxGeometry(1.02, 0.23, 0.07), m.negroMateMat);
    parrillaMalla.position.set(0, 0.47, 1.985);
    g.add(parrillaMalla);

    const barraRS = new THREE.Mesh(new THREE.BoxGeometry(0.98, 0.024, 0.08), acentoRojo);
    barraRS.position.set(0, 0.55, 1.99);
    g.add(barraRS);

    const emblema = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.04, 0.03), m.cromoMat);
    emblema.position.set(0, 0.67, 1.97);
    g.add(emblema);

    // Trasera RS: difusor con aletas, hueco de patente y ópticas modernas
    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.52, 0.20, 0.10), m.negroMateMat);
    difusor.position.set(0, 0.30, -1.97);
    g.add(difusor);

    [-0.32, 0, 0.32].forEach((ax) => {
      const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.022, 0.14, 0.12), m.negroBrilloMat);
      aleta.position.set(ax, 0.28, -1.99);
      g.add(aleta);
    });

    const huecoPatente = new THREE.Mesh(new THREE.BoxGeometry(0.52, 0.13, 0.04), m.negroBrilloMat);
    huecoPatente.position.set(0, 0.58, -1.99);
    g.add(huecoPatente);

    [-1, 1].forEach((lado) => {
      // Toma lateral del paragolpes delantero
      const tomaF = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.18, 0.07), m.negroMateMat);
      tomaF.position.set(lado * 0.70, 0.44, 1.93);
      tomaF.rotation.y = lado * -0.22;
      g.add(tomaF);

      // Carcasa de faro delantero + firma LED
      const carcasaFaro = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.12, 0.12), m.negroBrilloMat);
      carcasaFaro.position.set(lado * 0.62, 0.68, 1.91);
      carcasaFaro.rotation.y = lado * -0.20;
      g.add(carcasaFaro);

      const faro = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.048, 0.13), m.faroDelMat);
      faro.position.set(lado * 0.62, 0.685, 1.916);
      faro.rotation.y = lado * -0.20;
      g.add(faro);

      // Óptica trasera en carcasa oscura + barra roja LED
      const carcasaTras = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.18, 0.08), m.negroBrilloMat);
      carcasaTras.position.set(lado * 0.64, 0.80, -1.97);
      g.add(carcasaTras);

      const opticaTras = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.065, 0.092), m.faroTrasMat);
      opticaTras.position.set(lado * 0.64, 0.81, -1.974);
      g.add(opticaTras);

      // Doble escape cromado RS (uno de cada lado)
      const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.12, 12), m.cromoMat);
      escape.rotation.x = Math.PI / 2;
      escape.position.set(lado * 0.56, 0.27, -2.01);
      g.add(escape);
    });

    // 4. Espejos negro brillo
    C.agregarEspejos(g, W * 0.44, 0.96, 0.48, m.negroBrilloMat);

    // 5. Las 4 ruedas compactas deportivas (6 rayos plata + calipers rojos)
    const xRueda = W * 0.5 - 0.105;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.215, lado: pos.lado,
        rayos: 6, colorLlanta: 0xcbd5e1, colorCaliper: 0xdc2626
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 4.04);
    return g;
  }

  C.registrar({
    codigo: 'A3',
    categoria: 'autos',
    archivo: 'autos/auto3.js',
    nombre: 'Kora Compact RS',
    subtitulo: 'Hatchback deportivo · Blanco perla',
    largo: 4.04,
    ancho: 1.78,
    alto: 1.52,
    crear: crearAuto3
  });
})();
