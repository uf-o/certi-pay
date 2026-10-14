import * as THREE from 'three';
import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter.js';
import { PLYExporter } from 'three/examples/jsm/exporters/PLYExporter.js';
import { Beyond3DItem, BeyondModelParams } from '../types.js';

export class Beyond3DExporter {
  /**
   * Helper to trigger file download in browser
   */
  private static triggerDownload(blob: Blob, filename: string) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  /**
   * Export to Binary GLTF (.glb)
   */
  public static async exportGLB(object: THREE.Object3D, baseFilename: string): Promise<void> {
    const exporter = new GLTFExporter();
    return new Promise((resolve, reject) => {
      exporter.parse(
        object,
        (result) => {
          try {
            const blob = new Blob([result as ArrayBuffer], { type: 'model/gltf-binary' });
            this.triggerDownload(blob, `${baseFilename}.glb`);
            resolve();
          } catch (err) {
            reject(err);
          }
        },
        (error) => reject(error),
        { binary: true }
      );
    });
  }

  /**
   * Export to JSON GLTF (.gltf)
   */
  public static async exportGLTF(object: THREE.Object3D, baseFilename: string): Promise<void> {
    const exporter = new GLTFExporter();
    return new Promise((resolve, reject) => {
      exporter.parse(
        object,
        (result) => {
          try {
            const jsonString = JSON.stringify(result, null, 2);
            const blob = new Blob([jsonString], { type: 'application/json' });
            this.triggerDownload(blob, `${baseFilename}.gltf`);
            resolve();
          } catch (err) {
            reject(err);
          }
        },
        (error) => reject(error),
        { binary: false }
      );
    });
  }

  /**
   * Export to Polygon File Format (.ply)
   */
  public static async exportPLY(object: THREE.Object3D, baseFilename: string): Promise<void> {
    const exporter = new PLYExporter();
    try {
      const data = exporter.parse(object, () => {}, { binary: true });
      if (data) {
        const blob = new Blob([data as ArrayBuffer], { type: 'application/octet-stream' });
        this.triggerDownload(blob, `${baseFilename}.ply`);
      }
    } catch (err) {
      console.error('Error during PLY export:', err);
      throw err;
    }
  }

  /**
   * Export to Blitz3D (.b3d) Binary Chunk Format
   * The BB3D binary format consists of tagged chunks:
   * [ChunkTag 4 bytes][ChunkLength 4 bytes Little-Endian][Payload]
   */
  public static async exportB3D(
    object: THREE.Object3D,
    item: Beyond3DItem,
    params: BeyondModelParams,
    baseFilename: string
  ): Promise<void> {
    try {
      // Collect all meshes in the group
      const meshes: THREE.Mesh[] = [];
      object.traverse((child) => {
        if ((child as THREE.Mesh).isMesh && (child as THREE.Mesh).geometry) {
          meshes.push(child as THREE.Mesh);
        }
      });

      // Extract vertices and faces
      const allVertices: { x: number; y: number; z: number; nx: number; ny: number; nz: number; u: number; v: number }[] = [];
      const allIndices: [number, number, number][] = [];

      meshes.forEach((mesh) => {
        mesh.updateWorldMatrix(true, false);
        const geo = mesh.geometry.clone();
        geo.applyMatrix4(mesh.matrixWorld);

        const posAttr = geo.getAttribute('position');
        const normAttr = geo.getAttribute('normal');
        const uvAttr = geo.getAttribute('uv');

        if (!posAttr) return;

        const baseIndex = allVertices.length;
        for (let i = 0; i < posAttr.count; i++) {
          allVertices.push({
            x: posAttr.getX(i),
            y: posAttr.getY(i),
            z: posAttr.getZ(i),
            nx: normAttr ? normAttr.getX(i) : 0,
            ny: normAttr ? normAttr.getY(i) : 1,
            nz: normAttr ? normAttr.getZ(i) : 0,
            u: uvAttr ? uvAttr.getX(i) : 0,
            v: uvAttr ? uvAttr.getY(i) : 0,
          });
        }

        if (geo.index) {
          for (let i = 0; i < geo.index.count; i += 3) {
            allIndices.push([
              baseIndex + geo.index.getX(i),
              baseIndex + geo.index.getX(i + 1),
              baseIndex + geo.index.getX(i + 2),
            ]);
          }
        } else {
          for (let i = 0; i < posAttr.count; i += 3) {
            allIndices.push([baseIndex + i, baseIndex + i + 1, baseIndex + i + 2]);
          }
        }
      });

      // Build B3D binary buffer
      // 1. VRTS Chunk:
      // flags (int 1 = normals present, 2 = colors), tc_sets (int 1), tc_size (int 2)
      // For each vertex: x, y, z (float32), nx, ny, nz (float32), u, v (float32)
      const vertDataSize = 4 + 4 + 4 + allVertices.length * (3 * 4 + 3 * 4 + 2 * 4);
      const vrtsBuffer = new ArrayBuffer(8 + vertDataSize);
      const vrtsView = new DataView(vrtsBuffer);
      this.writeString(vrtsView, 0, 'VRTS');
      vrtsView.setInt32(4, vertDataSize, true);
      let offset = 8;
      vrtsView.setInt32(offset, 1, true); // flags: normals present
      offset += 4;
      vrtsView.setInt32(offset, 1, true); // tc_sets
      offset += 4;
      vrtsView.setInt32(offset, 2, true); // tc_size
      offset += 4;

      for (const v of allVertices) {
        vrtsView.setFloat32(offset, v.x, true);
        offset += 4;
        vrtsView.setFloat32(offset, v.y, true);
        offset += 4;
        vrtsView.setFloat32(offset, v.z, true);
        offset += 4;
        vrtsView.setFloat32(offset, v.nx, true);
        offset += 4;
        vrtsView.setFloat32(offset, v.ny, true);
        offset += 4;
        vrtsView.setFloat32(offset, v.nz, true);
        offset += 4;
        vrtsView.setFloat32(offset, v.u, true);
        offset += 4;
        vrtsView.setFloat32(offset, v.v, true);
        offset += 4;
      }

      // 2. TRIS Chunk:
      // brush_id (int32 -1 = default), then for each triangle: v0, v1, v2 (int32)
      const trisDataSize = 4 + allIndices.length * 3 * 4;
      const trisBuffer = new ArrayBuffer(8 + trisDataSize);
      const trisView = new DataView(trisBuffer);
      this.writeString(trisView, 0, 'TRIS');
      trisView.setInt32(4, trisDataSize, true);
      let tOffset = 8;
      trisView.setInt32(tOffset, -1, true); // brush_id
      tOffset += 4;
      for (const tri of allIndices) {
        trisView.setInt32(tOffset, tri[0], true);
        tOffset += 4;
        trisView.setInt32(tOffset, tri[1], true);
        tOffset += 4;
        trisView.setInt32(tOffset, tri[2], true);
        tOffset += 4;
      }

      // 3. MESH Chunk wrapping VRTS + TRIS:
      // brush_id (int32 -1) + VRTS chunk + TRIS chunk
      const meshDataSize = 4 + vrtsBuffer.byteLength + trisBuffer.byteLength;
      const meshBuffer = new ArrayBuffer(8 + meshDataSize);
      const meshView = new DataView(meshBuffer);
      this.writeString(meshView, 0, 'MESH');
      meshView.setInt32(4, meshDataSize, true);
      meshView.setInt32(8, -1, true); // brush_id
      new Uint8Array(meshBuffer, 12, vrtsBuffer.byteLength).set(new Uint8Array(vrtsBuffer));
      new Uint8Array(meshBuffer, 12 + vrtsBuffer.byteLength, trisBuffer.byteLength).set(new Uint8Array(trisBuffer));

      // 4. NODE Chunk wrapping MESH:
      // node name (null-terminated string), pos (x,y,z), scale (x,y,z), rot (w,x,y,z), then MESH chunk
      const nodeName = `${item.modelCode}\0`;
      const nodeDataSize = nodeName.length + 3 * 4 + 3 * 4 + 4 * 4 + meshBuffer.byteLength;
      const nodeBuffer = new ArrayBuffer(8 + nodeDataSize);
      const nodeView = new DataView(nodeBuffer);
      this.writeString(nodeView, 0, 'NODE');
      nodeView.setInt32(4, nodeDataSize, true);
      let nOffset = 8;
      for (let i = 0; i < nodeName.length; i++) {
        nodeView.setUint8(nOffset++, nodeName.charCodeAt(i));
      }
      // Position x, y, z
      nodeView.setFloat32(nOffset, 0, true);
      nOffset += 4;
      nodeView.setFloat32(nOffset, 0, true);
      nOffset += 4;
      nodeView.setFloat32(nOffset, 0, true);
      nOffset += 4;
      // Scale x, y, z
      nodeView.setFloat32(nOffset, 1, true);
      nOffset += 4;
      nodeView.setFloat32(nOffset, 1, true);
      nOffset += 4;
      nodeView.setFloat32(nOffset, 1, true);
      nOffset += 4;
      // Rotation w, x, y, z
      nodeView.setFloat32(nOffset, 1, true);
      nOffset += 4;
      nodeView.setFloat32(nOffset, 0, true);
      nOffset += 4;
      nodeView.setFloat32(nOffset, 0, true);
      nOffset += 4;
      nodeView.setFloat32(nOffset, 0, true);
      nOffset += 4;
      new Uint8Array(nodeBuffer, nOffset, meshBuffer.byteLength).set(new Uint8Array(meshBuffer));

      // 5. BB3D Root Chunk:
      // version (int32 1), followed by NODE chunk
      const bb3dDataSize = 4 + nodeBuffer.byteLength;
      const bb3dBuffer = new ArrayBuffer(8 + bb3dDataSize);
      const bb3dView = new DataView(bb3dBuffer);
      this.writeString(bb3dView, 0, 'BB3D');
      bb3dView.setInt32(4, bb3dDataSize, true);
      bb3dView.setInt32(8, 1, true); // Version 1
      new Uint8Array(bb3dBuffer, 12, nodeBuffer.byteLength).set(new Uint8Array(nodeBuffer));

      const blob = new Blob([bb3dBuffer], { type: 'application/octet-stream' });
      this.triggerDownload(blob, `${baseFilename}.b3d`);
    } catch (err) {
      console.error('Error generating B3D format:', err);
      throw err;
    }
  }

  /**
   * Export Parametric Certified JSON Specification
   */
  public static exportJSONSpec(item: Beyond3DItem, params: BeyondModelParams, baseFilename: string): void {
    const spec = {
      standard: 'CERTIFIED_BEYOND_2126_SPECIFICATION',
      version: '3.0.0',
      exportedAt: new Date().toISOString(),
      item: {
        id: item.id,
        name: item.name,
        nameEn: item.nameEn,
        modelCode: item.modelCode,
        category: item.categoryId,
        subCategory: item.subCategoryId,
        year: item.year,
        certHash: item.certHash,
        dimensions: item.dimensions,
        materials: item.materials,
        designGrammar: item.technicalGrammar,
      },
      proceduralParameters: params,
      certifiedDesignTokens: {
        palette: {
          backgroundPrimary: '#F8FAFC',
          cardSurface: '#FFFFFF',
          certifiedRoyalBlue: '#2563EB',
          hoverRoyalBlue: '#1D4ED8',
          tintSkyBlue: '#EFF6FF',
          successGreen: '#059669',
          highContrastTitle: '#0F172A',
          bodyText: '#334155',
          secondaryText: '#64748B',
          borders: '#E2E8F0',
        },
        typography: {
          display: 'Plus Jakarta Sans (800 / 900 Black, Uppercase, Tracking-Tight)',
          mono: 'JetBrains Mono (400, 700, 800)',
          sans: 'Plus Jakarta Sans (500, 600)',
        },
        principles: [
          'Fluid Minimalism: Monocoque continuous molded surfaces with zero visible joints or screws',
          'Organic Aerodynamics: S-curves, drops, manta profiles',
          'Magnetic Levitation: Floating rings (Torus) with 450 kHz field representation',
          'Visible Energy Core: Central cold plasma sphere or cylinder',
          'Zero-Fee Protocol: 0.00% certified immutability'
        ]
      }
    };

    const blob = new Blob([JSON.stringify(spec, null, 2)], { type: 'application/json' });
    this.triggerDownload(blob, `${baseFilename}_spec.json`);
  }

  private static writeString(view: DataView, offset: number, str: string) {
    for (let i = 0; i < str.length; i++) {
      view.setUint8(offset + i, str.charCodeAt(i));
    }
  }
}
