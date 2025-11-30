interface Card {
  name: string
  image: string
  oracle: string
  cmc: number
  type: string
  manaColors: ManaColor[]
}

interface CardQuery {
  uuid?: string
  name?: string
  setCode?: string
  collectorNumber?: number
}

enum ManaColor {
  W,
  U,
  B,
  R,
  G
}

export type {Card, CardQuery, ManaColor}
