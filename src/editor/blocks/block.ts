import type { InlineNode } from './inline';
import type { BlockType, BlockId } from './types'

export interface BlockBase {
  id: string;
  type: BlockType;
  parentId: string | null;
  children: string[];
  props: Record<string, any>;

  meta: {
    createdAt: number;
    updatedAt: number;
    createdBy: string;
  }
}

// Todo: check content type for each block type
export interface PageBlock extends BlockBase {
  type: "page"

  props: {
    title: string

    icon?: string
  }
}

export interface ParagraphBlock extends BlockBase {
  type: "paragraph";

  content: InlineNode[];
}

export interface HeadingBlock extends BlockBase {
  type: "heading";

  props: {
    level: 1 | 2 | 3 | 4;
  }
  content: InlineNode[];
}

export interface ImageBlock extends BlockBase {
  type: "image"

  props: {
    url: string

    width?: number

    height?: number
  }
}

export type Block =
  | PageBlock
  | ParagraphBlock
  | HeadingBlock
  | ImageBlock