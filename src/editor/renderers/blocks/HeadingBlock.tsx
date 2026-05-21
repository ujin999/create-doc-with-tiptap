import type {
  HeadingBlock as HeadingBlockType
} from "@/editor/blocks/block"

import type { DocumentModel } from "@/editor/blocks/document"

import { InlineRenderer } from "../inline/InlineRenderer"

interface Props {
  document: DocumentModel

  block: HeadingBlockType
}

export function HeadingBlock({ block }: Props) {
  const level = block.props.level

  if (level === 1) {
    return (
      <h1>
        <InlineRenderer
          nodes={block.content}
        />
      </h1>
    )
  }

  if (level === 2) {
    return (
      <h2>
        <InlineRenderer
          nodes={block.content}
        />
      </h2>
    )
  }

  return (
    <h3>
      <InlineRenderer
        nodes={block.content}
      />
    </h3>
  )
}