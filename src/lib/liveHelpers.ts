export function base64ToFloat32(base64: string): Float32Array {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  const dataView = new DataView(bytes.buffer);
  const float32 = new Float32Array(bytes.length / 2);
  for (let i = 0; i < float32.length; i++) {
    float32[i] = dataView.getInt16(i * 2, true) / 32768; // true for little-endian
  }
  return float32;
}

export function float32ToBase64(float32Data: Float32Array): string {
  const buffer = new ArrayBuffer(float32Data.length * 2);
  const view = new DataView(buffer);
  for (let i = 0; i < float32Data.length; i++) {
    let s = Math.max(-1, Math.min(1, float32Data[i]));
    view.setInt16(i * 2, s < 0 ? s * 0x8000 : s * 0x7FFF, true);
  }
  let binary = '';
  const bytes = new Uint8Array(buffer);
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}
