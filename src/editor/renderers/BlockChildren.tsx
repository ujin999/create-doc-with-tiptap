import type { DocumentModel } from "@/editor/blocks/document"

import { BlockRenderer } from "./BlockRenderer"

interface Props {
  document: DocumentModel

  blockIds: string[]
}

export function BlockChildren({
  document,
  blockIds
}: Props) {
  return (
    <>
      {blockIds.map((blockId) => (
        <BlockRenderer
          key={blockId}
          document={document}
          blockId={blockId}
        />
      ))}
    </>
  )
}