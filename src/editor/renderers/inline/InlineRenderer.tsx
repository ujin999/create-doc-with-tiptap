import type {
  InlineNode,
  TextNode as TextNodeType
} from "@/editor/blocks/inline"

import { TextNode } from "./TextNode"

interface Props {
  nodes: InlineNode[]
}

export function InlineRenderer({ nodes }: Props) {
  return (
    <>
      {nodes.map((node, index) => {
        switch (node.type) {
          case "text":
            return (
              <TextNode
                key={index}
                node={node as TextNodeType}
              />
            )

          case "mention":
            return (
              <span key={index}>
                @{node.label}
              </span>
            )

          case "equation":
            return (
              <code key={index}>
                {node.latex}
              </code>
            )

          default:
            return null
        }
      })}
    </>
  )
}