export type CakeCategory = 'Celebration' | 'Seasonal' | 'Cupcakes'

export type CakeArtVariant =
  | 'berry'
  | 'honey'
  | 'carrot'
  | 'lemon'
  | 'cupcake'
  | 'pistachio'

export interface SampleCake {
  id: string
  slug: string
  name: string
  description: string
  category: CakeCategory
  featured: boolean
  variant: CakeArtVariant
}

// Placeholder catalogue until Supabase is connected. Not real products or prices.
export const sampleCakes: SampleCake[] = [
  {
    id: 'sample-berry-layer',
    slug: 'berry-layer',
    name: 'Berry Layer',
    description:
      'Vanilla sponge, roasted berries and a light mascarpone cream, finished with seasonal fruit.',
    category: 'Celebration',
    featured: true,
    variant: 'berry',
  },
  {
    id: 'sample-honey-oat',
    slug: 'honey-oat',
    name: 'Honey & Oat',
    description:
      'Brown butter sponge with honey cream and toasted oats for a cosy, gently nutty slice.',
    category: 'Seasonal',
    featured: true,
    variant: 'honey',
  },
  {
    id: 'sample-country-carrot',
    slug: 'country-carrot',
    name: 'Country Carrot',
    description:
      'Spiced carrot sponge, walnuts and orange cream cheese, baked until deeply moist.',
    category: 'Celebration',
    featured: true,
    variant: 'carrot',
  },
  {
    id: 'sample-lemon-olive-oil',
    slug: 'lemon-olive-oil',
    name: 'Lemon & Olive Oil',
    description:
      'Bright citrus and olive oil sponge layered with mascarpone and lemon curd.',
    category: 'Seasonal',
    featured: false,
    variant: 'lemon',
  },
  {
    id: 'sample-blush-cupcakes',
    slug: 'blush-cupcakes',
    name: 'Blush Cupcake Box',
    description:
      'A mixed box of soft vanilla cupcakes with swirled buttercream and delicate finishes.',
    category: 'Cupcakes',
    featured: false,
    variant: 'cupcake',
  },
  {
    id: 'sample-pistachio-rose',
    slug: 'pistachio-rose',
    name: 'Pistachio & Rose',
    description:
      'Pistachio sponge, rose-scented cream and a scatter of toasted nuts.',
    category: 'Celebration',
    featured: false,
    variant: 'pistachio',
  },
]
