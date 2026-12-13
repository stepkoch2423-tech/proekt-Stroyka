export type Service = {
  id: string; slug: string; title: string; category: string; description: string
  priceFrom: number; duration: string; icon: string; featured: boolean
}

export type Project = {
  id: string; title: string; category: string; location: string; area: string
  duration: string; imageUrl: string; description: string; featured: boolean
}

export type Tender = {
  id: string; title: string; category: string; propertyType: string; location: string
  area: string; budgetFrom: number; budgetTo: number; description: string
  deadline: string; status: string; createdAt: string; bidCount: number
}

export type LeadPayload = { name: string; phone: string; email?: string; serviceType: string; message?: string }
export type TenderPayload = { title: string; category: string; propertyType: string; location: string; area: string; budgetFrom: number; budgetTo: number; description: string; deadline: string }
