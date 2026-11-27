import { NextResponse } from "next/server";

const DUMMYJSON_URL = "https://dummyjson.com/users?limit=0";
const CACHE_DURATION = 900; // 15 minutes in seconds

interface ApiUser {
  firstName?: string;
  lastName?: string;
  age?: number;
  gender?: string;
  hair?: { color?: string };
  address?: { postalCode?: string };
  company?: { department?: string };
}

interface UsersResponse {
  users?: ApiUser[];
  total?: number;
  skip?: number;
  limit?: number;
}

interface DepartmentSummary {
  male: number;
  female: number;
  ageRange: string;
  hair: Record<string, number>;
  addressUser: Record<string, string>;
}

type DepartmentData = Record<string, DepartmentSummary>;

function transformUsers(users: ApiUser[] = []): DepartmentData {
  const departments: DepartmentData = {};
  const ages: Record<string, [number, number]> = {};

  for (const user of users) {
    const department = user.company?.department?.trim() || "Unassigned";
    const summary = (departments[department] ??= {
      male: 0,
      female: 0,
      ageRange: "—",
      hair: {},
      addressUser: {},
    });

    summary.male += Number(user.gender?.toLowerCase() === "male");
    summary.female += Number(user.gender?.toLowerCase() === "female");

    if (typeof user.age === "number" && Number.isFinite(user.age)) {
      const range = (ages[department] ??= [user.age, user.age]);
      range[0] = Math.min(range[0], user.age);
      range[1] = Math.max(range[1], user.age);
    }

    const hair = user.hair?.color?.trim() || "Unknown";
    summary.hair[hair] = (summary.hair[hair] ?? 0) + 1;

    const fullName = `${user.firstName ?? ""}${user.lastName ?? ""}`;
    if (fullName)
      summary.addressUser[fullName] = user.address?.postalCode ?? "—";
  }

  for (const [department, summary] of Object.entries(departments)) {
    const range = ages[department];
    if (range) summary.ageRange = `${range[0]}-${range[1]}`;
  }

  return departments;
}

export async function GET() {
  try {
    const response = await fetch(DUMMYJSON_URL, {
      next: { revalidate: CACHE_DURATION },
      headers: {
        Accept: "application/json",
      },
    });

    if (!response.ok) {
      return NextResponse.json(
        { error: `Failed to fetch users: ${response.status}` },
        { status: response.status },
      );
    }

    const data: UsersResponse = await response.json();
    const departments = transformUsers(data.users);

    return NextResponse.json(departments, {
      headers: {
        "Cache-Control": `public, s-maxage=${CACHE_DURATION}, stale-while-revalidate=${CACHE_DURATION * 2}`,
      },
    });
  } catch (error) {
    console.error("Departments API error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
