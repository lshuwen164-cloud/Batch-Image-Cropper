
export interface ImageAsset {
  id: string;
  file: File;
  previewUrl: string;
  name: string;
  width: number;
  height: number;
  offset: { x: number; y: number };
  scale: number;
}

export type AspectRatio = {
  label: string;
  value: number; // width / height
};

export const PRESET_RATIOS: AspectRatio[] = [
  { label: '1:1', value: 1 },
  { label: '4:3', value: 4 / 3 },
  { label: '16:9', value: 16 / 9 },
  { label: '9:16', value: 9 / 16 },
  { label: '3:2', value: 3 / 2 },
  { label: '2:3', value: 2 / 3 },
];
