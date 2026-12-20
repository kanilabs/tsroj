#!/usr/bin/env node
// Print a coloured Node REPL session for the marketing images.
// Every line is really run against the built package (dist/); render.py
// turns the colours into HTML. Run `npm run build` first.
// Usage: node scripts/marketing/session.mjs quick-start|formats
import { inspect } from "node:util";
import * as tsroj from "../../dist/index.mjs";

const P = "\x1b[33m>\x1b[0m ";
const code = (s) => `${P}\x1b[1m${s}\x1b[0m`;
const show = (v) => inspect(v, { colors: true, breakLength: 100 });

const { KurdishDate, CalendarKind } = tsroj;
const today = KurdishDate.fromGregorian(new Date(2026, 11, 17));
const fmt = "%A %-d %B %Y";

const sessions = {
	"quick-start": [
		['import { KurdishDate } from "@0xdolan/tsroj"'],
		[],
		["// 17 December 2026"],
		["const today = KurdishDate.fromGregorian(new Date(2026, 11, 17))"],
		["today.toString()", today.toString()],
		["[today.toPersian(), today.toIslamic()]", [today.toPersian(), today.toIslamic()]],
		[],
		["// Newroz: the Kurdish new year"],
		["new KurdishDate(2727, 1, 1).toGregorian()", new KurdishDate(2727, 1, 1).toGregorian()],
	],
	formats: [
		['import { CalendarKind } from "@0xdolan/tsroj"'],
		['const fmt = "%A %-d %B %Y"'],
		['today.strftime(fmt, { locale: "en" })', today.strftime(fmt, { locale: "en" })],
		['today.strftime(fmt, { locale: "kmr" })', today.strftime(fmt, { locale: "kmr" })],
		['console.log(today.strftime(fmt, { locale: "ckb" }))', null, today.strftime(fmt, { locale: "ckb" })],
		[
			'console.log(today.strftime("%Y/%m/%d", { locale: "ckb", useLocaleDigits: true }))',
			null,
			today.strftime("%Y/%m/%d", { locale: "ckb", useLocaleDigits: true }),
		],
		[],
		["for (const calendar of Object.values(CalendarKind))"],
		["  console.log(calendar.padEnd(10), today.strftime(fmt, { calendar }))", null,
			Object.values(CalendarKind)
				.map((c) => `${c.padEnd(10)} ${today.strftime(fmt, { calendar: c })}`)
				.join("\n")],
	],
};

const name = process.argv[2] ?? "quick-start";
for (const [line, value, printed] of sessions[name]) {
	if (line === undefined) console.log();
	else if (line.startsWith("//")) console.log(`\x1b[90m${line}\x1b[0m`);
	else if (line.startsWith("  ")) console.log(`\x1b[33m…\x1b[0m \x1b[1m${line}\x1b[0m`);
	else console.log(code(line));
	if (printed !== undefined) console.log(printed);
	else if (value !== undefined && value !== null) console.log(show(value));
}
