---
title: "ShotPost: getting Meyton results onto your own server automatically"
date: 2026-11-30
tags: ["project", "csharp", "dotnet", "avalonia"]
excerpt: "A desktop app in C#/.NET that reads shooting results from the database of a Meyton range system and sends them to your own server. What it does, which hurdles it removes and how it is built."
---

Many shooting clubs in Germany use an electronic range system made by Meyton. Every shot is measured and ends up in a database on the PC at the range. That is also where the results stay: if you want to show them on the club website, you have to export them or copy them by hand.

ShotPost closes that gap. The app runs on the PC next to the range system, reads the results and sends them to a server of your choice. The source code is public on [GitHub](https://github.com/Devroots-Site/ShotPost).

## What the program does

- **Read:** ShotPost connects to the Meyton database (SSMDB2, MariaDB/MySQL) and reads targets, series and hits.
- **Select:** In the settings you choose which tables and which fields are sent. A preview shows the structure of the JSON before anything leaves the building.
- **Send:** The data goes to the configured address as an HTTP POST, optionally with a custom header, for example for an API key.
- **Automatic or manual:** The sync runs at the configured interval for the current day. Individual days can also be sent manually.
- **Inspect:** A database view shows the entries of the range system without being able to change them.

## Which hurdles it removes

### Results no longer have to be typed in

Without a tool, the obvious way is manual work: export after the shooting evening, summarise, put it on the website. That takes time, depends on one person and is error-prone. With ShotPost the results are on the server shortly after the shot.

### The vendor's database stays untouched

The SSMDB2 belongs to Meyton. A tool that writes to it risks, in the worst case, the operation of the range. ShotPost therefore only runs `SELECT` queries. Table and column names come from fixed lists, values go into the query as parameters. What has already been sent is tracked in the app's own SQLite file and not in the range database.

### Different versions of the range system

Depending on the software version of the range, the schema looks different, and the database does not know its own version number. So ShotPost does not ask for the version. It checks which columns exist. If a column is missing, the query contains `NULL` in its place:

```sql
-- Older version: StandNrText does not exist yet
SELECT `ScheibenID`, NULL AS `StandNrText` FROM `Scheiben` ORDER BY ScheibenID
```

This way every version returns the same column names, and the same code fits all of them. For testing, four schema versions (V5, V7, V8, V9) run side by side as Docker containers.

### Duplicate and half-finished data

A sync that runs every few minutes must not send anything twice and must not pick up a target that is still being shot at.

- For every target a SHA-256 hash is calculated over exactly the JSON that would be sent. Same hash means nothing to do. If a value changes in the range system or the field selection changes, the target is sent again on its own.
- Targets whose latest hit is less than 60 seconds old are deferred. The shooter is probably still shooting.
- Data is sent in batches of 25 targets. A batch only counts as done after a successful response.

### Unstable network and a PC that is switched off

The internet connection at a range is not always stable, and the PC does not run every day. If a batch fails, the run stops. Whatever has arrived stays marked, the rest goes out with the next run. If ShotPost was off for a few days, the scheduler catches up on the missed days, at most seven days back. A run can be repeated at any time without anything arriving twice.

### No fixed server required

ShotPost is not tied to a particular website. Address, header and fields are configurable. The server only has to accept JSON of this shape:

```json
{ "Scheiben": [], "Serien": [], "Treffer": [] }
```

That makes it possible to connect any API of your own. Because changed targets are sent again, the server should insert or update records by their key fields.

## How it is built

| Topic | Used |
| --- | --- |
| Language and runtime | C# on .NET 10 |
| User interface | Avalonia UI 12 with MVVM (CommunityToolkit.Mvvm) |
| Access to the range database | MySqlConnector and Dapper |
| Sync state | SQLite (Microsoft.Data.Sqlite) |
| Quality | CSharpier, analyzers, GitHub Actions |
| Documentation | VitePress |

Two decisions are worth explaining:

**Dapper instead of EF Core.** At work I use EF Core a lot. It does not fit here: the database is not mine, I do not apply migrations, and depending on the version some columns are missing. A fixed EF model would fail on that. With Dapper and hand-built queries it is little code.

**SQLite instead of a JSON file.** Keeping the sync state in a JSON file would be slow with many targets and broken after a crash in the middle of a write. SQLite writes transactionally and ships the native library for Windows, Linux and macOS.

In CI, warnings are errors. Formatting, build and analyzers run on every pull request. The developer documentation lives in the same repository and is maintained together with the code.

## Status and next steps

ShotPost is in development. The foundation, settings, database view and data access are on the main branch. The sync with its dashboard and the installers for Windows, Linux and macOS are open pull requests waiting for review. I know the open points: the database password is still stored unencrypted in the settings file, and the installers are not signed yet.

## What I take away

- **Feature detection beats version numbers.** Checking what is actually there is more robust than relying on a number that does not exist.
- **Repeatability first.** If every run can safely run again, network errors become a side issue.
- **Only read from systems you do not own.** That clear boundary made many decisions easier.
- **C# and .NET in my own time too.** Since I started working with C# professionally, I wanted to build a project of my own with it from scratch. Avalonia was a good way into desktop user interfaces.
