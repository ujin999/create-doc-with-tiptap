import type {
  ParagraphBlock as ParagraphBlockType
} from "@/editor/blocks/block"

import type { DocumentModel } from "@/editor/blocks/document"

import { InlineRenderer } from "../inline/InlineRenderer"

interface Props {
  document: DocumentModel

  block: ParagraphBlockType
}

export function ParagraphBlock({ block }: Props) {
  return (
    <p>
      <InlineRenderer
        nodes={block.content}
      />
    </p>
  )
}