// Calistirma: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import { members, memberLogos, logoSrc, searchMembers } from "../src/data/members.ts";

const ROOT = path.join(import.meta.dirname, "..", "public");
const SRC = path.join(ROOT, "gesider-sirket-logo");

test("27 uye, benzersiz ad ve id", () => {
  assert.equal(members.length, 27);
  assert.equal(new Set(members.map((m) => m.name)).size, 27);
  assert.equal(new Set(members.map((m) => m.id)).size, 27);
});

test("26 benzersiz logo; iki Securitas ayni logoyu kullanir", () => {
  assert.equal(memberLogos.length, 26);
  const securitas = members.filter((m) => m.name.startsWith("Securitas"));
  assert.deepEqual(securitas.map((m) => m.logo), ["securitas", "securitas"]);
});

test("her logonun dosyasi var, kullanilmayan logo dosyasi yok", () => {
  for (const logo of memberLogos) assert.ok(existsSync(path.join(ROOT, logoSrc(logo))), logo);
  const names = (dir) =>
    readdirSync(dir, { withFileTypes: true })
      .filter((e) => e.isFile())
      .map((e) => path.parse(e.name).name)
      .sort();
  assert.deepEqual(names(path.join(SRC, "normalized")), [...memberLogos].sort());
  assert.deepEqual(names(SRC), [...memberLogos].sort());
});

test("adlarda yalniz kisaltmalar buyuk harfli", () => {
  const allowed = new Set(["EDS", "G4S", "TAV", "MGS", "EEC", "NFS", "MAK", "ITS", "A.Ş."]);
  for (const m of members)
    for (const word of m.name.split(" "))
      if (word !== "ve" && !allowed.has(word)) assert.match(word, /^\p{Lu}[\p{Ll}]+\.?$/u, m.name);
});

test("arama Turkce harf farkina takilmaz", () => {
  const names = (q) => searchMembers(q).map((m) => m.name);
  assert.deepEqual(names("its"), ["ITS Elektronik"]);
  assert.deepEqual(names("İTS"), ["ITS Elektronik"]);
  assert.ok(names("izleme").includes("Securitas Alarm İzleme ve Güvenlik Sistemleri A.Ş."));
  assert.ok(names("İLETİŞİM").includes("Tesan İletişim A.Ş."));
  assert.ok(names("guvenlik").includes("Pronet Güvenlik Hizmetleri A.Ş."));
  assert.equal(names("  ").length, 27);
  assert.deepEqual(names("sensormatik"), []);
});
