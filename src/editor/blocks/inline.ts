import type { Mark } from "./marks"

export type InlineNode =
  | TextNode
  | MentionNode
  | EquationNode

export interface TextNode {
  type: "text"

  text: string

  marks?: Mark[]
}

export interface MentionNode {
  type: "mention"

  userId: string

  label: string
}

export interface EquationNode {
  type: "equation"

  latex: string
}