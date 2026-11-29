declare module "heic-decode" {
  interface DecodedHeifImage {
    width: number;
    height: number;
    data: Uint8ClampedArray;
  }

  interface HeifImageHandle {
    width: number;
    height: number;
    decode(): Promise<DecodedHeifImage>;
  }

  interface HeifDecode {
    (input: { buffer: Uint8Array }): Promise<DecodedHeifImage>;
    all(input: {
      buffer: Uint8Array;
    }): Promise<HeifImageHandle[] & { dispose(): void }>;
  }

  const decode: HeifDecode;
  export default decode;
}
