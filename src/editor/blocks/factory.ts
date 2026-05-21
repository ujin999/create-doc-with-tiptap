import { nanoid } from "nanoid"

import type {
  PageBlock,
  ParagraphBlock,
  HeadingBlock,
  ImageBlock,
} from "./block"

import type { BlockId } from "./types"

function createBase(
  parentId: BlockId | null
) {
  return {
    id: nanoid(),

    parentId,

    children: [],

    meta: {
      createdAt: Date.now(),
      updatedAt: Date.now(),
      // Todo: get current user id from auth context
      createdBy: "user-123"
    }
  }
}

export function createPageBlock(
  title: string
): PageBlock {
  return {
    ...createBase(null),

    type: "page",

    props: {
      title
    }
  }
}

export function createParagraphBlock(
  parentId: BlockId | null
): ParagraphBlock {
  return {
    ...createBase(parentId),

    type: "paragraph",

    props: {},

    content: []
  }
}

export function createHeadingBlock(
  parentId: BlockId | null,
  level: 1 | 2 | 3 | 4
): HeadingBlock {
  return {
    ...createBase(parentId),

    type: "heading",

    props: {
      level
    },

    content: []
  }
}

export function createImageBlock(
  parentId: BlockId | null,
  url: string,
  width: number,
  height: number
): ImageBlock {
  return {
    ...createBase(parentId),

    type: "image",

    props: {
      url,
      width,
      height
    }
  }
}