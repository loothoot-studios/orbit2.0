// personajes/personaje2.js — P2 Corredor Urbano (más humano, más relleno, estilo Subway / Battle Royale, usa VEHICULO_CORE)
(function(){
  const C = window.VEHICULO_CORE;
  function crearPersonaje2(){
    const g = new THREE.Group();
    const m = C.materiales();
    const piel = new THREE.MeshStandardMaterial({color:0xe8b98a, roughness:0.55});
    const peloMat = new THREE.MeshStandardMaterial({color:0x2b1a10, roughness:0.85});
    const hoodie = new THREE.MeshStandardMaterial({color:0x14b8a6, roughness:0.75}); // turquesa
    const hoodieOsc = new THREE.MeshStandardMaterial({color:0x0f766e, roughness:0.8});
    const pantalon = new THREE.MeshStandardMaterial({color:0x1e3a8a, roughness:0.8});
    const zapaBlanca = new THREE.MeshStandardMaterial({color:0xf8fafc, roughness:0.4});
    const zapaRoja = new THREE.MeshStandardMaterial({color:0xdc2626, roughness:0.5});
    const gorra = new THREE.MeshStandardMaterial({color:0xf97316, roughness:0.6}); // naranja
    const mochila = new THREE.MeshStandardMaterial({color:0xef4444, roughness:0.7});
    const blanco = new THREE.MeshStandardMaterial({color:0xffffff, roughness:0.5});

    function esfera(r, mat, x,y,z, sx=1, sy=1, sz=1, sombra=false){
      const s = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), mat);
      s.position.set(x,y,z); s.scale.set(sx,sy,sz); s.castShadow = sombra; g.add(s); return s;
    }
    function cilindro(r1,r2,h, mat, x,y,z, sombra=false){
      const c = new THREE.Mesh(new THREE.CylinderGeometry(r1,r2,h,12), mat);
      c.position.set(x,y,z); c.castShadow = sombra; g.add(c); return c;
    }
    function caja(w,h,d, mat, x,y,z, sombra=false){
      const b = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), mat);
      b.position.set(x,y,z); b.castShadow = sombra; g.add(b); return b;
    }

    // ===== PIERNAS MÁS RELLENAS, NO PALITOS =====
    [-0.16, 0.16].forEach(x=>{
      // Muslo redondo
      esfera(0.14, pantalon, x, 0.78, 0, 1, 1.35, 1, true);
      cilindro(0.13, 0.11, 0.32, pantalon, x, 0.62, 0);
      // Rodilla
      esfera(0.12, pantalon, x, 0.46, 0.02, 1, 1, 1);
      // Pantorrilla
      cilindro(0.11, 0.09, 0.30, pantalon, x, 0.28, 0);
      // Zapatilla gordita tipo runner
      const zap = caja(0.20, 0.13, 0.38, zapaBlanca, x, 0.07, 0.06, true);
      // Punta roja
      esfera(0.10, zapaRoja, x, 0.07, 0.24, 1, 0.65, 1);
      // Suela
      caja(0.21, 0.04, 0.40, zapaRoja, x, 0.02, 0.06);
    });

    // ===== CADERA / TORSO REDONDO =====
    esfera(0.30, pantalon, 0, 0.98, 0, 1.15, 0.75, 0.85, true); // cadera
    esfera(0.36, hoodie, 0, 1.28, 0, 1.15, 1.15, 0.85, true); // panza / pecho hoodie
    esfera(0.34, hoodie, 0, 1.48, 0, 1.20, 0.85, 0.85); // pecho alto
    // Bolsillo canguro del hoodie
    caja(0.32, 0.22, 0.06, hoodieOsc, 0, 1.18, 0.30);
    // Cierre
    caja(0.02, 0.45, 0.02, blanco, 0, 1.32, 0.32);
    // Capucha atrás
    esfera(0.28, hoodieOsc, 0, 1.62, -0.18, 1.1, 0.65, 0.6);

    // ===== HOMBROS Y BRAZOS RELLENOS =====
    [-0.42, 0.42].forEach(x=>{
      esfera(0.15, hoodie, x, 1.58, 0, 1, 1, 1, true); // hombro
      cilindro(0.11, 0.10, 0.32, hoodie, x, 1.36, 0); // brazo alto
      esfera(0.10, hoodie, x, 1.20, 0); // codo
      cilindro(0.10, 0.09, 0.28, hoodieOsc, x, 1.02, 0.02); // antebrazo
      esfera(0.11, piel, x, 0.82, 0.02, 1, 1, 1); // mano redonda
    });

    // ===== CABEZA MÁS HUMANA, NO CUADRADA =====
    esfera(0.27, piel, 0, 1.92, 0, 0.95, 1.05, 0.92, true); // cabeza
    // Orejas
    esfera(0.06, piel, -0.25, 1.92, 0);
    esfera(0.06, piel, 0.25, 1.92, 0);
    // Nariz chiquita
    esfera(0.035, piel, 0, 1.90, 0.26, 1, 1.2, 1);
    // Ojos grandes estilo cartoon, no puntitos
    [-0.09, 0.09].forEach(x=>{
      esfera(0.045, blanco, x, 1.96, 0.23, 1, 1.3, 0.5);
      const pup = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 8), m.negroMateMat);
      pup.position.set(x, 1.96, 0.26); g.add(pup);
      // Ceja
      caja(0.08, 0.015, 0.01, peloMat, x, 2.04, 0.25);
    });
    // Sonrisa
    const boca = new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.012, 6, 12, Math.PI), m.negroMateMat);
    boca.position.set(0, 1.83, 0.24); boca.rotation.x = Math.PI; boca.rotation.z = Math.PI; g.add(boca);
    // Pelo a los costados
    esfera(0.26, peloMat, 0, 1.98, -0.08, 1, 0.85, 1);
    // Gorra naranja para atrás, estilo corredor
    esfera(0.28, gorra, 0, 2.08, -0.02, 1, 0.55, 1, true);
    caja(0.30, 0.03, 0.18, gorra, 0, 2.06, -0.30); // visera atrás

    // ===== MOCHILA ROJA =====
    caja(0.42, 0.50, 0.18, mochila, 0, 1.35, -0.30, true);
    esfera(0.18, mochila, 0, 1.58, -0.32, 1, 0.7, 0.6);
    caja(0.44, 0.06, 0.19, blanco, 0, 1.38, -0.30); // tira blanca
    // Correas
    [-0.18, 0.18].forEach(x=>{ caja(0.06, 0.35, 0.02, m.negroMateMat, x, 1.55, 0.28); });

    C.agregarSombraContacto(g, 1.3, 1.3);
    return g;
  }
  C.registrar({codigo:'P2', categoria:'personajes', archivo:'personajes/personaje2.js', nombre:'Corredor Urbano', subtitulo:'Estilo Subway / Battle Royale · Hoodie turquesa y gorra', largo:1.0, ancho:1.0, alto:2.20, crear:crearPersonaje2});
})();
