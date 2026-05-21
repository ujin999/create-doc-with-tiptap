export type BlockId = string;

export type BlockType =
  | "page"
  | "paragraph"
  | "heading"
  | "numbered_list"
  | "bullet_list"
  | "table"
  | "image";

export type InlineNodeType =
  | "text"
  | "mention"
  | "equation"