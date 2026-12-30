import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { setMaxAnisotropy } from './items/utils.js';

export class Stage {
  constructor(canvas) {
    this.canvas = canvas;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'high-performance' });
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, coarse ? 1.8 : 2);
    this.renderer.setPixelRatio(this.pixelRatio);
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.06;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    setMaxAnisotropy(this.renderer.capabilities.getMaxAnisotropy());

    this.scene = new THREE.Scene();
    this.camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
    this.target = new THREE.Vector3(0, -0.02, 0);
    this.plateTop = -1.28;
    this.baseDistance = 10.2;
    this.camera.position.set(0, 1.52, 10.12);
    this.camera.lookAt(this.target);
    this.camera.layers.enable(1);
    this.scene.add(this.camera);

    this.controls = new OrbitControls(this.camera, canvas);
    this.controls.target.copy(this.target);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.075;
    this.controls.enablePan = false;
    this.controls.enableZoom = false;
    this.controls.rotateSpeed = 0.62;
    this.controls.autoRotateSpeed = 0.56;
    this.controls.minPolarAngle = Math.PI * 0.27;
    this.controls.maxPolarAngle = Math.PI * 0.515;
    this.controls.minDistance = 4;
    this.controls.maxDistance = 30;
    this.controls.update();
    this.controls.saveState();

    this._makeEnvironment();
    this._makeLights();
    this._makePlate();
    this._makeDust();

    this._ro = new ResizeObserver(() => this.resize());
    this._ro.observe(canvas.parentElement || canvas);
    this.resize();
  }

  _makeEnvironment() {
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const room = new RoomEnvironment();
    this.envMap = pmrem.fromScene(room, 0.04).texture;
    this.scene.environment = this.envMap;
    this.scene.environmentIntensity = 0.46;
    room.dispose?.();
    pmrem.dispose();
  }

  _makeLights() {
    const hemi = new THREE.HemisphereLight(0xfff6e9, 0x8d7b68, 0.72);
    this.scene.add(hemi);
    const key = new THREE.DirectionalLight(0xfff2dd, 2.45);
    key.position.set(-3.8, 7.2, 5.4);
    key.castShadow = true;
    const coarse = window.matchMedia && window.matchMedia('(pointer: coarse)').matches;
    key.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048);
    key.shadow.camera.left = -4.2; key.shadow.camera.right = 4.2; key.shadow.camera.top = 4.6; key.shadow.camera.bottom = -4.2;
    key.shadow.camera.near = 0.5; key.shadow.camera.far = 24;
    key.shadow.bias = -0.0004; key.shadow.normalBias = 0.035; key.shadow.radius = 3;
    key.target.position.set(0, 0, 0); this.scene.add(key.target);
    this.scene.add(key);
    const rimWarm = new THREE.DirectionalLight(0xffb59f, 1.65);
    rimWarm.position.set(4.5, 3.0, -4.2); rimWarm.target.position.set(0, 0.1, 0); this.scene.add(rimWarm.target); this.scene.add(rimWarm);
    const rimCool = new THREE.DirectionalLight(0xb9ddff, 1.1);
    rimCool.position.set(-4.6, 2.3, -3.2); rimCool.target.position.set(0, 0.1, 0); this.scene.add(rimCool.target); this.scene.add(rimCool);
    const fill = new THREE.DirectionalLight(0xffe8ce, 0.52);
    fill.position.set(4.0, 1.0, 5.0); fill.target.position.set(0, 0, 0); this.scene.add(fill.target); this.scene.add(fill);
  }

  _makePlate() {
    const plate = new THREE.Group(); plate.position.y = this.plateTop;
    const profile = [[0, -0.3], [1.38, -0.3], [1.62, -0.285], [1.75, -0.23], [1.84, -0.15], [1.88, -0.075], [1.875, -0.02], [1.83, 0.035], [1.75, 0.06], [1.67, 0.053], [1.6, 0.028], [1.5, 0.008], [0, 0]];
    const geo = new THREE.LatheGeometry(profile.map((p) => new THREE.Vector2(p[0], p[1])), 128);
    const mat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#fff1df'), roughness: 0.235, clearcoat: 0.68, clearcoatRoughness: 0.2, sheen: 0.2, sheenColor: new THREE.Color('#ffe5cb'), side: THREE.DoubleSide });
    const top = new THREE.Mesh(geo, mat); top.receiveShadow = true; top.castShadow = true; plate.add(top);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.43, 0.17, 80, 1), new THREE.MeshPhysicalMaterial({ color: new THREE.Color('#e7cfb4'), roughness: 0.38, clearcoat: 0.3, clearcoatRoughness: 0.35 })); foot.position.y = -0.36; foot.castShadow = true; plate.add(foot);
    const accent = new THREE.Mesh(new THREE.TorusGeometry(1.595, 0.015, 8, 128), new THREE.MeshStandardMaterial({ color: new THREE.Color('#e89b63'), roughness: 0.45 })); accent.rotation.x = Math.PI / 2; accent.position.y = 0.037; accent.castShadow = false; plate.add(accent);
    const accent2 = new THREE.Mesh(new THREE.TorusGeometry(1.77, 0.008, 8, 128), new THREE.MeshStandardMaterial({ color: new THREE.Color('#cfa887'), roughness: 0.5 })); accent2.rotation.x = Math.PI / 2; accent2.position.y = 0.071; accent2.castShadow = false; plate.add(accent2);
    const tickMat = new THREE.MeshBasicMaterial({ color: 0x6a543c, transparent: true, opacity: 0.28, depthWrite: false });
    const tickGeo = new THREE.PlaneGeometry(0.018, 0.075);
    for (let i = 0; i < 36; i++) { const a = (i / 36) * Math.PI * 2; const t = new THREE.Mesh(tickGeo, tickMat); const long = i % 3 === 0; t.scale.y = long ? 1.3 : 0.7; t.position.set(Math.cos(a) * 1.68, 0.039, Math.sin(a) * 1.68); t.rotation.x = -Math.PI / 2; t.rotation.z = -a + Math.PI / 2; t.castShadow = false; plate.add(t); }
    this.scene.add(plate); this.plate = plate;
    const ground = new THREE.Mesh(new THREE.PlaneGeometry(18, 18), new THREE.ShadowMaterial({ opacity: 0.2, color: 0x5b3c22 }));
    ground.rotation.x = -Math.PI / 2; ground.position.y = this.plateTop - 0.45; ground.receiveShadow = true; this.scene.add(ground); this.ground = ground;
  }

  _makeDust() {
    const c = document.createElement('canvas'); c.width = c.height = 48; const x = c.getContext('2d'); const grd = x.createRadialGradient(24, 24, 0, 24, 24, 24); grd.addColorStop(0, 'rgba(255,255,255,1)'); grd.addColorStop(0.3, 'rgba(255,255,255,0.75)'); grd.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = grd; x.fillRect(0, 0, 48, 48);
    const tex = new THREE.CanvasTexture(c);
    const count = 34; const pos = new Float32Array(count * 3); let seed = 9; const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
    for (let i = 0; i < count; i++) { pos[i * 3] = (rnd() - 0.5) * 6.8; pos[i * 3 + 1] = -1.2 + rnd() * 4.6; pos[i * 3 + 2] = -3.0 + rnd() * 5.0; }
    const geo = new THREE.BufferGeometry(); geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.dust = new THREE.Points(geo, new THREE.PointsMaterial({ map: tex, color: 0xffc58e, size: 0.075, sizeAttenuation: true, transparent: true, opacity: 0.42, depthWrite: false, alphaTest: 0.01 }));
    this.dustBase = pos.slice(); this.scene.add(this.dust);
  }

  updateDust(time) {
    if (!this.dust) return; const p = this.dust.geometry.attributes.position;
    for (let i = 0; i < p.count; i++) { p.setY(i, this.dustBase[i * 3 + 1] + Math.sin(time * 0.22 + i) * 0.11); p.setX(i, this.dustBase[i * 3] + Math.sin(time * 0.12 + i * 1.7) * 0.08); }
    p.needsUpdate = true; this.dust.rotation.y = Math.sin(time * 0.04) * 0.08;
  }

  resize() {
    const canvas = this.canvas; const parent = canvas.parentElement || document.body;
    const w = Math.max(1, parent.clientWidth); const h = Math.max(1, parent.clientHeight);
    if (this._w === w && this._h === h && this._dpr === this.renderer.getPixelRatio()) return;
    this._w = w; this._h = h; this._dpr = this.renderer.getPixelRatio();
    this.renderer.setSize(w, h, false); this.camera.aspect = w / h;
    const newDist = Math.max(9.8, 7.12 / Math.max(0.35, this.camera.aspect));
    const oldDir = this.camera.position.clone().sub(this.controls.target);
    if (oldDir.lengthSq() < 0.001) oldDir.set(0, 1.52, 10.12);
    oldDir.normalize();
    this.baseDistance = newDist; this.camera.position.copy(this.controls.target).addScaledVector(oldDir, newDist);
    this.camera.updateProjectionMatrix(); this.controls.update();
  }

  setAutoRotate(enabled) { this.controls.autoRotate = !!enabled; }
  render() { this.renderer.render(this.scene, this.camera); }
}
