// autos/auto14.js — Aurelion Vitra (Concepto 90% vidrio Cristal y oro, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto14() {
    const g = new THREE.Group();
    const m = C.materiales();

    // Solo usamos el vidrio que ya tenés, no creamos otro transparente
    const vidrio = m.vidrioMat;
    const oro = new THREE.MeshStandardMaterial({
      color: 0xd8b36a, metalness: 0.95, roughness: 0.22
    });
    const carbono = new THREE.MeshStandardMaterial({
      color: 0x0e0e10, metalness: 0.6, roughness: 0.35
    });
    const blanco = new THREE.MeshStandardMaterial({
      color: 0xf5f2ea, metalness: 0.05, roughness: 0.70
    });
    const negro = new THREE.MeshStandardMaterial({
      color: 0x141414, metalness: 0.05, roughness: 0.70
    });

    const W = 2.05;
    const ejeZ = 1.38;
    const rRueda = 0.34;
    const ySill = 0.15;
    const yArch = 0.34;
    const rArch = 0.43;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería 100% vidrio, UN SOLO mesh transparente gigante, no 10 chiquitos
    // Esto es clave para el S10+: menos overdraw, menos ordenamiento de transparencias
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.40, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.40, ySill);
    bodyShape.quadraticCurveTo(2.56, 0.20, 2.48, 0.40);
    bodyShape.quadraticCurveTo(2.40, 0.55, 2.00, 0.62);
    bodyShape.quadraticCurveTo(1.30, 0.68, 0.75, 0.70);
    bodyShape.lineTo(-0.30, 0.72);
    bodyShape.quadraticCurveTo(-1.20, 0.75, -1.75, 0.78);
    bodyShape.quadraticCurveTo(-2.30, 0.82, -2.40, 0.55);
    bodyShape.quadraticCurveTo(-2.44, 0.30, -2.40, ySill);

    const bodyVidrio = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.10, 0.032, 16), vidrio);
    // El vidrio no castea sombra, si no se ve una sombra negra y gastás GPU al pedo
    bodyVidrio.castShadow = false;
    bodyVidrio.receiveShadow = false;
    g.add(bodyVidrio);

    // 2. Tina central en carbono, es el esqueleto que sostiene todo el vidrio
    const tina = new THREE.Mesh(new THREE.BoxGeometry(1.40, 0.28, 4.30), carbono);
    tina.position.set(0, 0.30, 0);
    g.add(tina);

    // 3. Interior FULL visible, acá está el show porque se ve todo por el vidrio
    [-0.42, 0.42].forEach((ax) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.52), blanco);
      base.position.set(ax, 0.50, -0.20);
      g.add(base);

      const respaldo = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.62, 0.10), blanco);
      respaldo.position.set(ax, 0.82, -0.48);
      respaldo.rotation.x = -0.10;
      g.add(respaldo);

      const apoya = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 0.07), blanco);
      apoya.position.set(ax, 1.16, -0.51);
      g.add(apoya);

      // Costura dorada del asiento, se ve por el vidrio
      const costura = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.50, 0.01), oro);
      costura.position.set(ax, 0.82, -0.42);
      g.add(costura);
    });

    const tablero = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.16, 0.28), negro);
    tablero.position.set(0, 0.72, 0.45);
    g.add(tablero);

    const pantalla = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.16, 0.02), m.faroDelMat);
    pantalla.position.set(0, 0.74, 0.32);
    pantalla.rotation.x = -0.20;
    g.add(pantalla);

    const consola = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.10, 0.90), oro);
    consola.position.set(0, 0.58, -0.10);
    g.add(consola);

    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.13, 0.018, 6, 16), negro);
    volante.position.set(-0.42, 0.78, 0.15);
    volante.rotation.x = 0.6;
    g.add(volante);

    // Volante con centro dorado
    const centroVolante = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 10), oro);
    centroVolante.rotation.x = Math.PI / 2;
    centroVolante.position.set(-0.42, 0.78, 0.15);
    g.add(centroVolante);

    // 4. Cúpula de vidrio, el SEGUNDO y último vidrio grande
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.45, 0.70);
    glassShape.lineTo(0.95, 0.68);
    glassShape.quadraticCurveTo(0.65, 0.95, 0.20, 1.05);
    glassShape.quadraticCurveTo(-0.50, 1.12, -0.95, 1.02);
    glassShape.quadraticCurveTo(-1.35, 0.90, -1.45, 0.70);
    glassShape.closePath();

    const cupula = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.78, 0.10, 0.028, 14), vidrio);
    cupula.castShadow = false;
    cupula.receiveShadow = false;
    g.add(cupula);

    // 5. Exoesqueleto dorado, es lo que le da forma al vidrio y lo hace ver premium
    // Lomo central dorado
    const lomo = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.03, 4.10), oro);
    lomo.position.set(0, 0.92, -0.20);
    g.add(lomo);

    // Zócalos dorados laterales
    [-1, 1].forEach((lado) => {
      const zocalo = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.08, 4.20), oro);
      zocalo.position.set(lado * (W * 0.5 - 0.02), 0.18, 0);
      g.add(zocalo);

      // Pilares dorados de la cúpula, 4 tubitos nada más
      const pilarDel = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 8), oro);
      pilarDel.position.set(lado * 0.78, 0.88, 0.70);
      pilarDel.rotation.x = 0.45;
      g.add(pilarDel);

      const pilarTras = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 8), oro);
      pilarTras.position.set(lado * 0.78, 0.88, -1.05);
      pilarTras.rotation.x = -0.45;
      g.add(pilarTras);
    });

    // Marco dorado delantero y trasero, enmarca el vidrio
    const marcoDel = new THREE.Mesh(new THREE.BoxGeometry(W, 0.04, 0.06), oro);
    marcoDel.position.set(0, 0.70, 2.45);
    g.add(marcoDel);

    const marcoTras = new THREE.Mesh(new THREE.BoxGeometry(W, 0.04, 0.06), oro);
    marcoTras.position.set(0, 0.72, -2.45);
    g.add(marcoTras);

    // 6. Frente y trasera: tiras LED que flotan sobre el vidrio
    [-1, 1].forEach((lado) => {
      const faro = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.04, 0.08), m.faroDelMat);
      faro.position.set(lado * 0.62, 0.58, 2.48);
      g.add(faro);
    });

    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.03, 0.30), carbono);
    splitter.position.set(0, 0.11, 2.35);
    g.add(splitter);

    const labioOro = new THREE.Mesh(new THREE.BoxGeometry(W, 0.012, 0.04), oro);
    labioOro.position.set(0, 0.13, 2.50);
    g.add(labioOro);

    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.50, 0.18, 0.20), carbono);
    difusor.position.set(0, 0.22, -2.40);
    g.add(difusor);

    [-0.35, 0, 0.35].forEach((ax) => {
      const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.14, 0.22), oro);
      aleta.position.set(ax, 0.20, -2.44);
      g.add(aleta);
    });

    const barraTras = new THREE.Mesh(new THREE.BoxGeometry(1.60, 0.04, 0.06), m.faroTrasMat);
    barraTras.position.set(0, 0.64, -2.47);
    g.add(barraTras);

    // 7. Espejos en carbono, chiquitos para no tapar el vidrio
    C.agregarEspejos(g, W * 0.50, 0.82, 0.45, carbono);

    // 8. Ruedas con tapa aerodinámica de vidrio, se ve la llanta dorada adentro
    const xRueda = W * 0.5 - 0.16;
    const geoDiscoVidrio = new THREE.CylinderGeometry(0.28, 0.28, 0.02, 20);
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.27, lado: pos.lado,
        rayos: 5, colorLlanta: 0xd8b36a, colorCaliper: 0x141414
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);

      const disco = new THREE.Mesh(geoDiscoVidrio, vidrio);
      disco.rotation.z = Math.PI / 2;
      disco.position.set(pos.x + pos.lado * 0.14, rRueda, pos.z);
      disco.castShadow = false;
      g.add(disco);
    });

    C.agregarSombraContacto(g, W, 4.80);
    return g;
  }

  C.registrar({
    codigo: 'A14',
    categoria: 'autos',
    archivo: 'autos/auto14.js',
    nombre: 'Aurelion Vitra',
    subtitulo: 'Concepto 90% vidrio · Cristal y oro',
    largo: 4.80,
    ancho: 2.05,
    alto: 1.12,
    crear: crearAuto14
  });
})();
