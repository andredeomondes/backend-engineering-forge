/** Ações de cada editor de código, para o menu de contexto acionar sem conhecer o componente. */
export type EditorActions = {
  readonly format?: () => void;
  readonly execute?: () => void;
  readonly test: () => void;
  readonly submit?: () => void;
  readonly save?: () => void;
};

export const editorActions = new WeakMap<Element, EditorActions>();
