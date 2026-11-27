import { describe, expect, it } from "vitest"
import { transformUsers } from "@/lib/users-api"

const user = (overrides = {}): {
  firstName?: string
  lastName?: string
  age?: number
  gender?: string
  hair?: { color?: string }
  address?: { postalCode?: string }
  company?: { department?: string }
} => ({
  firstName: "Taylor",
  lastName: "Lane",
  age: 32,
  gender: "female",
  hair: { color: "Brown" },
  address: { postalCode: "90210" },
  company: { department: "Engineering" },
  ...overrides,
})

describe("transformUsers", () => {
  it("groups counts, ages, hair colors and postal codes by department", () => {
    const result = transformUsers([
      user(),
      user({
        firstName: "Jordan",
        lastName: "Lee",
        age: 26,
        gender: "male",
        hair: { color: "Black" },
        address: { postalCode: "10001" },
      }),
      user({ company: { department: "Design" }, age: 40, hair: { color: "Blond" } }),
    ])

    expect(result.Engineering).toEqual({
      male: 1,
      female: 1,
      ageRange: "26-32",
      hair: { Brown: 1, Black: 1 },
      addressUser: { TaylorLane: "90210", JordanLee: "10001" },
    })
    expect(result.Design.ageRange).toBe("40-40")
    expect(result.Design.female).toBe(1)
  })

  it("handles empty input and missing optional fields deterministically", () => {
    expect(transformUsers()).toEqual({})
    expect(transformUsers([{}])).toEqual({
      Unassigned: { male: 0, female: 0, ageRange: "—", hair: { Unknown: 1 }, addressUser: {} },
    })
  })

  it("ignores unknown gender, normalizes values, and handles absent age and postal code", () => {
    const result = transformUsers([
      user({
        gender: "nonbinary",
        age: undefined,
        hair: undefined,
        address: undefined,
        company: { department: "  " },
      }),
    ])
    expect(result.Unassigned).toEqual({
      male: 0,
      female: 0,
      ageRange: "—",
      hair: { Unknown: 1 },
      addressUser: { TaylorLane: "—" },
    })
  })
})