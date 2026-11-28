// Lädt den Static Export aus out/ per FTPS zu ALL-INKL hoch.
// Aufruf: npm run deploy (baut vorher automatisch).
// Zugangsdaten stehen in .env.local (siehe .env.example), die nie committet wird.
//
// Optionen:
//   --dry-run   nur anzeigen, was hochgeladen würde, ohne Verbindung

import {Client} from "basic-ftp";
import {existsSync, readdirSync, statSync} from "node:fs";
import {join, relative} from "node:path";
import {execSync} from "node:child_process";

const OUT_DIR = "out";
const dryRun = process.argv.includes("--dry-run");

function fail(message) {
    console.error(`\nFehler: ${message}\n`);
    process.exit(1);
}

function listFiles(dir) {
    return readdirSync(dir).flatMap((name) => {
        const path = join(dir, name);
        return statSync(path).isDirectory() ? listFiles(path) : [path];
    });
}

// --- Prüfen, ob ein vollständiger Build vorliegt ---
if (!existsSync(join(OUT_DIR, "index.html"))) {
    fail(`In ${OUT_DIR}/ liegt kein fertiger Build. Bitte "npm run deploy" statt dieses Skript direkt verwenden.`);
}
if (!existsSync(join(OUT_DIR, ".htaccess"))) {
    fail(`${OUT_DIR}/.htaccess fehlt. Ohne sie fehlen Weiterleitungen und Sicherheits-Header.`);
}

// --- Hinweis auf Branch und ungespeicherte Änderungen ---
try {
    const branch = execSync("git rev-parse --abbrev-ref HEAD").toString().trim();
    const dirty = execSync("git status --porcelain --untracked-files=no").toString().trim();
    console.log(`Branch: ${branch}${dirty ? "  (mit ungespeicherten Änderungen)" : ""}`);
} catch {
    // Git nicht verfügbar: kein Problem für den Upload
}

const files = listFiles(OUT_DIR);
console.log(`${files.length} Dateien in ${OUT_DIR}/`);

if (dryRun) {
    files.forEach((f) => console.log("  " + relative(OUT_DIR, f).replaceAll("\\", "/")));
    console.log("\nProbelauf: nichts hochgeladen.");
    process.exit(0);
}

// --- Zugangsdaten laden ---
if (!existsSync(".env.local")) {
    fail(".env.local fehlt. Kopiere .env.example nach .env.local und trage deine FTP-Daten von ALL-INKL ein.");
}
process.loadEnvFile(".env.local");

const {FTP_HOST, FTP_USER, FTP_PASSWORD} = process.env;
const remoteDir = process.env.FTP_REMOTE_DIR || "/";
if (!FTP_HOST || !FTP_USER || !FTP_PASSWORD) {
    fail("In .env.local fehlen FTP_HOST, FTP_USER oder FTP_PASSWORD.");
}

// --- Hochladen ---
const client = new Client(60_000);
try {
    console.log(`Verbinde verschlüsselt mit ${FTP_HOST} ...`);
    await client.access({host: FTP_HOST, user: FTP_USER, password: FTP_PASSWORD, secure: true});

    let done = 0;
    let lastFile = "";
    client.trackProgress((info) => {
        if (info.type === "upload" && info.name !== lastFile) {
            lastFile = info.name;
            done++;
            process.stdout.write(`\r  ${done}/${files.length} Dateien`);
        }
    });

    await client.ensureDir(remoteDir);
    await client.uploadFromDir(OUT_DIR);
    client.trackProgress();

    console.log(`\n\nFertig: Homepage ist online unter ${remoteDir} auf ${FTP_HOST}.`);
} catch (err) {
    fail(`Upload fehlgeschlagen: ${err.message}`);
} finally {
    client.close();
}
