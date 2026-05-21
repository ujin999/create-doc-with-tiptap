import type {
  PageBlock as PageBlockType
} from "@/editor/blocks/block"

import type { DocumentModel } from "@/editor/blocks/document"

import { BlockChildren } from "../BlockChildren"

interface Props {
  document: DocumentModel

  block: PageBlockType
}

export function PageBlock({
  document,
  block
}: Props) {
  return (
    <div>
      <h1>{block.props.title}</h1>

      <BlockChildren
        document={document}
        blockIds={block.children}
      />
    </div>
  )
}