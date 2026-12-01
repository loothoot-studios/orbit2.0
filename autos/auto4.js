// autos/auto4.js — Brava Classic 1.4 (Sedán Compacto Clásico de Calle, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto4() {
    const g = new THREE.Group();
    const m = C.materiales();

    // Gris plata metálico clásico de auto urbano / película
    const pintura = C.crearPintura(0x9aa4b2, 0.62, 0.25);

    // Materiales chicos propios para realismo cotidiano (giros ámbar y luz de reversa)
    const ambarMat = new THREE.MeshStandardMaterial({
      color: 0xd97706, emissive: 0xf59e0b, emissiveIntensity: 0.45, roughness: 0.2
    });
    const reversaMat = new THREE.MeshStandardMaterial({
      color: 0xe2e8f0, emissive: 0xffffff, emissiveIntensity: 0.25, roughness: 0.18
    });
    const patenteMat = new THREE.MeshStandardMaterial({
      color: 0xe5e7eb, roughness: 0.55, metalness: 0.08
    });

    const W = 1.66;
    const ejeZ = 1.22;
    const rRueda = 0.295;
    const ySill = 0.23;
    const yArch = 0.305;
    const rArch = 0.365;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería compacta 3 volúmenes con baúl corto y trompa redondeada
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-1.96, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(1.94, ySill);
    bodyShape.quadraticCurveTo(2.06, 0.28, 2.04, 0.54);
    bodyShape.quadraticCurveTo(2.01, 0.72, 1.78, 0.77);
    bodyShape.lineTo(0.96, 0.87);
    bodyShape.lineTo(-1.46, 0.90);
    bodyShape.lineTo(-1.95, 0.88);
    bodyShape.quadraticCurveTo(-2.06, 0.82, -2.05, 0.48);
    bodyShape.quadraticCurveTo(-2.04, 0.26, -1.96, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.075, 0.032, 16), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Chasis interior oscuro (cierra los huecos internos detrás de las ruedas)
    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.12, 0.40, 3.56), m.negroMateMat);
    chasis.position.set(0, 0.42, 0);
    g.add(chasis);

    // Zócalos inferiores negro mate
    const zocalo = new THREE.Mesh(new THREE.BoxGeometry(W - 0.06, 0.065, 1.66), m.negroMateMat);
    zocalo.position.set(0, 0.205, 0);
    g.add(zocalo);

    // 2. Cabina clásica de 4 puertas con buena superficie vidriada
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.50, 0.86);
    glassShape.lineTo(0.94, 0.84);
    glassShape.lineTo(0.38, 1.38);
    glassShape.quadraticCurveTo(-0.24, 1.43, -0.94, 1.37);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.80, 0.075, 0.028, 14), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    // Techo pintado color carrocería
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.98, 1.35);
    roofShape.quadraticCurveTo(-0.24, 1.44, 0.40, 1.35);
    roofShape.lineTo(0.38, 1.40);
    roofShape.quadraticCurveTo(-0.24, 1.48, -0.96, 1.40);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.74, 0.05, 0.015, 12), pintura);
    techo.castShadow = true;
    g.add(techo);

    // Antena clásica fina inclinada atrás (detalle típico de los 2010)
    const baseAntena = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.025, 0.06), m.negroMateMat);
    baseAntena.position.set(0, 1.44, -0.82);
    g.add(baseAntena);

    const varillaAntena = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.007, 0.30, 6), m.negroMateMat);
    varillaAntena.position.set(0, 1.56, -0.91);
    varillaAntena.rotation.x = -0.58;
    g.add(varillaAntena);

    // 3. Detalles laterales: pilares, baguetas protectoras negras y manijas
    [-1, 1].forEach((lado) => {
      // Pilar B (divide puerta delantera y trasera)
      const pilarB = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.50, 0.10), m.negroMateMat);
      pilarB.position.set(lado * (W * 0.398), 1.13, -0.18);
      pilarB.rotation.z = lado * 0.13;
      g.add(pilarB);

      // Bagueta lateral protectora negra (firma visual de auto clásico de calle)
      const bagueta = new THREE.Mesh(new THREE.BoxGeometry(0.026, 0.042, 1.72), m.negroMateMat);
      bagueta.position.set(lado * (W * 0.498), 0.52, -0.02);
      g.add(bagueta);

      // Manijas negro mate (delantera y trasera)
      [0.12, -0.62].forEach((mz) => {
        const manija = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.028, 0.13), m.negroMateMat);
        manija.position.set(lado * (W * 0.502), 0.76, mz);
        g.add(manija);
      });

      // Luz de giro lateral chiquita en el guardabarros delantero
      const giroLat = new THREE.Mesh(new THREE.BoxGeometry(0.018, 0.026, 0.065), ambarMat);
      giroLat.position.set(lado * (W * 0.50), 0.65, 1.56);
      g.add(giroLat);
    });

    // 4. Frente clásico: parrilla con barra cromada, toma baja, patente y faros con giro
    const parrillaFondo = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.17, 0.05), m.negroMateMat);
    parrillaFondo.position.set(0, 0.59, 2.055);
    g.add(parrillaFondo);

    const barraCromo = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.032, 0.062), m.cromoMat);
    barraCromo.position.set(0, 0.595, 2.06);
    g.add(barraCromo);

    const emblema = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.05, 0.025), m.cromoMat);
    emblema.position.set(0, 0.595, 2.085);
    g.add(emblema);

    // Toma de aire inferior del paragolpes
    const tomaBaja = new THREE.Mesh(new THREE.BoxGeometry(1.16, 0.13, 0.05), m.negroMateMat);
    tomaBaja.position.set(0, 0.33, 2.055);
    g.add(tomaBaja);

    const patenteDel = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.11, 0.02), patenteMat);
    patenteDel.position.set(0, 0.43, 2.078);
    g.add(patenteDel);

    // Trasera clásica: moldura negra de paragolpes, patente embutida, ópticas y escape
    const molduraTras = new THREE.Mesh(new THREE.BoxGeometry(1.48, 0.05, 0.04), m.negroMateMat);
    molduraTras.position.set(0, 0.44, -2.075);
    g.add(molduraTras);

    const huecoPatente = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.14, 0.035), m.negroMateMat);
    huecoPatente.position.set(0, 0.68, -2.068);
    g.add(huecoPatente);

    const patenteTras = new THREE.Mesh(new THREE.BoxGeometry(0.38, 0.11, 0.02), patenteMat);
    patenteTras.position.set(0, 0.68, -2.082);
    g.add(patenteTras);

    const terceraLuz = new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.025, 0.03), m.faroTrasMat);
    terceraLuz.position.set(0, 0.94, -1.46);
    g.add(terceraLuz);

    [-1, 1].forEach((lado) => {
      // Carcasa del faro delantero + óptica blanca + esquina ámbar
      const carcasaFaro = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.145, 0.10), m.negroBrilloMat);
      carcasaFaro.position.set(lado * 0.56, 0.62, 1.98);
      carcasaFaro.rotation.y = lado * -0.18;
      g.add(carcasaFaro);

      const faroBlanco = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.11, 0.11), m.faroDelMat);
      faroBlanco.position.set(lado * 0.53, 0.62, 1.988);
      faroBlanco.rotation.y = lado * -0.18;
      g.add(faroBlanco);

      const giroDel = new THREE.Mesh(new THREE.BoxGeometry(0.075, 0.105, 0.11), ambarMat);
      giroDel.position.set(lado * 0.68, 0.62, 1.958);
      giroDel.rotation.y = lado * -0.22;
      g.add(giroDel);

      // Antiniebla / rejilla lateral baja
      const antiniebla = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.08, 0.04), m.negroMateMat);
      antiniebla.position.set(lado * 0.62, 0.34, 2.02);
      antiniebla.rotation.y = lado * -0.22;
      g.add(antiniebla);

      // Óptica trasera clásica (roja arriba + franja blanca de reversa abajo)
      const opticaTras = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.14, 0.07), m.faroTrasMat);
      opticaTras.position.set(lado * 0.59, 0.74, -2.055);
      g.add(opticaTras);

      const luzReversa = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.042, 0.078), reversaMat);
      luzReversa.position.set(lado * 0.54, 0.695, -2.058);
      g.add(luzReversa);
    });

    // Escape simple discreto a la izquierda
    const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.032, 0.032, 0.11, 10), m.cromoMat);
    escape.rotation.x = Math.PI / 2;
    escape.position.set(-0.48, 0.24, -2.08);
    g.add(escape);

    // 5. Espejos color carrocería
    C.agregarEspejos(g, W * 0.44, 0.90, 0.46, pintura);

    // 6. Ruedas urbanas compactas (14", 5 rayos plata)
    const xRueda = W * 0.5 - 0.105;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.185, lado: pos.lado,
        rayos: 5, colorLlanta: 0xcbd5e1, colorCaliper: 0x475569
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 4.16);
    return g;
  }

  C.registrar({
    codigo: 'A4',
    categoria: 'autos',
    archivo: 'autos/auto4.js',
    nombre: 'Brava Classic 1.4',
    subtitulo: 'Sedán compacto clásico · Gris plata',
    largo: 4.16,
    ancho: 1.66,
    alto: 1.44,
    crear: crearAuto4
  });
})();
