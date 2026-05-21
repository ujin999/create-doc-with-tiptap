import type { DocumentModel } from "@/editor/blocks/document"

import {
  isHeadingBlock,
  isPageBlock,
  isParagraphBlock,
} from "@/editor/blocks/guards"

// import { ToggleBlock } from "./blocks/ToggleBlock"
// import { ImageBlock } from "./blocks/ImageBlock"
import { PageBlock } from "./blocks/PageBlock"
// import { TodoBlock } from "./blocks/TodoBlock"
import { HeadingBlock } from "./blocks/HeadingBlock"
import { ParagraphBlock } from "./blocks/ParagraphBlock"

interface Props {
  document: DocumentModel

  blockId: string
}

export function BlockRenderer({
  document,
  blockId
}: Props) {
  const block = document.blocks[blockId]

  if (!block) {
    return null
  }

  if (isPageBlock(block)) {
    return (
      <PageBlock
        document={document}
        block={block}
      />
    )
  }

  if (isParagraphBlock(block)) {
    return (
      <ParagraphBlock
        document={document}
        block={block}
      />
    )
  }

  if (isHeadingBlock(block)) {
    return (
      <HeadingBlock
        document={document}
        block={block}
      />
    )
  }

  // if (isTodoBlock(block)) {
  //   return (
  //     <TodoBlock
  //       document={document}
  //       block={block}
  //     />
  //   )
  // }

  // switch (block.type) {
  //   case "toggle":
  //     return (
  //       <ToggleBlock
  //         document={document}
  //         block={block}
  //       />
  //     )

  //   case "image":
  //     return (
  //       <ImageBlock
  //         document={document}
  //         block={block}
  //       />
  //     )

  //   default:
  //     return null
  // }
}