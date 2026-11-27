export interface DepartmentSummary {
  male: number
  female: number
  ageRange: string
  hair: Record<string, number>
  addressUser: Record<string, string>
}

export type DepartmentData = Record<string, DepartmentSummary>

export async function fetchUsers(signal?: AbortSignal): Promise<DepartmentData> {
  const baseUrl = process.env.NEXT_PUBLIC_API_URL || ""
  const response = await fetch(`${baseUrl}/api/departments`, {
    signal,
    next: { revalidate: 900 },
    headers: {
      Accept: "application/json",
    },
  })
  if (!response.ok) throw new Error(`Unable to load departments (${response.status})`)
  return response.json() as Promise<DepartmentData>
}

export function transformUsers(users: Array<{
  firstName?: string
  lastName?: string
  age?: number
  gender?: string
  hair?: { color?: string }
  address?: { postalCode?: string }
  company?: { department?: string }
}> = []): DepartmentData {
  const departments: DepartmentData = {}
  const ages: Record<string, [number, number]> = {}

  for (const user of users) {
    const department = user.company?.department?.trim() || "Unassigned"
    const summary = departments[department] ??= {
      male: 0,
      female: 0,
      ageRange: "—",
      hair: {},
      addressUser: {},
    }

    summary.male += Number(user.gender?.toLowerCase() === "male")
    summary.female += Number(user.gender?.toLowerCase() === "female")

    if (typeof user.age === "number" && Number.isFinite(user.age)) {
      const range = ages[department] ??= [user.age, user.age]
      range[0] = Math.min(range[0], user.age)
      range[1] = Math.max(range[1], user.age)
    }

    const hair = user.hair?.color?.trim() || "Unknown"
    summary.hair[hair] = (summary.hair[hair] ?? 0) + 1

    const fullName = `${user.firstName ?? ""}${user.lastName ?? ""}`
    if (fullName) summary.addressUser[fullName] = user.address?.postalCode ?? "—"
  }

  for (const [department, summary] of Object.entries(departments)) {
    const range = ages[department]
    if (range) summary.ageRange = `${range[0]}-${range[1]}`
  }

  return departments
}