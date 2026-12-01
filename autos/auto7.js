// Valtorre Sovrano — Gran turismo premium (diseño original)
// Optimizado para móvil (S10+ @60fps): ~20 meshes, materiales compartidos,
// sin sombras ni transparencias costosas, geometrías de pocos segmentos.
// Requiere THREE global. Frente del auto = +X. Largo ~4.9, ancho ~1.9, alto ~1.3

(function () {
  const META = {
    id: 'auto7',
    marca: 'Valtorre',
    modelo: 'Sovrano',
    categoria: 'premium',
    stats: { velocidadMax: 280, aceleracion: 7, manejo: 8, frenos: 7 }
  };

  function crearAuto(opts) {
    opts = opts || {};
    const colorBody = opts.color !== undefined ? opts.color : 0x10182e;
    const dorado = 0xc9a96a;

    // Materiales compartidos (Phong = barato y con brillo)
    const mBody = new THREE.MeshPhongMaterial({ color: colorBody, shininess: 120, specular: 0x666666 });
    const mGlass = new THREE.MeshPhongMaterial({ color: 0x05080f, shininess: 150, specular: 0xaaaaaa });
    const mGold = new THREE.MeshPhongMaterial({ color: dorado, shininess: 100, specular: 0xffffff });
    const mTire = new THREE.MeshLambertMaterial({ color: 0x111111 });
    const mRim = new THREE.MeshPhongMaterial({ color: 0xcfd4da, shininess: 100 });
    const mDark = new THREE.MeshLambertMaterial({ color: 0x0a0a0a });
    const mLight = new THREE.MeshBasicMaterial({ color: 0xfff6d8 });
    const mTail = new THREE.MeshBasicMaterial({ color: 0xff1a2a });

    const car = new THREE.Group();

    // --- Carrocería: perfil lateral extruido con bisel suave ---
    const p = new THREE.Shape();
    p.moveTo(-2.4, 0.3);
    p.lineTo(-2.45, 0.6);
    p.quadraticCurveTo(-2.4, 0.88, -1.9, 0.9);   // cola
    p.lineTo(-1.2, 0.92);
    p.lineTo(0.9, 0.92);                          // cintura
    p.quadraticCurveTo(1.8, 0.9, 2.3, 0.68);      // capó largo
    p.quadraticCurveTo(2.5, 0.55, 2.45, 0.38);    // nariz
    p.lineTo(2.35, 0.28);
    p.lineTo(-2.4, 0.3);
    const bodyGeo = new THREE.ExtrudeGeometry(p, {
      depth: 1.7, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.1,
      bevelSegments: 2, curveSegments: 8
    });
    bodyGeo.translate(0, 0, -0.85);
    car.add(new THREE.Mesh(bodyGeo, mBody));

    // --- Cabina (vidrios) ---
    const c = new THREE.Shape();
    c.moveTo(-1.55, 0.9);
    c.quadraticCurveTo(-1.1, 1.22, -0.75, 1.27);
    c.lineTo(0.2, 1.27);
    c.quadraticCurveTo(0.65, 1.2, 1.2, 0.9);
    c.lineTo(-1.55, 0.9);
    const cabGeo = new THREE.ExtrudeGeometry(c, { depth: 1.5, bevelEnabled: false, curveSegments: 6 });
    cabGeo.translate(0, 0, -0.75);
    car.add(new THREE.Mesh(cabGeo, mGlass));

    // Techo del color de la carrocería
    const roof = new THREE.Mesh(new THREE.BoxGeometry(0.95, 0.04, 1.4), mBody);
    roof.position.set(-0.28, 1.28, 0);
    car.add(roof);

    // --- Detalles dorados: línea lateral, splitter y difusor ---
    [-1, 1].forEach(function (s) {
      const line = new THREE.Mesh(new THREE.BoxGeometry(3.6, 0.025, 0.02), mGold);
      line.position.set(0, 0.62, s * 0.96);
      car.add(line);
    });
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.04, 1.8), mGold);
    splitter.position.set(2.45, 0.27, 0);
    car.add(splitter);
    const diffuser = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.05, 1.5), mDark);
    diffuser.position.set(-2.45, 0.3, 0);
    car.add(diffuser);

    // --- Parrilla frontal (vertical, estilo propio) ---
    const grille = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.2, 0.8), mDark);
    grille.position.set(2.56, 0.5, 0);
    car.add(grille);
    const grilleTrim = new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.025, 0.86), mGold);
    grilleTrim.position.set(2.56, 0.62, 0);
    car.add(grilleTrim);

    // --- Luces ---
    [-1, 1].forEach(function (s) {
      const h = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.4), mLight);
      h.position.set(2.5, 0.64, s * 0.62);
      car.add(h);
    });
    const tail = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.07, 1.5), mTail);
    tail.position.set(-2.5, 0.68, 0);
    car.add(tail);

    // --- Ruedas (geometría compartida, 20 segmentos) ---
    const tireGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.3, 20);
    const rimGeo = new THREE.CylinderGeometry(0.26, 0.26, 0.32, 10);
    const ruedas = [];
    [[1.45, 0.88], [1.45, -0.88], [-1.45, 0.88], [-1.45, -0.88]].forEach(function (pos) {
      const w = new THREE.Group();
      w.add(new THREE.Mesh(tireGeo, mTire));
      w.add(new THREE.Mesh(rimGeo, mRim));
      w.rotation.x = Math.PI / 2;
      const pivot = new THREE.Group(); // pivot para girar el volante en las delanteras
      pivot.position.set(pos[0], 0.38, pos[1]);
      pivot.add(w);
      car.add(pivot);
      ruedas.push({ pivot: pivot, rueda: w, delantera: pos[0] > 0 });
    });

    // Evita recalcular matrices de partes estáticas (ahorra CPU)
    car.traverse(function (o) { if (o.isMesh) { o.matrixAutoUpdate = false; o.updateMatrix(); } });
    ruedas.forEach(function (r) { r.pivot.matrixAutoUpdate = true; r.rueda.matrixAutoUpdate = true; });

    // API simple: speed en unidades/seg, steer en radianes (-0.5..0.5)
    car.userData = Object.assign({}, META, {
      update: function (dt, speed, steer) {
        const giro = (speed / 0.38) * dt;
        ruedas.forEach(function (r) {
          r.rueda.rotation.y -= giro; // eje local del cilindro
          if (r.delantera) r.pivot.rotation.y = steer || 0;
        });
      }
    });

    return car;
  }

  // Registro global para el almacén
  window.AUTOS = window.AUTOS || {};
  window.AUTOS.auto7 = { meta: META, crear: crearAuto };
})();
