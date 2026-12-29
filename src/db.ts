import postgres from "@prisma/orm-postgres/runtime";
import type { Scalars, Shape } from "@prisma/orm-postgres/components/runtime";
import { createPostgresControlClient } from "@prisma/orm-postgres/control";
import { contractFromJson } from "@prisma/orm-postgres/static";
import type { Contract, Models } from "./prisma/contract.d.js";
import contractJson from "./prisma/contract.json";

const url = process.env.DATABASE_URL;

export async function migrateDatabase() {
	const client = createPostgresControlClient({ connection: url });
	try {
		const result = await client.migrate({
			contract: contractJson,
			migrationsDir: "src/prisma/migrations",
			invocation: {
				cwd: process.cwd(),
				configPath: undefined,
				dbGiven: true,
			},
		});
		if (!result.ok) throw result.failure;
		return result.value.applied.map((m) => m.dirName);
	} finally {
		await client.close();
	}
}

export function connectDb() {
	return postgres({
		contract: contractFromJson<Contract>(contractJson),
		url,
	});
}

export type DbClient = ReturnType<typeof connectDb>;

export type Course = Scalars<Models.public_Course>;
export type DegreeCourse = Scalars<Models.public_DegreeCourse>;
export type DegreeCourseWithAll = Shape<
	Models.public_DegreeCourse,
	{ "+": "course" | "degree" }
>;
export type DegreeCourseWithCourse = Shape<
	Models.public_DegreeCourse,
	{ "+": "course" }
>;
export type LeaderboardEntry = Scalars<Models.public_LeaderboardEntry>;
export type Poll = Scalars<Models.public_Poll>;
export type RoleGroup = Scalars<Models.public_RoleGroup>;
export type RoleGroupOption = Scalars<Models.public_RoleGroupOption>;
export type RoleGroupWithOptions = Shape<
	Models.public_RoleGroup,
	{ "+": "options" }
>;
