export type Mark =
  | BoldMark
  | ItalicMark
  | UnderlineMark
  | StrikeMark
  | CodeMark
  | ColorMark
  | LinkMark

export interface BoldMark {
  type: "bold"
}

export interface ItalicMark {
  type: "italic"
}

export interface UnderlineMark {
  type: "underline"
}

export interface StrikeMark {
  type: "strike"
}

export interface CodeMark {
  type: "code"
}

export interface ColorMark {
  type: "color"

  value: string
}

export interface LinkMark {
  type: "link"

  href: string
}