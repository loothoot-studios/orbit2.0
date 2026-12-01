// autos/auto6.js — Solis GT-R (Deportivo de Bordes Redondeados, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto6() {
    const g = new THREE.Group();
    const m = C.materiales();

    // Verde esmeralda metálico con laca suave
    const pintura = C.crearPintura(0x0d6e52, 0.72, 0.19);
    const llantaBronce = new THREE.MeshStandardMaterial({
      color: 0xc29b61, metalness: 0.86, roughness: 0.22, envMapIntensity: 1.45
    });
    const caliperBronce = new THREE.MeshStandardMaterial({
      color: 0xd97706, metalness: 0.45, roughness: 0.30
    });

    const W = 1.94;
    const ejeZ = 1.32;
    const rRueda = 0.34;
    const ySill = 0.21;
    const yArch = 0.335;
    const rArch = 0.42;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería deportiva de curvas suaves y bordes redondeados amplios
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.10, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.10, ySill);
    bodyShape.quadraticCurveTo(2.26, 0.24, 2.24, 0.48);
    bodyShape.quadraticCurveTo(2.18, 0.69, 1.74, 0.80);
    bodyShape.quadraticCurveTo(1.26, 0.89, 0.82, 0.86);
    bodyShape.lineTo(-0.52, 0.89);
    bodyShape.quadraticCurveTo(-1.32, 0.98, -2.10, 0.91);
    bodyShape.quadraticCurveTo(-2.25, 0.83, -2.23, 0.46);
    bodyShape.quadraticCurveTo(-2.22, 0.23, -2.10, ySill);

    // Bisel más ancho y redondeado (0.13 / 0.055) para suavizar todas las aristas
    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.13, 0.055, 18), pintura);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Chasis interior oscuro (cierra los huecos detrás de las ruedas)
    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.28, 0.42, 3.84), m.negroMateMat);
    chasis.position.set(0, 0.44, 0);
    g.add(chasis);

    // Zócalos y difusor redondeado suaves en negro mate
    const faldon = new THREE.Mesh(new THREE.BoxGeometry(W - 0.04, 0.05, 1.76), m.negroMateMat);
    faldon.position.set(0, 0.185, 0);
    g.add(faldon);

    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.16, 0.16), m.negroMateMat);
    difusor.position.set(0, 0.26, -2.16);
    g.add(difusor);

    // 2. Cabina redondeada tipo burbuja deportiva + techo verde continuo
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.54, 0.86);
    glassShape.quadraticCurveTo(-0.32, 0.87, 0.92, 0.83);
    glassShape.quadraticCurveTo(0.56, 1.14, 0.22, 1.28);
    glassShape.quadraticCurveTo(-0.34, 1.34, -0.92, 1.25);
    glassShape.quadraticCurveTo(-1.28, 1.06, -1.54, 0.86);

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.75, 0.12, 0.042, 16), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    // Techo curvado color carrocería
    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.90, 1.23);
    roofShape.quadraticCurveTo(-0.32, 1.35, 0.24, 1.26);
    roofShape.lineTo(0.22, 1.31);
    roofShape.quadraticCurveTo(-0.32, 1.39, -0.88, 1.28);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.69, 0.07, 0.024, 14), pintura);
    techo.castShadow = true;
    g.add(techo);

    // 3. Detalles laterales suaves (branquia redondeada y manijas discretas)
    [-1, 1].forEach((lado) => {
      const branquia = new THREE.Mesh(
        new THREE.CylinderGeometry(0.06, 0.06, 0.04, 12),
        m.negroMateMat
      );
      branquia.rotation.z = Math.PI / 2;
      branquia.scale.set(1, 1, 3.6);
      branquia.position.set(lado * (W * 0.505), 0.56, -0.52);
      g.add(branquia);

      const manija = new THREE.Mesh(new THREE.BoxGeometry(0.025, 0.024, 0.13), m.negroBrilloMat);
      manija.position.set(lado * (W * 0.508), 0.77, -0.04);
      g.add(manija);
    });

    // 4. Frente redondeado: boca ovalada oscura, faros curvos y escapes dobles
    const bocaFrontal = new THREE.Mesh(
      new THREE.CylinderGeometry(0.22, 0.20, 0.08, 18),
      m.negroMateMat
    );
    bocaFrontal.rotation.x = Math.PI / 2;
    bocaFrontal.scale.set(2.2, 0.72, 1);
    bocaFrontal.position.set(0, 0.36, 2.22);
    g.add(bocaFrontal);

    // Barra LED trasera curva
    const barraTras = new THREE.Mesh(new THREE.BoxGeometry(1.56, 0.042, 0.07), m.faroTrasMat);
    barraTras.position.set(0, 0.76, -2.21);
    g.add(barraTras);

    [-1, 1].forEach((lado) => {
      const faro = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.075, 0.14), m.faroDelMat);
      faro.position.set(lado * 0.64, 0.62, 2.10);
      faro.rotation.y = lado * -0.24;
      faro.rotation.x = 0.14;
      g.add(faro);

      const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.048, 0.14, 14), m.cromoMat);
      escape.rotation.x = Math.PI / 2;
      escape.position.set(lado * 0.52, 0.26, -2.22);
      g.add(escape);
    });

    // 5. Espejos redondeados color carrocería
    C.agregarEspejos(g, W * 0.44, 0.89, 0.46, pintura);

    // 6. Ruedas deportivas con llanta bronce y caliper a juego
    const xRueda = W * 0.5 - 0.135;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.26, lado: pos.lado,
        rayos: 5, colorLlanta: 0xc29b61, colorCaliper: 0xd97706
      });
      // Reemplaza material de aro/rayos por el bronce metálico de este modelo
      rueda.traverse((obj) => {
        if (obj.isMesh && obj.material && obj.material.metalness === 0.88) {
          obj.material = llantaBronce;
        } else if (obj.isMesh && obj.geometry && obj.geometry.type === 'BoxGeometry' &&
                   Math.abs(obj.geometry.parameters.width - 0.055) < 0.005) {
          obj.material = caliperBronce;
        }
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 4.48);
    return g;
  }

  C.registrar({
    codigo: 'A6',
    categoria: 'autos',
    archivo: 'autos/auto6.js',
    nombre: 'Solis GT-R',
    subtitulo: 'Deportivo redondeado · Verde esmeralda',
    largo: 4.48,
    ancho: 1.94,
    alto: 1.35,
    crear: crearAuto6
  });
})();
