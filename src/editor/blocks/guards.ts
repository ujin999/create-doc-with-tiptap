import type {
  Block,
  ParagraphBlock,
  HeadingBlock,
  PageBlock
} from "./block"

export function isParagraphBlock(
  block: Block
): block is ParagraphBlock {
  return block.type === "paragraph"
}

export function isHeadingBlock(
  block: Block
): block is HeadingBlock {
  return block.type === "heading"
}

export function isPageBlock(
  block: Block
): block is PageBlock {
  return block.type === "page"
}