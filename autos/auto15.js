// autos/auto15.js — Aurelion Marmo (Edición mármol Blanco Carrara y oro, escala real en metros, base en y = 0)
(function () {
  const C = window.VEHICULO_CORE;

  function crearAuto15() {
    const g = new THREE.Group();
    const m = C.materiales();

    // 0. Mármol procedural, se genera una sola vez con un canvas chiquito
    // Blanco Carrara + vetas grises + 2 vetas doradas, como el mármol de verdad
    function crearTexturaMarmol() {
      const canvas = document.createElement('canvas');
      canvas.width = 512;
      canvas.height = 512;
      const ctx = canvas.getContext('2d');

      // Base blanco Carrara
      ctx.fillStyle = '#f5f2ec';
      ctx.fillRect(0, 0, 512, 512);

      // Manchas suaves grises para que no sea blanco plano
      for (let i = 0; i < 28; i++) {
        const x = Math.random() * 512;
        const y = Math.random() * 512;
        const r = 30 + Math.random() * 90;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
        grad.addColorStop(0, 'rgba(180, 180, 190, 0.18)');
        grad.addColorStop(1, 'rgba(180, 180, 190, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Vetas grises, curvas largas como el mármol real
      for (let i = 0; i < 18; i++) {
        ctx.beginPath();
        let x = Math.random() * 512;
        let y = Math.random() * 512;
        ctx.moveTo(x, y);
        for (let j = 0; j < 4; j++) {
          const cx1 = x + (Math.random() - 0.5) * 180;
          const cy1 = y + (Math.random() - 0.5) * 180;
          const cx2 = x + (Math.random() - 0.5) * 180;
          const cy2 = y + (Math.random() - 0.5) * 180;
          const nx = x + (Math.random() - 0.5) * 220;
          const ny = y + (Math.random() - 0.5) * 220;
          ctx.bezierCurveTo(cx1, cy1, cx2, cy2, nx, ny);
          x = nx; y = ny;
        }
        ctx.strokeStyle = 'rgba(120, 122, 135, ' + (0.25 + Math.random() * 0.35) + ')';
        ctx.lineWidth = 0.8 + Math.random() * 1.6;
        ctx.stroke();
      }

      // 3 vetas doradas, son las que lo hacen ver premium
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        let x = Math.random() * 512;
        let y = Math.random() * 512;
        ctx.moveTo(x, y);
        for (let j = 0; j < 3; j++) {
          const nx = x + (Math.random() - 0.5) * 280;
          const ny = y + (Math.random() - 0.5) * 280;
          ctx.quadraticCurveTo(x + 60, y + 60, nx, ny);
          x = nx; y = ny;
        }
        ctx.strokeStyle = 'rgba(216, 179, 106, 0.85)';
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      const tex = new THREE.CanvasTexture(canvas);
      tex.wrapS = THREE.RepeatWrapping;
      tex.wrapT = THREE.RepeatWrapping;
      tex.anisotropy = 4;
      if (THREE.SRGBColorSpace) tex.colorSpace = THREE.SRGBColorSpace;
      return tex;
    }

    const texMarmol = crearTexturaMarmol();
    const marmol = new THREE.MeshStandardMaterial({
      map: texMarmol, color: 0xffffff, metalness: 0.15, roughness: 0.28
    });
    const marmolOscuro = new THREE.MeshStandardMaterial({
      map: texMarmol, color: 0xcccccc, metalness: 0.15, roughness: 0.30
    });
    const oro = new THREE.MeshStandardMaterial({
      color: 0xd8b36a, metalness: 0.95, roughness: 0.22
    });
    const carbono = new THREE.MeshStandardMaterial({
      color: 0x0e0e10, metalness: 0.6, roughness: 0.35
    });
    const cueroBlanco = new THREE.MeshStandardMaterial({
      color: 0xf5f2ea, metalness: 0.05, roughness: 0.70
    });

    const W = 2.02;
    const ejeZ = 1.50;
    const rRueda = 0.35;
    const ySill = 0.17;
    const yArch = 0.35;
    const rArch = 0.44;
    const alpha = Math.asin((yArch - ySill) / rArch);
    const dxArch = rArch * Math.cos(alpha);

    // 1. Carrocería en mármol, paneles grandes y lisos para que se vean las vetas
    const bodyShape = new THREE.Shape();
    bodyShape.moveTo(-2.50, ySill);
    bodyShape.lineTo(-ejeZ - dxArch, ySill);
    bodyShape.absarc(-ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(ejeZ - dxArch, ySill);
    bodyShape.absarc(ejeZ, yArch, rArch, Math.PI + alpha, -alpha, true);
    bodyShape.lineTo(2.50, ySill);
    bodyShape.quadraticCurveTo(2.62, 0.22, 2.55, 0.42);
    bodyShape.quadraticCurveTo(2.48, 0.60, 2.05, 0.68);
    bodyShape.quadraticCurveTo(1.35, 0.76, 0.80, 0.78);
    bodyShape.lineTo(-1.10, 0.82);
    bodyShape.quadraticCurveTo(-1.95, 0.86, -2.38, 0.78);
    bodyShape.quadraticCurveTo(-2.52, 0.70, -2.50, 0.40);
    bodyShape.quadraticCurveTo(-2.50, 0.24, -2.50, ySill);

    const body = new THREE.Mesh(C.extruirPerfil(bodyShape, W, 0.10, 0.032, 16), marmol);
    body.castShadow = true;
    body.receiveShadow = true;
    g.add(body);

    // Guardabarros también en mármol, para que las vetas sigan
    const geoGuardabarros = new THREE.SphereGeometry(1, 12, 8);
    [
      { x: 0.86, y: 0.52, z: 1.50, sx: 0.28, sy: 0.24, sz: 0.48 },
      { x: -0.86, y: 0.52, z: 1.50, sx: 0.28, sy: 0.24, sz: 0.48 },
      { x: 0.88, y: 0.56, z: -1.50, sx: 0.30, sy: 0.28, sz: 0.55 },
      { x: -0.88, y: 0.56, z: -1.50, sx: 0.30, sy: 0.28, sz: 0.55 }
    ].forEach((p) => {
      const fender = new THREE.Mesh(geoGuardabarros, marmol);
      fender.position.set(p.x, p.y, p.z);
      fender.scale.set(p.sx, p.sy, p.sz);
      fender.castShadow = true;
      g.add(fender);
    });

    const chasis = new THREE.Mesh(new THREE.BoxGeometry(1.30, 0.40, 4.30), carbono);
    chasis.position.set(0, 0.40, 0);
    g.add(chasis);

    // 2. Interior blanco + tablero en mármol
    [-0.42, 0.42].forEach((ax) => {
      const base = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.12, 0.52), cueroBlanco);
      base.position.set(ax, 0.58, -0.30);
      g.add(base);

      const respaldo = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.60, 0.10), cueroBlanco);
      respaldo.position.set(ax, 0.90, -0.58);
      respaldo.rotation.x = -0.10;
      g.add(respaldo);

      const costura = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.48, 0.01), oro);
      costura.position.set(ax, 0.90, -0.52);
      g.add(costura);
    });

    const tablero = new THREE.Mesh(new THREE.BoxGeometry(1.35, 0.16, 0.28), marmolOscuro);
    tablero.position.set(0, 0.80, 0.55);
    g.add(tablero);

    const consola = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.08, 0.80), marmolOscuro);
    consola.position.set(0, 0.66, -0.10);
    g.add(consola);

    const volante = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.018, 6, 16), carbono);
    volante.position.set(-0.42, 0.86, 0.28);
    volante.rotation.x = 0.6;
    g.add(volante);

    const centroVolante = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.03, 10), oro);
    centroVolante.rotation.x = Math.PI / 2;
    centroVolante.position.set(-0.42, 0.86, 0.28);
    g.add(centroVolante);

    // 3. Cabina fastback + techo en mármol, no en carbono, para que sea todo mármol
    const glassShape = new THREE.Shape();
    glassShape.moveTo(-1.45, 0.80);
    glassShape.lineTo(0.95, 0.78);
    glassShape.quadraticCurveTo(0.60, 1.05, 0.15, 1.18);
    glassShape.quadraticCurveTo(-0.55, 1.26, -1.00, 1.15);
    glassShape.quadraticCurveTo(-1.30, 1.00, -1.45, 0.80);
    glassShape.closePath();

    const cabina = new THREE.Mesh(C.extruirPerfil(glassShape, W * 0.74, 0.10, 0.028, 14), m.vidrioMat);
    cabina.castShadow = true;
    g.add(cabina);

    const roofShape = new THREE.Shape();
    roofShape.moveTo(-0.95, 1.14);
    roofShape.quadraticCurveTo(-0.50, 1.28, 0.15, 1.19);
    roofShape.lineTo(0.13, 1.22);
    roofShape.quadraticCurveTo(-0.50, 1.32, -0.97, 1.18);
    roofShape.closePath();

    const techo = new THREE.Mesh(C.extruirPerfil(roofShape, W * 0.62, 0.05, 0.015, 12), marmol);
    techo.castShadow = true;
    g.add(techo);

    // 4. Aero en carbono con labio dorado, para que el mármol no se vea todo blanco
    const splitter = new THREE.Mesh(new THREE.BoxGeometry(W + 0.02, 0.03, 0.30), carbono);
    splitter.position.set(0, 0.13, 2.45);
    g.add(splitter);

    const labioOro = new THREE.Mesh(new THREE.BoxGeometry(W, 0.012, 0.04), oro);
    labioOro.position.set(0, 0.15, 2.60);
    g.add(labioOro);

    const faldon = new THREE.Mesh(new THREE.BoxGeometry(W + 0.04, 0.05, 2.00), carbono);
    faldon.position.set(0, 0.15, 0);
    g.add(faldon);

    const difusor = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.18, 0.20), carbono);
    difusor.position.set(0, 0.24, -2.48);
    g.add(difusor);

    [-0.35, 0, 0.35].forEach((ax) => {
      const aleta = new THREE.Mesh(new THREE.BoxGeometry(0.024, 0.14, 0.22), oro);
      aleta.position.set(ax, 0.22, -2.52);
      g.add(aleta);
    });

    // 5. Parrilla dorada con fondo mármol oscuro
    const parrilla = new THREE.Mesh(new THREE.BoxGeometry(0.70, 0.20, 0.07), marmolOscuro);
    parrilla.position.set(0, 0.45, 2.56);
    g.add(parrilla);

    const marcoSup = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.025, 0.075), oro);
    marcoSup.position.set(0, 0.56, 2.56);
    g.add(marcoSup);

    const marcoInf = new THREE.Mesh(new THREE.BoxGeometry(0.76, 0.025, 0.075), oro);
    marcoInf.position.set(0, 0.34, 2.56);
    g.add(marcoInf);

    // Escudo Aurelion en oro sobre el capó de mármol
    const escudo = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.16, 0.01), oro);
    escudo.position.set(0, 0.80, 2.10);
    escudo.rotation.x = -0.25;
    g.add(escudo);

    // 6. Faros, laterales y trasera con oro
    const geoFaro = new THREE.CylinderGeometry(0.11, 0.11, 0.06, 12);
    [-1, 1].forEach((lado) => {
      const carcasa = new THREE.Mesh(geoFaro, carbono);
      carcasa.rotation.x = Math.PI / 2;
      carcasa.position.set(lado * 0.68, 0.60, 2.50);
      g.add(carcasa);

      const faro = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.085, 0.065, 12), m.faroDelMat);
      faro.rotation.x = Math.PI / 2;
      faro.position.set(lado * 0.68, 0.60, 2.51);
      g.add(faro);

      // Veta dorada lateral, como si fuera una veta del mármol que recorre el auto
      const vetaOro = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.018, 2.20), oro);
      vetaOro.position.set(lado * (W * 0.5 + 0.012), 0.62, 0);
      g.add(vetaOro);

      const tomaLat = new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.28, 0.65), carbono);
      tomaLat.position.set(lado * (W * 0.5 + 0.01), 0.50, -0.30);
      g.add(tomaLat);
    });

    const cavidadTras = new THREE.Mesh(new THREE.BoxGeometry(1.70, 0.20, 0.07), carbono);
    cavidadTras.position.set(0, 0.62, -2.50);
    g.add(cavidadTras);

    const barraTras = new THREE.Mesh(new THREE.BoxGeometry(1.72, 0.04, 0.08), m.faroTrasMat);
    barraTras.position.set(0, 0.74, -2.52);
    g.add(barraTras);

    const placaTras = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.04, 0.01), oro);
    placaTras.position.set(0, 0.52, -2.54);
    g.add(placaTras);

    [-0.18, 0.18].forEach((ax) => {
      const escape = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 12), oro);
      escape.rotation.x = Math.PI / 2;
      escape.position.set(ax, 0.30, -2.54);
      g.add(escape);
    });

    // 7. Espejos en mármol
    C.agregarEspejos(g, W * 0.48, 0.92, 0.50, marmol);

    // 8. Ruedas de 10 rayos doradas + centro en mármol
    const xRueda = W * 0.5 - 0.16;
    [
      { x:  xRueda, z:  ejeZ, lado:  1 },
      { x: -xRueda, z:  ejeZ, lado: -1 },
      { x:  xRueda, z: -ejeZ, lado:  1 },
      { x: -xRueda, z: -ejeZ, lado: -1 }
    ].forEach((pos) => {
      const rueda = C.crearRueda({
        radio: rRueda, ancho: 0.28, lado: pos.lado,
        rayos: 10, colorLlanta: 0xd8b36a, colorCaliper: 0xd8b36a
      });
      rueda.position.set(pos.x, rRueda, pos.z);
      g.add(rueda);
    });

    C.agregarSombraContacto(g, W, 5.00);
    return g;
  }

  C.registrar({
    codigo: 'A15',
    categoria: 'autos',
    archivo: 'autos/auto15.js',
    nombre: 'Aurelion Marmo',
    subtitulo: 'Edición mármol · Blanco Carrara y oro',
    largo: 5.00,
    ancho: 2.02,
    alto: 1.30,
    crear: crearAuto15
  });
})();
