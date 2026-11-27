import { describe, expect, it, vi, beforeEach } from "vitest"
import { GET } from "./route"
import type { DepartmentData } from "@/lib/users-api"

const mockUsers = [
  {
    firstName: "Taylor",
    lastName: "Lane",
    age: 32,
    gender: "female",
    hair: { color: "Brown" },
    address: { postalCode: "90210" },
    company: { department: "Engineering" },
  },
  {
    firstName: "Jordan",
    lastName: "Lee",
    age: 26,
    gender: "male",
    hair: { color: "Black" },
    address: { postalCode: "10001" },
    company: { department: "Engineering" },
  },
  {
    firstName: "Alex",
    lastName: "Chen",
    age: 40,
    gender: "female",
    hair: { color: "Blond" },
    address: { postalCode: "94105" },
    company: { department: "Design" },
  },
]

function createMockResponse(users = mockUsers) {
  return {
    ok: true,
    json: vi.fn().mockResolvedValue({ users, total: users.length, skip: 0, limit: 0 }),
    headers: new Headers({ "content-type": "application/json" }),
  }
}

describe("GET /api/departments", () => {
  beforeEach(() => {
    vi.resetAllMocks()
    global.fetch = vi.fn()
  })

  it("returns grouped department data with correct structure", async () => {
    global.fetch = vi.fn().mockResolvedValue(createMockResponse())

    const response = await GET()
    const data = (await response.json()) as DepartmentData

    expect(response.status).toBe(200)
    expect(data.Engineering).toBeDefined()
    expect(data.Engineering.male).toBe(1)
    expect(data.Engineering.female).toBe(1)
    expect(data.Engineering.ageRange).toBe("26-32")
    expect(data.Engineering.hair).toEqual({ Brown: 1, Black: 1 })
    expect(data.Engineering.addressUser).toEqual({ TaylorLane: "90210", JordanLee: "10001" })
    expect(data.Design.female).toBe(1)
    expect(data.Design.ageRange).toBe("40-40")
    expect(data.Design.hair).toEqual({ Blond: 1 })
    expect(data.Design.addressUser).toEqual({ AlexChen: "94105" })
  })

  it("handles empty user list", async () => {
    global.fetch = vi.fn().mockResolvedValue(createMockResponse([]))

    const response = await GET()
    const data = (await response.json()) as DepartmentData

    expect(response.status).toBe(200)
    expect(data).toEqual({})
  })

  it("handles missing optional fields gracefully", async () => {
    const usersWithMissingFields = [
      {
        firstName: "Test",
        lastName: "User",
        gender: "nonbinary",
        age: undefined as number | undefined,
        hair: undefined as { color?: string } | undefined,
        address: undefined as { postalCode?: string } | undefined,
        company: { department: "  " },
      },
    ]
    global.fetch = vi.fn().mockResolvedValue(createMockResponse(usersWithMissingFields))

    const response = await GET()
    const data = (await response.json()) as DepartmentData

    expect(response.status).toBe(200)
    expect(data.Unassigned).toBeDefined()
    expect(data.Unassigned.male).toBe(0)
    expect(data.Unassigned.female).toBe(0)
    expect(data.Unassigned.ageRange).toBe("—")
    expect(data.Unassigned.hair).toEqual({ Unknown: 1 })
    expect(data.Unassigned.addressUser).toEqual({ TestUser: "—" })
  })

  it("returns error when dummyjson fetch fails", async () => {
    global.fetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 500,
    })

    const response = await GET()

    expect(response.status).toBe(500)
    const error = await response.json()
    expect(error.error).toContain("Failed to fetch users")
  })

  it("sets cache control headers", async () => {
    global.fetch = vi.fn().mockResolvedValue(createMockResponse())

    const response = await GET()

    const cacheControl = response.headers.get("Cache-Control")
    expect(cacheControl).toContain("public")
    expect(cacheControl).toContain("s-maxage=900")
    expect(cacheControl).toContain("stale-while-revalidate=1800")
  })

  it("handles network errors gracefully", async () => {
    global.fetch = vi.fn().mockRejectedValue(new Error("Network error"))

    const response = await GET()

    expect(response.status).toBe(500)
    const error = await response.json()
    expect(error.error).toBe("Internal server error")
  })
})