/** A piece of a paragraph. `em` is shown brighter. */
export type ProseRun = { text: string } | { em: string };

export interface Bio {
  station: string;
  origin: string;
  status: string;
  /** Decoration, it doesn't refer to anything. */
  fileRef: string;
  prose: readonly (readonly ProseRun[])[];
}
