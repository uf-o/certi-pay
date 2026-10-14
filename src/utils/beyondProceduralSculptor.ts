import * as THREE from 'three';
import { Beyond3DItem, BeyondModelParams } from '../types.js';

export interface SculptResult {
  group: THREE.Group;
  primaryMesh: THREE.Mesh | null;
  coreMesh: THREE.Mesh | null;
  rings: THREE.Mesh[];
  animatables: {
    object: THREE.Object3D;
    type: 'rotate_x' | 'rotate_y' | 'rotate_z' | 'float_y' | 'pulse_core';
    speed: number;
    baseY?: number;
  }[];
}

export class BeyondProceduralSculptor {
  /**
   * Create standard Certified Beyond 2126 materials
   */
  public static createMaterials(params: BeyondModelParams) {
    let mainColor = 0xffffff;
    let metalness = 0.2;
    let roughness = 0.12;

    if (params.materialFinish === 'titanium_brushed') {
      mainColor = 0xe2e8f0;
      metalness = 0.7;
      roughness = 0.25;
    } else if (params.materialFinish === 'obsidian_black') {
      mainColor = 0x0f172a;
      metalness = 0.5;
      roughness = 0.08;
    }

    const bodyMat = new THREE.MeshStandardMaterial({
      color: mainColor,
      metalness: metalness,
      roughness: roughness,
      wireframe: params.wireframe,
      side: THREE.DoubleSide
    });

    // Energy Colors based on Certified Chart
    let energyHex = 0x2563eb; // Royal Blue
    if (params.energyColor === 'success_green') energyHex = 0x059669;
    if (params.energyColor === 'ultraviolet') energyHex = 0x8b5cf6;
    if (params.energyColor === 'pure_white') energyHex = 0xffffff;

    const ringMat = new THREE.MeshStandardMaterial({
      color: energyHex,
      emissive: energyHex,
      emissiveIntensity: 0.85 * (params.coreIntensity || 1),
      roughness: 0.15,
      metalness: 0.3,
      transparent: true,
      opacity: 0.88,
      wireframe: params.wireframe
    });

    const coreMat = new THREE.MeshStandardMaterial({
      color: energyHex,
      emissive: energyHex,
      emissiveIntensity: 1.4 * (params.coreIntensity || 1),
      roughness: 0.0,
      metalness: 0.1,
      transparent: true,
      opacity: 0.95,
      wireframe: params.wireframe
    });

    const smokedGlassMat = new THREE.MeshStandardMaterial({
      color: 0x0f172a,
      roughness: 0.05,
      metalness: 0.4,
      transparent: true,
      opacity: 0.7,
      wireframe: params.wireframe
    });

    const chromeMat = new THREE.MeshStandardMaterial({
      color: 0xf1f5f9,
      metalness: 0.9,
      roughness: 0.1,
      wireframe: params.wireframe
    });

    return { bodyMat, ringMat, coreMat, smokedGlassMat, chromeMat, energyHex };
  }

  /**
   * Main sculptor entry point: builds procedural 3D model based on item archetype and params
   */
  public static sculpt(item: Beyond3DItem, params: BeyondModelParams): SculptResult {
    const group = new THREE.Group();
    group.name = `Beyond2126_${item.modelCode}`;

    const mats = this.createMaterials(params);
    const rings: THREE.Mesh[] = [];
    const animatables: SculptResult['animatables'] = [];
    let primaryMesh: THREE.Mesh | null = null;
    let coreMesh: THREE.Mesh | null = null;

    const {
      bodyLength = 4,
      bodyWidth = 1.5,
      ringRadius = 1.6,
      ringCount = 2,
      coreType = 'spherical'
    } = params;

    // Archetype Switcher
    switch (item.sculptArchetype) {
      case 'manta_ship': {
        // Monocoque Swept Wings + Central Fuselage
        const bodyGeo = new THREE.ConeGeometry(bodyWidth * 1.6, bodyLength, 32);
        bodyGeo.rotateX(Math.PI / 2);
        bodyGeo.scale(1.8, 0.35, 1.0);
        primaryMesh = new THREE.Mesh(bodyGeo, mats.bodyMat);
        group.add(primaryMesh);

        // Cockpit Canopy (smoked glass)
        const canopyGeo = new THREE.SphereGeometry(bodyWidth * 0.45, 32, 16);
        canopyGeo.scale(0.8, 0.4, 2.2);
        const canopy = new THREE.Mesh(canopyGeo, mats.smokedGlassMat);
        canopy.position.set(0, 0.35, 0.4);
        group.add(canopy);

        // Trailing fin tips
        const leftWing = new THREE.Mesh(
          new THREE.BoxGeometry(0.1, 0.05, bodyLength * 0.8),
          mats.chromeMat
        );
        leftWing.position.set(bodyWidth * 1.8, 0.05, -0.4);
        leftWing.rotation.y = 0.25;
        group.add(leftWing);

        const rightWing = leftWing.clone();
        rightWing.position.set(-bodyWidth * 1.8, 0.05, -0.4);
        rightWing.rotation.y = -0.25;
        group.add(rightWing);

        // Core Reactor
        coreMesh = this.createCore(coreType, mats.coreMat, 0.55);
        coreMesh.position.set(0, 0.1, -bodyLength * 0.25);
        group.add(coreMesh);
        break;
      }

      case 'speeder': {
        // Sleek Capsule Fuselage
        const capsuleGeo = new THREE.CapsuleGeometry(bodyWidth * 0.45, bodyLength * 0.7, 32, 32);
        capsuleGeo.rotateX(Math.PI / 2);
        primaryMesh = new THREE.Mesh(capsuleGeo, mats.bodyMat);
        group.add(primaryMesh);

        // Lateral fins
        const finGeo = new THREE.BoxGeometry(bodyWidth * 1.6, 0.06, bodyLength * 0.35);
        const fin = new THREE.Mesh(finGeo, mats.bodyMat);
        fin.position.set(0, -0.1, -0.3);
        group.add(fin);

        // Front intake / lens
        const lensGeo = new THREE.CylinderGeometry(bodyWidth * 0.3, bodyWidth * 0.35, 0.2, 32);
        lensGeo.rotateX(Math.PI / 2);
        const lens = new THREE.Mesh(lensGeo, mats.smokedGlassMat);
        lens.position.set(0, 0.05, bodyLength * 0.45);
        group.add(lens);

        // Core
        coreMesh = this.createCore(coreType, mats.coreMat, 0.5);
        coreMesh.position.set(0, 0.2, 0);
        group.add(coreMesh);
        break;
      }

      case 'drone_calmar': {
        // Teardrop dome
        const domeGeo = new THREE.SphereGeometry(bodyWidth * 0.65, 32, 24);
        domeGeo.scale(1.0, 1.3, 1.0);
        primaryMesh = new THREE.Mesh(domeGeo, mats.bodyMat);
        group.add(primaryMesh);

        // Deep obsidian eye
        const eyeGeo = new THREE.SphereGeometry(bodyWidth * 0.35, 32, 16);
        const eye = new THREE.Mesh(eyeGeo, mats.smokedGlassMat);
        eye.position.set(0, 0, bodyWidth * 0.45);
        group.add(eye);

        // Sensor filaments trailing down
        for (let i = 0; i < 6; i++) {
          const angle = (i / 6) * Math.PI * 2;
          const filGeo = new THREE.CylinderGeometry(0.02, 0.005, bodyLength * 0.6, 12);
          const fil = new THREE.Mesh(filGeo, mats.chromeMat);
          fil.position.set(Math.cos(angle) * 0.45, -bodyLength * 0.4, Math.sin(angle) * 0.45);
          fil.rotation.x = Math.sin(angle) * 0.15;
          fil.rotation.z = -Math.cos(angle) * 0.15;
          group.add(fil);
        }

        // Central core inside
        coreMesh = this.createCore(coreType, mats.coreMat, 0.4);
        coreMesh.position.set(0, 0.1, 0);
        group.add(coreMesh);
        break;
      }

      case 'weapon_neutralizer': {
        // Organic Calmar Shape
        const barrelGeo = new THREE.CylinderGeometry(bodyWidth * 0.25, bodyWidth * 0.4, bodyLength * 0.8, 32);
        barrelGeo.rotateX(Math.PI / 2);
        primaryMesh = new THREE.Mesh(barrelGeo, mats.bodyMat);
        group.add(primaryMesh);

        // Handle monobloc
        const handleGeo = new THREE.BoxGeometry(bodyWidth * 0.25, 0.8, 0.35);
        const handle = new THREE.Mesh(handleGeo, mats.bodyMat);
        handle.position.set(0, -0.6, -bodyLength * 0.2);
        handle.rotation.x = 0.25;
        group.add(handle);

        // Double Collimator Lens
        const colGeo = new THREE.TorusGeometry(bodyWidth * 0.3, 0.04, 16, 32);
        const collimator = new THREE.Mesh(colGeo, mats.ringMat);
        collimator.position.set(0, 0, bodyLength * 0.42);
        group.add(collimator);

        // Visible Power Core
        coreMesh = this.createCore(coreType, mats.coreMat, 0.35);
        coreMesh.position.set(0, 0.1, 0);
        group.add(coreMesh);
        break;
      }

      case 'scanner_medical': {
        // Outer Torus Ring Frame
        const frameGeo = new THREE.TorusGeometry(ringRadius * 0.8, 0.12, 32, 64);
        primaryMesh = new THREE.Mesh(frameGeo, mats.bodyMat);
        group.add(primaryMesh);

        // Floating central sensor core
        coreMesh = this.createCore('crystalline', mats.coreMat, 0.45);
        group.add(coreMesh);

        // Cross brackets
        const crossGeo = new THREE.CylinderGeometry(0.02, 0.02, ringRadius * 1.5, 16);
        const hBar = new THREE.Mesh(crossGeo, mats.chromeMat);
        hBar.rotation.z = Math.PI / 2;
        group.add(hBar);

        const vBar = new THREE.Mesh(crossGeo, mats.chromeMat);
        group.add(vBar);
        break;
      }

      case 'levitating_seat': {
        // S-Curve Seat Contour
        const curve = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(0, 1.2, -0.8),
          new THREE.Vector3(0, 0.2, -0.6),
          new THREE.Vector3(0, -0.4, 0.8)
        );
        const tubeGeo = new THREE.TubeGeometry(curve, 32, bodyWidth * 0.45, 16, false);
        tubeGeo.scale(1.2, 1, 1);
        primaryMesh = new THREE.Mesh(tubeGeo, mats.bodyMat);
        group.add(primaryMesh);

        // Floating base disc
        const baseDisc = new THREE.Mesh(
          new THREE.CylinderGeometry(bodyWidth * 0.8, bodyWidth * 0.8, 0.08, 32),
          mats.chromeMat
        );
        baseDisc.position.set(0, -0.8, 0);
        group.add(baseDisc);

        // Base Glow Ring
        const glowRing = new THREE.Mesh(
          new THREE.TorusGeometry(bodyWidth * 0.85, 0.04, 16, 64),
          mats.ringMat
        );
        glowRing.rotation.x = Math.PI / 2;
        glowRing.position.set(0, -0.76, 0);
        group.add(glowRing);

        coreMesh = this.createCore('spherical', mats.coreMat, 0.3);
        coreMesh.position.set(0, -0.2, 0);
        group.add(coreMesh);
        break;
      }

      case 'character_pilot':
      case 'character_scientist':
      case 'character_diplomat':
      case 'character_android': {
        // Humanoid Slender Silhouette
        // Torso / Chest
        const torsoGeo = new THREE.CapsuleGeometry(0.35, 0.9, 16, 32);
        primaryMesh = new THREE.Mesh(torsoGeo, mats.bodyMat);
        primaryMesh.position.set(0, 0.2, 0);
        group.add(primaryMesh);

        // Head / Helmet
        const headGeo = new THREE.SphereGeometry(0.24, 32, 24);
        const head = new THREE.Mesh(headGeo, mats.bodyMat);
        head.position.set(0, 1.05, 0);
        group.add(head);

        // Visor / Lens Face
        const visorGeo = new THREE.SphereGeometry(0.2, 24, 16);
        visorGeo.scale(0.85, 0.55, 0.6);
        const visor = new THREE.Mesh(visorGeo, mats.smokedGlassMat);
        visor.position.set(0, 1.05, 0.16);
        group.add(visor);

        // Slender Legs
        const legLeft = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 1.1, 12, 24), mats.bodyMat);
        legLeft.position.set(-0.22, -0.9, 0);
        group.add(legLeft);

        const legRight = legLeft.clone();
        legRight.position.set(0.22, -0.9, 0);
        group.add(legRight);

        // Slender Arms with Data Lines
        const armLeft = new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.9, 12, 24), mats.bodyMat);
        armLeft.position.set(-0.52, 0.1, 0);
        group.add(armLeft);

        const armRight = armLeft.clone();
        armRight.position.set(0.52, 0.1, 0);
        group.add(armRight);

        // Glowing Wrist Band
        const wristBand = new THREE.Mesh(new THREE.TorusGeometry(0.11, 0.02, 12, 24), mats.ringMat);
        wristBand.position.set(-0.52, -0.3, 0);
        group.add(wristBand);

        // Core / Chest Pectoral Seal
        coreMesh = this.createCore(coreType, mats.coreMat, 0.18);
        coreMesh.position.set(0, 0.35, 0.32);
        group.add(coreMesh);
        break;
      }

      case 'creature_feline': {
        // Articulated Sleek Feline Body
        const spineGeo = new THREE.CapsuleGeometry(0.35, 1.8, 16, 32);
        spineGeo.rotateZ(Math.PI / 2);
        primaryMesh = new THREE.Mesh(spineGeo, mats.bodyMat);
        group.add(primaryMesh);

        // Feline Head
        const headGeo = new THREE.ConeGeometry(0.35, 0.6, 24);
        headGeo.rotateZ(-Math.PI / 2);
        const head = new THREE.Mesh(headGeo, mats.bodyMat);
        head.position.set(1.2, 0.25, 0);
        group.add(head);

        // Dual Blue Lens Eyes
        const eyeLeft = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 16), mats.coreMat);
        eyeLeft.position.set(1.35, 0.35, 0.15);
        group.add(eyeLeft);

        const eyeRight = eyeLeft.clone();
        eyeRight.position.set(1.35, 0.35, -0.15);
        group.add(eyeRight);

        // 4 Floating Magnetic Leg Struts
        const legPositions = [
          [0.7, -0.6, 0.35],
          [0.7, -0.6, -0.35],
          [-0.7, -0.6, 0.35],
          [-0.7, -0.6, -0.35]
        ];
        legPositions.forEach(pos => {
          const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.03, 0.8, 16), mats.chromeMat);
          leg.position.set(pos[0], pos[1], pos[2]);
          leg.rotation.z = 0.15;
          group.add(leg);

          // Magnetic floating paw ring
          const pawRing = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.02, 12, 24), mats.ringMat);
          pawRing.rotation.x = Math.PI / 2;
          pawRing.position.set(pos[0], pos[1] - 0.45, pos[2]);
          group.add(pawRing);
        });

        // Dorsal Energy Line
        coreMesh = this.createCore('cylindrical', mats.coreMat, 0.2);
        coreMesh.scale.set(1, 0.3, 4);
        coreMesh.position.set(0, 0.36, 0);
        group.add(coreMesh);
        break;
      }

      case 'creature_manta': {
        // Organic Manta Wing Shape
        const wingShape = new THREE.Shape();
        wingShape.moveTo(0, 2.4);
        wingShape.bezierCurveTo(1.6, 1.8, 3.4, 0.2, 3.6, -0.6);
        wingShape.bezierCurveTo(2.4, -0.8, 1.2, -1.6, 0, -2.2);
        wingShape.bezierCurveTo(-1.2, -1.6, -2.4, -0.8, -3.6, -0.6);
        wingShape.bezierCurveTo(-3.4, 0.2, -1.6, 1.8, 0, 2.4);

        const extrudeSettings = { depth: 0.25, bevelEnabled: true, bevelSegments: 6, steps: 1, bevelSize: 0.1, bevelThickness: 0.1 };
        const wingGeo = new THREE.ExtrudeGeometry(wingShape, extrudeSettings);
        wingGeo.rotateX(Math.PI / 2);
        wingGeo.scale(0.8, 0.8, 0.8);
        primaryMesh = new THREE.Mesh(wingGeo, mats.bodyMat);
        group.add(primaryMesh);

        // Glowing Ventral Core
        coreMesh = this.createCore('spherical', mats.coreMat, 0.65);
        coreMesh.position.set(0, -0.15, 0);
        group.add(coreMesh);
        break;
      }

      case 'creature_avian': {
        // Avian Fuselage + Translucent Wings
        const bodyGeo = new THREE.ConeGeometry(0.35, 1.8, 24);
        bodyGeo.rotateZ(Math.PI / 2);
        primaryMesh = new THREE.Mesh(bodyGeo, mats.bodyMat);
        group.add(primaryMesh);

        // Wing Blades
        const leftWing = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.04, 0.5), mats.chromeMat);
        leftWing.position.set(0, 0.1, 0.85);
        leftWing.rotation.y = 0.2;
        group.add(leftWing);

        const rightWing = leftWing.clone();
        rightWing.position.set(0, 0.1, -0.85);
        rightWing.rotation.y = -0.2;
        group.add(rightWing);

        // Chest Ring
        const chestRing = new THREE.Mesh(new THREE.TorusGeometry(0.35, 0.04, 16, 32), mats.ringMat);
        chestRing.position.set(0.3, -0.2, 0);
        group.add(chestRing);

        coreMesh = this.createCore('spherical', mats.coreMat, 0.25);
        coreMesh.position.set(0.3, -0.1, 0);
        group.add(coreMesh);
        break;
      }

      case 'creature_cephalopod': {
        // Abyssal Squid Mantle
        const mantleGeo = new THREE.ConeGeometry(0.7, 2.4, 32);
        mantleGeo.rotateX(-Math.PI / 2);
        primaryMesh = new THREE.Mesh(mantleGeo, mats.bodyMat);
        group.add(primaryMesh);

        // Head Spherical Bulb
        const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.65, 32, 24), mats.bodyMat);
        bulb.position.set(0, 0, -0.9);
        group.add(bulb);

        // Trailing Tentacles
        for (let i = 0; i < 8; i++) {
          const angle = (i / 8) * Math.PI * 2;
          const tentGeo = new THREE.CylinderGeometry(0.04, 0.01, 2.2, 12);
          const tent = new THREE.Mesh(tentGeo, mats.chromeMat);
          tent.position.set(Math.cos(angle) * 0.45, Math.sin(angle) * 0.45, -2.0);
          tent.rotation.x = Math.PI / 2;
          group.add(tent);

          // Glowing tip
          const tip = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 12), mats.ringMat);
          tip.position.set(Math.cos(angle) * 0.45, Math.sin(angle) * 0.45, -3.1);
          group.add(tip);
        }

        // Ultraviolet Core
        coreMesh = this.createCore('toroidal', mats.coreMat, 0.5);
        coreMesh.position.set(0, 0, 0);
        group.add(coreMesh);
        break;
      }

      case 'arch_monolith_tower': {
        // Soaring Tapered Obelisk
        const towerGeo = new THREE.CylinderGeometry(0.2, 1.2, 6.0, 4);
        towerGeo.rotateY(Math.PI / 4);
        primaryMesh = new THREE.Mesh(towerGeo, mats.bodyMat);
        primaryMesh.position.set(0, 1.0, 0);
        group.add(primaryMesh);

        // Recessed Elliptical Cutout (Smoked glass inner)
        const cutGeo = new THREE.CylinderGeometry(0.1, 0.8, 5.2, 4);
        cutGeo.rotateY(Math.PI / 4);
        const cutMesh = new THREE.Mesh(cutGeo, mats.smokedGlassMat);
        cutMesh.position.set(0, 1.0, 0);
        group.add(cutMesh);

        // Floating base platform
        const baseGeo = new THREE.CylinderGeometry(2.0, 2.4, 0.25, 32);
        const base = new THREE.Mesh(baseGeo, mats.chromeMat);
        base.position.set(0, -2.2, 0);
        group.add(base);

        // Beacon Core on Top
        coreMesh = this.createCore('spherical', mats.coreMat, 0.4);
        coreMesh.position.set(0, 4.1, 0);
        group.add(coreMesh);
        break;
      }

      case 'arch_torus_station': {
        // Large Outer Torus Ring
        const stationGeo = new THREE.TorusGeometry(ringRadius * 1.5, 0.35, 32, 64);
        primaryMesh = new THREE.Mesh(stationGeo, mats.bodyMat);
        group.add(primaryMesh);

        // Inner Floating Glow Ring
        const innerGlow = new THREE.Mesh(
          new THREE.TorusGeometry(ringRadius * 1.0, 0.08, 24, 64),
          mats.ringMat
        );
        group.add(innerGlow);
        rings.push(innerGlow);

        // Central Fusion Hub Orb
        coreMesh = this.createCore('spherical', mats.coreMat, 0.8);
        group.add(coreMesh);

        // 4 Spokes
        for (let i = 0; i < 4; i++) {
          const spokeGeo = new THREE.CylinderGeometry(0.04, 0.04, ringRadius * 2.8, 16);
          const spoke = new THREE.Mesh(spokeGeo, mats.chromeMat);
          spoke.rotation.z = (i / 4) * Math.PI;
          group.add(spoke);
        }
        break;
      }

      case 'arch_biodome': {
        // Parabolic Biodome
        const domeGeo = new THREE.SphereGeometry(ringRadius * 1.3, 32, 24, 0, Math.PI * 2, 0, Math.PI / 2);
        primaryMesh = new THREE.Mesh(domeGeo, mats.smokedGlassMat);
        group.add(primaryMesh);

        // Exterior White Ribs
        for (let i = 0; i < 6; i++) {
          const ribGeo = new THREE.TorusGeometry(ringRadius * 1.3, 0.05, 16, 48, Math.PI);
          ribGeo.rotateY((i / 6) * Math.PI);
          const rib = new THREE.Mesh(ribGeo, mats.bodyMat);
          group.add(rib);
        }

        // Floating base perimeter
        const baseRing = new THREE.Mesh(
          new THREE.TorusGeometry(ringRadius * 1.35, 0.1, 16, 64),
          mats.chromeMat
        );
        baseRing.rotation.x = Math.PI / 2;
        group.add(baseRing);

        // Inner Bioluminescent Tree / Core
        coreMesh = this.createCore('crystalline', mats.coreMat, 0.6);
        coreMesh.position.set(0, 0.4, 0);
        group.add(coreMesh);
        break;
      }

      case 'arch_pylon_conduit':
      default: {
        // Tripod Monocoque Pylon
        const pylonGeo = new THREE.ConeGeometry(0.8, 5.0, 3);
        primaryMesh = new THREE.Mesh(pylonGeo, mats.bodyMat);
        primaryMesh.position.set(0, 0.5, 0);
        group.add(primaryMesh);

        // Plasma Orb at Summit
        coreMesh = this.createCore('spherical', mats.coreMat, 0.6);
        coreMesh.position.set(0, 3.2, 0);
        group.add(coreMesh);

        // Base Ring
        const ringGeo = new THREE.TorusGeometry(1.6, 0.08, 16, 48);
        ringGeo.rotateX(Math.PI / 2);
        const bRing = new THREE.Mesh(ringGeo, mats.ringMat);
        bRing.position.set(0, -1.9, 0);
        group.add(bRing);
        rings.push(bRing);
        break;
      }
    }

    // Add Magnetic Levitation Torus Rings around vehicle/structure
    if (ringCount > 0 && item.sculptArchetype !== 'arch_torus_station') {
      const spacing = bodyLength / (ringCount + 1);
      for (let i = 0; i < ringCount; i++) {
        const ringGeo = new THREE.TorusGeometry(ringRadius, 0.08, 24, 64);
        const ringMesh = new THREE.Mesh(ringGeo, mats.ringMat);
        ringMesh.name = `LevitationRing_${i}`;

        // Orient ring around Z axis or Y axis depending on object orientation
        if (
          item.sculptArchetype === 'speeder' ||
          item.sculptArchetype === 'manta_ship' ||
          item.sculptArchetype === 'creature_manta'
        ) {
          ringMesh.position.set(0, 0, -bodyLength / 2 + spacing * (i + 1));
          ringMesh.rotation.y = 0;
        } else if (item.sculptArchetype === 'arch_monolith_tower') {
          ringMesh.position.set(0, -1.2 + i * 1.8, 0);
          ringMesh.rotation.x = Math.PI / 2;
        } else {
          ringMesh.position.set(0, -0.4 + i * 0.8, 0);
          ringMesh.rotation.x = Math.PI / 2;
        }

        group.add(ringMesh);
        rings.push(ringMesh);

        animatables.push({
          object: ringMesh,
          type: i % 2 === 0 ? 'rotate_z' : 'rotate_x',
          speed: (0.4 + i * 0.2) * (i % 2 === 0 ? 1 : -1)
        });
      }
    }

    // Register Levitation animation on the root group
    if (params.levitationAnimation) {
      animatables.push({
        object: group,
        type: 'float_y',
        speed: 1.5,
        baseY: 0
      });
    }

    // Register Pulse animation on core
    if (params.pulseAnimation && coreMesh) {
      animatables.push({
        object: coreMesh,
        type: 'pulse_core',
        speed: 2.2
      });
    }

    // Apply global scale
    group.scale.set(params.scale || 1, params.scale || 1, params.scale || 1);

    return { group, primaryMesh, coreMesh, rings, animatables };
  }

  /**
   * Helper to build central quantum energy core
   */
  private static createCore(
    coreType: 'spherical' | 'toroidal' | 'crystalline' | 'cylindrical',
    mat: THREE.Material,
    radius: number
  ): THREE.Mesh {
    let geo: THREE.BufferGeometry;
    switch (coreType) {
      case 'toroidal':
        geo = new THREE.TorusGeometry(radius, radius * 0.35, 24, 48);
        break;
      case 'crystalline':
        geo = new THREE.OctahedronGeometry(radius, 0);
        break;
      case 'cylindrical':
        geo = new THREE.CylinderGeometry(radius * 0.7, radius * 0.7, radius * 2.2, 32);
        break;
      case 'spherical':
      default:
        geo = new THREE.SphereGeometry(radius, 32, 24);
        break;
    }
    const mesh = new THREE.Mesh(geo, mat);
    mesh.name = 'Beyond2126_EnergyCore';
    return mesh;
  }
}
