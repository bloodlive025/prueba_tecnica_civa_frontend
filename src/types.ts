export type BrandBus = {
  id: string
  nombre: string
}

export type BusResponse = {
  id: string
  numeroBus: string
  placa: string
  activo: boolean
  brand: BrandBus | null
}

export type PageResponse<T> = {
  data: T[]
  page: number
  size: number
  totalElements: number
  totalPages: number
}

export type AuthResponse = {
  accessToken: string
  tokenType: string
  expiresIn: number
}
