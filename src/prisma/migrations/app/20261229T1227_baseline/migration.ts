#!/usr/bin/env -S node
import type { Contract as End } from "../../snapshots/3beaf995308aa6074a7ded5ccb4e9edd0367f55732dfbae5430499a7f5f798c5/contract";
import endContract from "../../snapshots/3beaf995308aa6074a7ded5ccb4e9edd0367f55732dfbae5430499a7f5f798c5/contract.json" with { type: "json" };
import {
	Migration,
	MigrationCLI,
	col,
	fn,
	lit,
	primaryKey,
	sql,
} from "@prisma/orm-postgres/migration";

export default class M extends Migration<never, End> {
	override readonly endContractJson = endContract;

	override get operations() {
		return [
			this.createSchema({ schema: "public" }),
			this.createTable({
				schema: "public",
				table: "config",
				columns: [
					col("key", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("value", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["key"])],
			}),
			this.createTable({
				schema: "public",
				table: "course_role_selection_messages",
				columns: [
					col("injected_role_group_id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("message_id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["injected_role_group_id"])],
			}),
			this.createTable({
				schema: "public",
				table: "courses",
				columns: [
					col("acronym", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("channel_id", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("display_acronym", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("hide_channel", "bool", {
						notNull: true,
						default: lit(false),
						codecRef: { codecId: "pg/bool@1" },
					}),
					col("name", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("role_id", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["acronym"])],
			}),
			this.createTable({
				schema: "public",
				table: "degree_courses",
				columns: [
					col("announcements_feed_url", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("color", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("course_acronym", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("degree_fenix_id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("feed_last_updated", "timestamp(3)", {
						notNull: true,
						default: fn(sql`now()`),
						codecRef: {
							codecId: "pg/timestamp-date@1",
							typeParams: { precision: 3 },
						},
					}),
					col("id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("semester", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("year", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "degrees",
				columns: [
					col("acronym", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("announcements_channel_id", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("course_selection_channel_id", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("degree_text_channel_id", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("degree_voice_channel_id", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("fenix_id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("name", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("role_id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("tier", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
				],
				constraints: [primaryKey(["fenix_id"])],
			}),
			this.createTable({
				schema: "public",
				table: "leaderboard_entries",
				columns: [
					col("character_count", "int4", {
						notNull: true,
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("user_id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["user_id"])],
			}),
			this.createTable({
				schema: "public",
				table: "polls",
				columns: [
					col("channel_id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("cron", "text", { codecRef: { codecId: "pg/text@1" } }),
					col("id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("title", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("type", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createTable({
				schema: "public",
				table: "role_group_options",
				columns: [
					col("description", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("emoji", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("label", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("role_group_id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("value", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["value"])],
			}),
			this.createTable({
				schema: "public",
				table: "role_groups",
				columns: [
					col("channel_id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("id", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("max_values", "int4", {
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("message", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("message_id", "text", {
						codecRef: { codecId: "pg/text@1" },
					}),
					col("min_values", "int4", {
						codecRef: { codecId: "pg/int4@1" },
					}),
					col("mode", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
					col("placeholder", "text", {
						notNull: true,
						codecRef: { codecId: "pg/text@1" },
					}),
				],
				constraints: [primaryKey(["id"])],
			}),
			this.createIndex({
				schema: "public",
				table: "courses",
				index: "courses_channel_id_key",
				columns: ["channel_id"],
				extras: { unique: true },
			}),
			this.createIndex({
				schema: "public",
				table: "courses",
				index: "courses_display_acronym_key",
				columns: ["display_acronym"],
				extras: { unique: true },
			}),
			this.createIndex({
				schema: "public",
				table: "courses",
				index: "courses_role_id_key",
				columns: ["role_id"],
				extras: { unique: true },
			}),
			this.createIndex({
				schema: "public",
				table: "degrees",
				index: "degrees_acronym_key",
				columns: ["acronym"],
				extras: { unique: true },
			}),
			this.createIndex({
				schema: "public",
				table: "degrees",
				index: "degrees_name_key",
				columns: ["name"],
				extras: { unique: true },
			}),
			this.addForeignKey({
				schema: "public",
				table: "degree_courses",
				foreignKey: {
					name: "degree_courses_course_acronym_fkey",
					columns: ["course_acronym"],
					references: {
						schema: "public",
						table: "courses",
						columns: ["acronym"],
					},
					onDelete: "cascade",
					onUpdate: "cascade",
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "degree_courses",
				foreignKey: {
					name: "degree_courses_degree_fenix_id_fkey",
					columns: ["degree_fenix_id"],
					references: {
						schema: "public",
						table: "degrees",
						columns: ["fenix_id"],
					},
					onDelete: "cascade",
					onUpdate: "cascade",
				},
			}),
			this.addForeignKey({
				schema: "public",
				table: "role_group_options",
				foreignKey: {
					name: "role_group_options_role_group_id_fkey",
					columns: ["role_group_id"],
					references: {
						schema: "public",
						table: "role_groups",
						columns: ["id"],
					},
					onDelete: "cascade",
					onUpdate: "cascade",
				},
			}),
		];
	}
}

MigrationCLI.run(import.meta.url, M);
