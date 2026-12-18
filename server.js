// Server Ajian Silit Ireng (gabungan semua modul server jadi satu file).

// ../../../tmp/claude-0/-home-claude/54e9e386-f02b-5817-a85e-d040f9b25c53/scratchpad/b/flatsrc/server.js
import express from "express";
import http from "http";
import path from "path";
import crypto from "crypto";
import { fileURLToPath } from "url";
import { Server } from "socket.io";

// public/shared/characters.js
var B = {
  jab: ["Jab", "jabL", 34, 0.1, 0.08, 0.16, 1.9, 1.5],
  cross: ["Cross", "jabR", 40, 0.12, 0.08, 0.18, 2, 2],
  hook: ["Hook", "hook", 48, 0.16, 0.09, 0.22, 1.9, 3],
  upper: ["Uppercut", "upper", 60, 0.18, 0.1, 0.3, 1.8, 3],
  kick: ["Tendang", "kick", 50, 0.15, 0.1, 0.22, 2.3, 3],
  round: ["Tendang Putar", "round", 64, 0.22, 0.12, 0.28, 2.4, 5],
  spin: ["Tendang Angin", "spin", 68, 0.22, 0.18, 0.28, 2.4, 5],
  knee: ["Lutut", "knee", 48, 0.13, 0.09, 0.2, 1.7, 2],
  elbow: ["Siku", "elbow", 46, 0.12, 0.08, 0.18, 1.7, 2],
  claw: ["Cakar", "claw", 42, 0.11, 0.09, 0.17, 2, 2],
  slam: ["Hantam", "slam", 78, 0.3, 0.1, 0.34, 2.1, 6],
  palm: ["Tapak", "palm", 58, 0.18, 0.1, 0.26, 2.2, 5]
};
var S = (name, type, o) => ({ name, type, startup: 0.3, active: 0.15, recovery: 0.35, dmg: 100, range: 2.4, arc: 130, kb: 5, stun: 0, launch: 0, hits: 1, cost: 150, cd: 6, ...o });
var U = (name, type, o) => S(name, type, { startup: 1.1, recovery: 0.6, dmg: 240, cost: 700, cd: 12, kb: 10, launch: 6, freeze: 0.75, ...o });
var CHARACTERS = [
  {
    id: "paying",
    name: "PAYING",
    role: "Dark Mystic Fighter",
    tier: "S+ LEGENDARY",
    title: "THE KING OF SILIT IRENG",
    desc: "Penguasa ajian hitam. Energi gelapnya membuat arena tunduk.",
    stats: { hp: 1e3, atk: 150, def: 125, spd: 115, en: 1e3 },
    color: "#9b3dff",
    fx: "dark",
    look: { h: 1.07, w: 1.14, bulk: 1.12, skin: 11039054, hair: "long", hairColor: 722960, head: "crown", top: "robe", bottom: "sarong", c1: 1511455, c2: 3872092, c3: 14264638, extras: ["cape", "pauldron", "bracer", "sash", "eyes"] },
    basics: [B.jab, B.cross, B.kick, B.upper],
    skills: [
      S("Silit Ireng", "aoe", { dmg: 130, range: 3.4, arc: 360, kb: 11, launch: 4, startup: 0.38, cost: 180, cd: 7, anim: "burst", fxk: "darkburst" }),
      S("Bayangan Hitam", "teleport", { dmg: 80, range: 2.2, arc: 200, kb: 2, stun: 0.45, startup: 0.28, cost: 160, cd: 8, anim: "jabR", fxk: "darksmoke" }),
      S("Pukulan Gaib", "rush", { dmg: 135, range: 2.1, kb: 6, stun: 0.6, startup: 0.4, active: 0.22, dash: 12, cost: 220, cd: 8, anim: "power", fxk: "darkfist" })
    ],
    ult: U("AJIAN SILIT IRENG", "projectile", { dmg: 270, startup: 1.9, freeze: 1.55, radius: 1.3, speed: 13, homing: 2.6, blast: 3.4, kb: 15, launch: 8, anim: "ajian", fxk: "ajian", life: 2 }),
    combos: [
      ["Ajian Pembuka", ["A", "A", "A", "S1"]],
      ["Gaib Penghancur", ["A", "A", "A", "S3", "A"]],
      ["Takhta Silit Ireng", ["S2", "A", "U"]]
    ]
  },
  {
    id: "repan",
    name: "REPAN",
    role: "Speed Fighter",
    tier: "A",
    title: "Si Kilat Karang Wungu",
    desc: "Serangan cepat, dash, dan bayangan semu yang membingungkan.",
    stats: { hp: 860, atk: 132, def: 102, spd: 122, en: 900 },
    color: "#ff5a3c",
    fx: "ember",
    look: { h: 0.98, w: 0.9, bulk: 0.85, skin: 12618339, hair: "spiky", hairColor: 8002832, head: "headband", top: "vest", bottom: "pants", c1: 11740702, c2: 2234908, c3: 16761165, extras: ["scarf", "bracer"] },
    basics: [B.jab, B.jab, B.cross, B.kick],
    skills: [
      S("Dash Merah", "rush", { dmg: 95, dash: 17, active: 0.24, startup: 0.14, cd: 5, anim: "jabR", fxk: "trail" }),
      S("Serangan Semu", "rush", { dmg: 42, hits: 3, interval: 0.11, active: 0.34, dash: 9, kb: 1.5, cd: 7, anim: "flurry", fxk: "phantom" }),
      S("Langkah Bayang", "teleport", { dmg: 80, stun: 0.35, startup: 0.16, cd: 8, anim: "kick", fxk: "phantom" })
    ],
    ult: U("Seribu Bayangan", "rush", { dmg: 38, hits: 7, interval: 0.12, active: 0.9, dash: 14, kb: 2, launch: 4, anim: "flurry", fxk: "phantom", startup: 0.8, freeze: 0.55 }),
    combos: [["Kilat Ganda", ["A", "A", "S1"]], ["Tiga Bayangan", ["A", "A", "A", "S2"]], ["Badai Semu", ["S3", "A", "U"]]]
  },
  {
    id: "mirz",
    name: "MIRZ",
    role: "Kicking Specialist",
    tier: "A",
    title: "Tendangan Elang",
    desc: "Tendangan berputar dan serangan udara dari segala arah.",
    stats: { hp: 880, atk: 135, def: 106, spd: 108, en: 880 },
    color: "#33d6c2",
    fx: "wind",
    look: { h: 1.06, w: 0.94, bulk: 0.9, skin: 12157016, hair: "ponytail", hairColor: 1381653, head: "headband", top: "shirt", bottom: "hakama", c1: 1013358, c2: 1193019, c3: 15267056, extras: ["sash", "anklet"] },
    basics: [B.kick, B.knee, B.round, B.spin],
    skills: [
      S("Gasing Angin", "aoe", { dmg: 40, hits: 3, interval: 0.14, active: 0.45, range: 2.8, arc: 360, kb: 4, cd: 6, anim: "spin", fxk: "wind" }),
      S("Elang Menukik", "rush", { dmg: 110, dash: 13, hop: 6, active: 0.3, launch: 3, cd: 7, anim: "flykick", fxk: "wind" }),
      S("Sabit Udara", "projectile", { dmg: 90, speed: 14, radius: 0.7, cd: 6, anim: "round", fxk: "wind" })
    ],
    ult: U("Topan Elang", "aoe", { dmg: 50, hits: 5, interval: 0.18, active: 0.9, range: 4.2, arc: 360, kb: 4, launch: 6, anim: "spin", fxk: "wind", startup: 0.9, freeze: 0.6 }),
    combos: [["Sapuan Elang", ["A", "A", "S1"]], ["Terbang Tinggi", ["A", "A", "A", "S2"]], ["Puting Beliung", ["S3", "S1", "U"]]]
  },
  {
    id: "udin",
    name: "UDIN",
    role: "Heavy Fighter",
    tier: "A",
    title: "Banteng Sawah",
    desc: "Lambat tetapi tebal. Sekali hantam, tanah retak.",
    stats: { hp: 990, atk: 132, def: 124, spd: 84, en: 850 },
    color: "#d98b2b",
    fx: "earth",
    look: { h: 1, w: 1.34, bulk: 1.45, skin: 10118208, hair: "bald", hairColor: 1118481, head: "udeng", top: "bare", bottom: "sarong", c1: 8014358, c2: 4139540, c3: 14857818, extras: ["belly", "mustache", "bracer"] },
    basics: [B.cross, B.hook, B.elbow, B.slam],
    skills: [
      S("Gempa Bumi", "aoe", { dmg: 105, range: 3.6, arc: 360, stun: 0.5, startup: 0.45, cd: 8, anim: "slam", fxk: "quake" }),
      S("Badan Baja", "buff", { dmg: 0, buff: { def: 1.5, atk: 1.15, dur: 6 }, cd: 12, startup: 0.25, anim: "roar", fxk: "shield" }),
      S("Seruduk Banteng", "rush", { dmg: 115, dash: 11, active: 0.4, kb: 12, cd: 7, anim: "charge", fxk: "quake", armor: true })
    ],
    ult: U("Gunung Runtuh", "zone", { dmg: 250, delay: 0.45, radius: 3.3, anim: "slam", fxk: "quake", launch: 8 }),
    combos: [["Palu Desa", ["A", "A", "S1"]], ["Banteng Ngamuk", ["S3", "A", "A"]], ["Longsor", ["S1", "A", "U"]]]
  },
  {
    id: "joeng",
    name: "JOENG",
    role: "Counter Fighter",
    tier: "A",
    title: "Cermin Silat",
    desc: "Membaca gerakan lawan, menangkis, lalu membalas.",
    stats: { hp: 900, atk: 134, def: 114, spd: 100, en: 900 },
    color: "#7fd0ff",
    fx: "water",
    look: { h: 1.02, w: 1, bulk: 0.98, skin: 13210988, hair: "topknot", hairColor: 2759442, head: "none", top: "robe", bottom: "hakama", c1: 15199472, c2: 2046819, c3: 8376575, extras: ["sash"] },
    basics: [B.cross, B.elbow, B.palm, B.kick],
    skills: [
      S("Jurus Cermin", "counter", { dmg: 135, window: 0.75, startup: 0.08, recovery: 0.3, stun: 0.8, cd: 7, anim: "stance", fxk: "water" }),
      S("Tapak Ombak", "projectile", { dmg: 90, speed: 11, radius: 0.9, kb: 8, cd: 6, anim: "palm", fxk: "water" }),
      S("Balik Arus", "melee", { dmg: 105, range: 2.6, arc: 160, stun: 0.55, startup: 0.22, cd: 7, anim: "sweep", fxk: "water" })
    ],
    ult: U("Samudra Pembalas", "aoe", { dmg: 235, range: 4.4, arc: 360, stun: 0.4, anim: "burst", fxk: "water" }),
    combos: [["Riak Balasan", ["A", "A", "S2"]], ["Ombak Ganda", ["S3", "A", "A"]], ["Pasang Surut", ["A", "S3", "U"]]]
  },
  {
    id: "alip",
    name: "ALIP",
    role: "Shadow Assassin",
    tier: "A",
    title: "Belati Malam",
    desc: "Cepat, rapuh, dan muncul dari tempat yang tak terduga.",
    stats: { hp: 820, atk: 140, def: 98, spd: 120, en: 900 },
    color: "#5b6cff",
    fx: "shadow",
    look: { h: 0.97, w: 0.9, bulk: 0.82, skin: 11565912, hair: "short", hairColor: 789522, head: "hood", top: "shirt", bottom: "pants", c1: 1316395, c2: 723990, c3: 5991679, extras: ["mask", "daggers", "scarf"] },
    basics: [B.claw, B.claw, B.knee, B.spin],
    skills: [
      S("Tikaman Bayang", "teleport", { dmg: 105, stun: 0.4, startup: 0.2, cd: 7, anim: "claw", fxk: "shadow" }),
      S("Jarum Gelap", "projectile", { dmg: 36, count: 3, spread: 0.22, speed: 18, radius: 0.45, kb: 1, cd: 5, anim: "throw", fxk: "shadow" }),
      S("Tarian Belati", "rush", { dmg: 36, hits: 4, interval: 0.09, active: 0.36, dash: 8, kb: 1, cd: 7, anim: "flurry", fxk: "shadow" })
    ],
    ult: U("Eksekusi Tengah Malam", "teleport", { dmg: 52, hits: 5, interval: 0.14, active: 0.72, range: 2.6, arc: 360, kb: 2, launch: 5, anim: "flurry", fxk: "shadow", startup: 0.85, freeze: 0.6 }),
    combos: [["Gores Senyap", ["A", "A", "S3"]], ["Muncul Hilang", ["S1", "A", "A"]], ["Akhir Malam", ["S2", "S1", "U"]]]
  },
  {
    id: "fadil",
    name: "FADIL",
    role: "Power Fighter",
    tier: "A",
    title: "Tinju Besi",
    desc: "Setiap pukulan adalah penghancur pertahanan.",
    stats: { hp: 920, atk: 146, def: 112, spd: 92, en: 870 },
    color: "#ff8a1f",
    fx: "fire",
    look: { h: 1.08, w: 1.22, bulk: 1.25, skin: 10906951, hair: "mohawk", hairColor: 1051658, head: "none", top: "vest", bottom: "pants", c1: 3811874, c2: 1643540, c3: 16747039, extras: ["gauntlet", "belt", "beard"] },
    basics: [B.cross, B.hook, B.upper, B.slam],
    skills: [
      S("Tinju Meteor", "melee", { dmg: 140, range: 2.4, kb: 12, startup: 0.48, unblockable: true, cd: 8, anim: "power", fxk: "fire" }),
      S("Ledakan Besi", "aoe", { dmg: 100, range: 3, arc: 360, kb: 9, burn: 36, cd: 7, anim: "slam", fxk: "fire" }),
      S("Terjang Api", "rush", { dmg: 105, dash: 13, active: 0.28, burn: 24, cd: 6, anim: "charge", fxk: "fire" })
    ],
    ult: U("Kepalan Kiamat", "rush", { dmg: 265, dash: 18, active: 0.4, range: 2.4, unblockable: true, anim: "power", fxk: "fire" }),
    combos: [["Palu Api", ["A", "A", "S2"]], ["Hancur Total", ["S3", "A", "S1"]], ["Kiamat Kecil", ["A", "A", "A", "U"]]]
  },
  {
    id: "rido",
    name: "RIDO",
    role: "Energy Fighter",
    tier: "A",
    title: "Penjaga Cahaya",
    desc: "Menguasai pertarungan jarak jauh dengan bola energi.",
    stats: { hp: 860, atk: 134, def: 104, spd: 100, en: 980 },
    color: "#38ff8a",
    fx: "spirit",
    look: { h: 1, w: 0.96, bulk: 0.94, skin: 12881510, hair: "curly", hairColor: 2102542, head: "blangkon", top: "robe", bottom: "sarong", c1: 1332013, c2: 732698, c3: 10354628, extras: ["beads", "sash"] },
    basics: [B.jab, B.palm, B.kick, B.palm],
    skills: [
      S("Bola Sukma", "projectile", { dmg: 95, speed: 13, radius: 0.6, cost: 120, cd: 3.5, anim: "palm", fxk: "spirit" }),
      S("Hujan Cahaya", "zone", { dmg: 120, delay: 0.7, radius: 2.2, launch: 4, cd: 8, anim: "raise", fxk: "spirit" }),
      S("Ledakan Sukma", "aoe", { dmg: 75, range: 2.8, arc: 360, kb: 14, startup: 0.2, cd: 7, anim: "burst", fxk: "spirit" })
    ],
    ult: U("Matahari Sukma", "projectile", { dmg: 245, radius: 1.6, speed: 11, homing: 1.4, blast: 3, anim: "raise", fxk: "spirit", life: 2.2 }),
    combos: [["Dorong Cahaya", ["A", "A", "S1"]], ["Langit Terbelah", ["S3", "S2"]], ["Tiga Sukma", ["A", "S1", "U"]]]
  },
  {
    id: "ardo",
    name: "ARDO",
    role: "Aggressive Fighter",
    tier: "A",
    title: "Naga Merah",
    desc: "Terus menekan dengan serangan beruntun berkekuatan naga.",
    stats: { hp: 900, atk: 140, def: 104, spd: 106, en: 880 },
    color: "#ff2e4d",
    fx: "dragon",
    look: { h: 1.03, w: 1.08, bulk: 1.05, skin: 11893330, hair: "spiky", hairColor: 14232363, head: "horns", top: "bare", bottom: "hakama", c1: 8327458, c2: 2820624, c3: 15905084, extras: ["tattoo", "belt", "bracer", "tail"] },
    basics: [B.claw, B.hook, B.knee, B.round],
    skills: [
      S("Cakar Naga", "rush", { dmg: 40, hits: 3, interval: 0.1, active: 0.3, dash: 8, kb: 1.5, cd: 5, anim: "flurry", fxk: "dragon" }),
      S("Napas Naga", "projectile", { dmg: 92, speed: 12, radius: 0.8, burn: 30, cd: 6, anim: "roar", fxk: "dragon" }),
      S("Amuk Naga", "buff", { dmg: 0, buff: { atk: 1.3, spd: 1.15, dur: 6 }, startup: 0.25, cd: 13, anim: "roar", fxk: "dragon" })
    ],
    ult: U("Naga Murka", "projectile", { dmg: 250, radius: 1.4, speed: 15, homing: 1.8, blast: 2.8, burn: 40, anim: "palm", fxk: "dragon", life: 1.8 }),
    combos: [["Taring Ganda", ["A", "A", "S1"]], ["Sisik Membara", ["S3", "A", "A"]], ["Raja Naga", ["A", "S2", "U"]]]
  },
  {
    id: "reza",
    name: "REZA",
    role: "Martial Artist",
    tier: "A",
    title: "Pewaris Perguruan",
    desc: "Kombinasi pukulan dan tendangan yang rapi dan seimbang.",
    stats: { hp: 900, atk: 136, def: 110, spd: 104, en: 890 },
    color: "#ffe066",
    fx: "gold",
    look: { h: 1.01, w: 1.02, bulk: 1, skin: 12289116, hair: "short", hairColor: 1774092, head: "udeng", top: "shirt", bottom: "pants", c1: 1907999, c2: 1118483, c3: 15054138, extras: ["belt", "sash"] },
    basics: [B.jab, B.cross, B.hook, B.round],
    skills: [
      S("Pukulan Beruntun", "melee", { dmg: 34, hits: 4, interval: 0.09, active: 0.36, range: 2.3, kb: 1.2, cd: 6, anim: "flurry", fxk: "gold" }),
      S("Tendangan Guntur", "melee", { dmg: 110, range: 2.7, arc: 180, launch: 5, kb: 7, cd: 7, anim: "round", fxk: "gold" }),
      S("Sapuan Bumi", "melee", { dmg: 85, range: 2.6, arc: 300, stun: 0.6, cd: 7, anim: "sweep", fxk: "gold" })
    ],
    ult: U("Jurus Pamungkas Perguruan", "rush", { dmg: 48, hits: 5, interval: 0.15, active: 0.75, dash: 12, kb: 2, launch: 7, anim: "flurry", fxk: "gold", startup: 0.9, freeze: 0.6 }),
    combos: [["Dasar Perguruan", ["A", "A", "S1"]], ["Guntur Sapu", ["A", "S3", "S2"]], ["Lulus Ujian", ["A", "A", "A", "U"]]]
  },
  {
    id: "rama",
    name: "RAMA",
    role: "Defensive Fighter",
    tier: "A",
    title: "Benteng Keraton",
    desc: "Pertahanan kokoh dengan serangan balasan yang menyakitkan.",
    stats: { hp: 970, atk: 128, def: 128, spd: 90, en: 880 },
    color: "#e8c35a",
    fx: "holy",
    look: { h: 1.04, w: 1.22, bulk: 1.18, skin: 11499088, hair: "short", hairColor: 1314829, head: "helm", top: "armor", bottom: "sarong", c1: 9071394, c2: 5904922, c3: 16045946, extras: ["pauldron", "shield", "bracer"] },
    basics: [B.elbow, B.cross, B.knee, B.palm],
    skills: [
      S("Perisai Keraton", "counter", { dmg: 110, window: 1, startup: 0.08, stun: 0.6, cd: 7, anim: "stance", fxk: "shield" }),
      S("Dorongan Benteng", "rush", { dmg: 100, dash: 11, active: 0.3, kb: 13, stun: 0.2, armor: true, cd: 6, anim: "charge", fxk: "holy" }),
      S("Restu Leluhur", "buff", { dmg: 0, heal: 90, buff: { def: 1.3, dur: 5 }, startup: 0.5, cost: 250, cd: 16, anim: "raise", fxk: "holy" })
    ],
    ult: U("Tembok Seribu Raja", "aoe", { dmg: 225, range: 4, arc: 360, stun: 0.8, buff: { def: 1.4, dur: 6 }, anim: "slam", fxk: "holy" }),
    combos: [["Gebrakan Benteng", ["A", "A", "S2"]], ["Dorong Jatuh", ["S2", "A", "A"]], ["Titah Raja", ["A", "S2", "U"]]]
  },
  {
    id: "fajar",
    name: "FAJAR",
    role: "Lightning Fighter",
    tier: "A",
    title: "Anak Petir",
    desc: "Gerak secepat kilat dengan sengatan yang melumpuhkan.",
    stats: { hp: 860, atk: 134, def: 102, spd: 118, en: 910 },
    color: "#48c8ff",
    fx: "lightning",
    look: { h: 0.99, w: 0.95, bulk: 0.9, skin: 13078890, hair: "spiky", hairColor: 15398655, head: "goggles", top: "vest", bottom: "pants", c1: 742292, c2: 1055790, c3: 16773468, extras: ["bracer", "bolt", "anklet"] },
    basics: [B.jab, B.kick, B.elbow, B.spin],
    skills: [
      S("Sengatan Kilat", "rush", { dmg: 90, dash: 18, active: 0.2, stun: 0.4, startup: 0.14, cd: 6, anim: "jabR", fxk: "lightning" }),
      S("Petir Menyambar", "zone", { dmg: 105, delay: 0.55, radius: 1.9, stun: 0.5, cd: 7, anim: "raise", fxk: "lightning" }),
      S("Cakram Listrik", "projectile", { dmg: 80, speed: 19, radius: 0.55, stun: 0.3, cd: 5, anim: "throw", fxk: "lightning" })
    ],
    ult: U("Amarah Halilintar", "zone", { dmg: 245, delay: 0.35, radius: 3.2, stun: 0.6, anim: "raise", fxk: "lightning" }),
    combos: [["Arus Pendek", ["A", "A", "S1"]], ["Setrum Ganda", ["S3", "S2"]], ["Badai Petir", ["A", "S1", "U"]]]
  }
];
var TUNE = { paying: 0.87, repan: 0.85, mirz: 1.22, udin: 1.01, joeng: 0.89, alip: 0.92, fadil: 0.98, rido: 1.18, ardo: 0.96, reza: 1.14, rama: 0.87, fajar: 1.14 };
for (const c of CHARACTERS) {
  c.tune = TUNE[c.id];
  c.basics = c.basics.map(([name, anim, dmg, startup, active, recovery, range, kb], i) => ({ name, anim, type: "melee", dmg, startup, active, recovery, range, kb, arc: 130, hits: 1, stun: 0, launch: i === 3 ? 4 : 0, cost: 0, cd: 0, fxk: c.fx }));
  c.ult.ult = true;
}
var BY_ID = Object.fromEntries(CHARACTERS.map((c) => [c.id, c]));
var ARENAS = [
  { id: "desa", name: "Desa Karang Wungu", desc: "Senja di kampung: rumah joglo, obor, dan sawah." },
  { id: "hutan", name: "Hutan Mistis", desc: "Pohon raksasa, jamur bercahaya, dan kunang-kunang." },
  { id: "pura", name: "Pura Kuno", desc: "Candi bentar berlumut di bawah cahaya bulan." },
  { id: "lapangan", name: "Lapangan Persilatan", desc: "Gelanggang perguruan dengan umbul-umbul." },
  { id: "gunung", name: "Gunung Angker", desc: "Kawah membara dan hujan abu." }
];

// public/shared/comboSystem.js
var WINDOW = 2.6;
var matches = (seq, pat) => pat.length <= seq.length && pat.every((k, i) => seq[seq.length - pat.length + i] === k);
function comboPreview(f, key) {
  if (!key || key === "C") return null;
  const seq = [...f.seq, key];
  return f.c.combos.filter(([, p]) => matches(seq, p)).sort((a, b) => b[1].length - a[1].length)[0] || null;
}
function comboAfterHit(m, f, key, combo) {
  if (!key || key === "C") return;
  f.seq.push(key);
  if (f.seq.length > 6) f.seq.shift();
  f.seqT = WINDOW;
  if (combo) {
    m.events.push({ t: "combo", s: f.slot, name: combo[0] });
    f.en = Math.min(f.men, f.en + 100);
    f.seq = [];
  }
}
function comboReset(f) {
  f.seq = [];
  f.seqT = 0;
}

// public/shared/skillSystem.js
var hitData = (f, mv, extra) => ({
  dmg: mv.dmg,
  kb: mv.kb,
  stun: mv.stun,
  launch: mv.launch,
  unblockable: mv.unblockable,
  burn: mv.burn,
  fx: mv.fxk,
  ult: mv.ult,
  ...extra
});
function resolveMove(m, f, foe, mv, key, { first = true, ...extra } = {}) {
  const combo = first ? comboPreview(f, key) : null;
  const h = hitData(f, mv, extra);
  if (combo) {
    h.bonus = 1.3;
    if (!h.launch) h.stun = Math.max(h.stun, 0.6);
  }
  const landed = applyHit(m, f, foe, h);
  if (landed && first) comboAfterHit(m, f, key, combo);
  return landed;
}
function executeSkill(m, f, foe) {
  const mv = f.move, { s, a } = f.times, t = f.t, key = f.moveKey;
  if (!mv) return;
  if (mv.type === "melee" && t < s + a) {
    const d = dist(f, foe);
    if (d > 1.35 && d < mv.range + 1.3) {
      f.ang = angleTo(f, foe);
      f.vx = Math.sin(f.ang) * 6;
      f.vz = Math.cos(f.ang) * 6;
    }
  }
  if (t < s) return;
  const activeNow = t <= s + a;
  if (mv.type === "melee") {
    const n = mv.hits || 1, iv = mv.interval ? mv.interval * a / mv.active : a;
    while (f.move === mv && f.hitCount < n && t >= s + f.hitCount * iv) {
      const i = f.hitCount++;
      if (inCone(f, foe, mv.range, mv.arc)) land(m, f, foe, mv, key, i, n);
      else if (i === 0) whiff(f);
    }
  } else if (mv.type === "rush") {
    if (!f.dashed) {
      f.dashed = true;
      emit(m, { t: "dash", s: f.slot, fx: mv.fxk });
    }
    if (activeNow) {
      const d = dist(f, foe);
      f.ang += wrapAngle(angleTo(f, foe) - f.ang) * 0.25;
      const v = d > 1.1 ? mv.dash : 0;
      f.vx = Math.sin(f.ang) * v;
      f.vz = Math.cos(f.ang) * v;
      if (mv.hop && !f.hopped && f.y <= 0) {
        f.vy = mv.hop;
        f.hopped = true;
      }
      const n = mv.hits || 1, iv = mv.interval ? mv.interval * a / mv.active : 0;
      if (f.hitCount < n && inCone(f, foe, mv.range, 150) && (f.hitCount === 0 || t >= f.nextHit)) {
        const i = f.hitCount++;
        f.nextHit = t + iv;
        land(m, f, foe, mv, key, i, n);
      }
    } else {
      f.vx *= 0.6;
      f.vz *= 0.6;
      if (!f.hitCount) whiff(f);
    }
  } else if (mv.type === "teleport") {
    const n = mv.hits || 1, iv = mv.interval ? mv.interval * a / mv.active : a;
    if (f.hitCount < n && t >= s + f.hitCount * iv) {
      const i = f.hitCount++;
      const from = { x: f.x, z: f.z };
      const side = i === 0 ? foe.ang + Math.PI : foe.ang + Math.PI + i * 2.4;
      f.x = clampR(foe.x + Math.sin(side) * 1.15, foe.z + Math.cos(side) * 1.15)[0];
      f.z = clampR(foe.x + Math.sin(side) * 1.15, foe.z + Math.cos(side) * 1.15)[1];
      f.ang = angleTo(f, foe);
      emit(m, { t: "teleport", s: f.slot, x0: from.x, z0: from.z, x: f.x, z: f.z, fx: mv.fxk });
      if (inCone(f, foe, mv.range, mv.arc || 200)) land(m, f, foe, mv, key, i, n);
    }
  } else if (mv.type === "aoe") {
    const n = mv.hits || 1, iv = mv.interval ? mv.interval * a / mv.active : a;
    if (f.hitCount < n && t >= s + f.hitCount * iv) {
      const i = f.hitCount++;
      emit(m, { t: "boom", x: f.x, z: f.z, r: mv.range, fx: mv.fxk, ult: !!mv.ult, s: f.slot });
      if (i === 0 && mv.buff) addBuff(m, f, mv);
      if (dist(f, foe) <= mv.range && foe.y < 2.2) land(m, f, foe, mv, key, i, n);
      else if (i === 0) whiff(f);
    }
  } else if (f.hitCount === 0) {
    f.hitCount = 1;
    if (mv.type === "projectile") {
      const count = mv.count || 1;
      for (let i = 0; i < count; i++) {
        const ang = angleTo(f, foe) + (i - (count - 1) / 2) * (mv.spread || 0);
        m.projectiles.push({
          id: m.nextId++,
          owner: f.slot,
          key,
          mv,
          x: f.x + Math.sin(ang) * 0.8,
          y: f.y + 1.3,
          z: f.z + Math.cos(ang) * 0.8,
          ang,
          speed: mv.speed,
          radius: mv.radius,
          homing: mv.homing || 0,
          life: mv.life || 1.4,
          fx: mv.fxk,
          ult: !!mv.ult,
          first: i === 0
        });
      }
      emit(m, { t: "shoot", s: f.slot, fx: mv.fxk, ult: !!mv.ult });
    } else if (mv.type === "zone") {
      m.zones.push({ id: m.nextId++, owner: f.slot, key, mv, x: foe.x, z: foe.z, radius: mv.radius, t: mv.delay, fx: mv.fxk });
    } else if (mv.type === "buff") {
      addBuff(m, f, mv);
      comboAfterHit(m, f, key, comboPreview(f, key));
      f.connected = true;
    }
  }
}
function land(m, f, foe, mv, key, i, n) {
  const last2 = i === n - 1;
  const ok = resolveMove(m, f, foe, mv, key, { first: !f.connected, launch: last2 ? mv.launch : 0, kb: last2 ? mv.kb : Math.min(mv.kb, 1.5) });
  if (ok || foe.st === "block") f.connected = true;
}
function whiff(f) {
  comboReset(f);
}
function inCone(f, foe, range, arc = 130) {
  if (dist(f, foe) > range + 0.15 || Math.abs(foe.y - f.y) > 1.8) return false;
  return arc >= 360 || dist(f, foe) < 0.95 || Math.abs(wrapAngle(angleTo(f, foe) - f.ang)) <= arc * Math.PI / 360;
}
function clampR(x, z) {
  const r = Math.hypot(x, z), M = ARENA_R - 0.5;
  return r > M ? [x * M / r, z * M / r] : [x, z];
}
function addBuff(m, f, mv) {
  if (mv.buff) f.buffs.push({ ...mv.buff, t: mv.buff.dur });
  if (mv.heal) f.hp = Math.min(f.mhp, f.hp + mv.heal);
  emit(m, { t: "buff", s: f.slot, x: f.x, z: f.z, fx: mv.fxk, heal: mv.heal || 0 });
}
function updateProjectiles(m, dt) {
  for (const p of [...m.projectiles]) {
    if (m.phase !== "fight") return;
    const f = m.fighters[p.owner], foe = m.fighters[1 - p.owner];
    if (p.homing) p.ang += Math.max(-p.homing * dt, Math.min(p.homing * dt, wrapAngle(angleTo(p, foe) - p.ang)));
    p.x += Math.sin(p.ang) * p.speed * dt;
    p.z += Math.cos(p.ang) * p.speed * dt;
    p.life -= dt;
    const touch = dist(p, foe) < p.radius + 0.45 && foe.y < 2 && foe.invuln <= 0 && foe.st !== "down" && foe.st !== "getup";
    const gone = p.life <= 0 || Math.hypot(p.x, p.z) > ARENA_R + 2;
    if (!touch && !gone) continue;
    m.projectiles.splice(m.projectiles.indexOf(p), 1);
    const mv = p.mv, inBlast = mv.blast ? dist(p, foe) < mv.blast : touch;
    emit(m, { t: "boom", x: p.x, z: p.z, r: mv.blast || p.radius * 1.6, fx: p.fx, ult: p.ult, s: p.owner, proj: true });
    if (p.ult) m.slow = 0.7;
    if (inBlast) resolveMove(m, f, foe, mv, p.key, { first: p.first, projectile: true, from: { x: p.x - Math.sin(p.ang), z: p.z - Math.cos(p.ang) } });
  }
}
function updateZones(m, dt) {
  for (const z of [...m.zones]) {
    if (m.phase !== "fight") return;
    if ((z.t -= dt) > 0) continue;
    m.zones.splice(m.zones.indexOf(z), 1);
    const f = m.fighters[z.owner], foe = m.fighters[1 - z.owner];
    emit(m, { t: "boom", x: z.x, z: z.z, r: z.radius, fx: z.fx, ult: !!z.mv.ult, s: z.owner, sky: true });
    if (z.mv.ult) m.slow = 0.7;
    if (dist(z, foe) <= z.radius + 0.3) resolveMove(m, f, foe, z.mv, z.key, { from: { x: z.x, z: z.z }, projectile: true });
  }
}

// public/shared/combatSystem.js
var TICK = 1 / 30;
var ARENA_R = 9;
var MATCH_TIME = 99;
var BUTTONS = ["A", "S1", "S2", "S3", "U", "D", "J"];
var SLOT = { S1: 0, S2: 1, S3: 2, U: 3 };
var wrapAngle = (a) => Math.atan2(Math.sin(a), Math.cos(a));
var dist = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
var angleTo = (a, b) => Math.atan2(b.x - a.x, b.z - a.z);
function makeFighter(slot, charId) {
  const c = BY_ID[charId];
  return {
    slot,
    c,
    x: slot ? 3.2 : -3.2,
    y: 0,
    z: 0,
    ang: slot ? -Math.PI / 2 : Math.PI / 2,
    vx: 0,
    vy: 0,
    vz: 0,
    hp: c.stats.hp,
    mhp: c.stats.hp,
    en: c.stats.en * 0.35,
    men: c.stats.en,
    st: "idle",
    t: 0,
    dur: 0,
    move: null,
    moveKey: null,
    hitCount: 0,
    connected: false,
    chain: 0,
    chainT: 0,
    cd: [0, 0, 0, 0],
    dodgeCd: 0,
    invuln: 0,
    guard: 100,
    blockT: 0,
    buffs: [],
    burn: 0,
    burnT: 0,
    input: { mx: 0, mz: 0, block: false },
    buffer: null,
    bufferT: 0,
    seq: [],
    seqT: 0,
    streak: 0,
    streakT: 0,
    taken: 0,
    dealt: 0,
    maxStreak: 0,
    frozen: 0
  };
}
function createMatch(chars, arena = "desa") {
  const paying = chars.includes("paying");
  return {
    arena,
    fighters: chars.map((c, i) => makeFighter(i, c)),
    projectiles: [],
    zones: [],
    events: [],
    phase: "intro",
    phaseT: paying ? 5 : 3.2,
    introLen: paying ? 5 : 3.2,
    time: MATCH_TIME,
    slow: 0,
    winner: null,
    nextId: 1
  };
}
var emit = (m, e) => m.events.push(e);
var buffMul = (f, k) => f.buffs.reduce((v, b) => v * (b[k] || 1), 1);
var speedOf = (f) => f.c.stats.spd * buffMul(f, "spd");
var tempo = (f) => 0.55 + 0.45 * speedOf(f) / 100;
var foeOf = (m, f) => m.fighters[1 - f.slot];
var FREE = /* @__PURE__ */ new Set(["idle", "walk", "run", "block"]);
function setInput(m, slot, data) {
  const f = m.fighters[slot];
  if (!f) return;
  let mx = Number(data?.mx) || 0, mz = Number(data?.mz) || 0;
  const len = Math.hypot(mx, mz);
  if (len > 1) {
    mx /= len;
    mz /= len;
  }
  f.input.mx = mx;
  f.input.mz = mz;
  f.input.block = !!data?.block;
}
function pressButton(m, slot, btn) {
  const f = m.fighters[slot];
  if (!f || m.phase !== "fight" || !BUTTONS.includes(btn)) return;
  f.buffer = btn;
  f.bufferT = 0.3;
}
function setState(f, st, dur = 0) {
  f.st = st;
  f.t = 0;
  f.dur = dur;
  if (st !== "attack" && st !== "skill") {
    f.move = null;
    f.moveKey = null;
  }
}
function startMove(m, f, move, key, st) {
  const foe = foeOf(m, f);
  setState(f, st, 0);
  f.move = move;
  f.moveKey = key;
  f.hitCount = 0;
  f.connected = false;
  f.dashed = f.hopped = false;
  f.ang = angleTo(f, foe);
  const k = move.ult ? 1 : 1 / tempo(f);
  f.times = { s: move.startup * k, a: move.active * k, r: move.recovery * k };
  f.dur = f.times.s + f.times.a + f.times.r;
}
function tryButton(m, f, btn) {
  const canCancel = (f.st === "attack" || f.st === "skill") && f.connected && f.t > f.times.s + Math.min(f.times.a, 0.12);
  if (!FREE.has(f.st) && !canCancel && !(f.st === "jump" && btn === "A")) return false;
  if (btn === "D") {
    if (f.dodgeCd > 0) return false;
    const { mx, mz } = f.input, foe = foeOf(m, f);
    const a = mx || mz ? Math.atan2(mx, mz) : angleTo(foe, f);
    setState(f, "dodge", 0.34);
    f.vx = Math.sin(a) * 12;
    f.vz = Math.cos(a) * 12;
    f.invuln = 0.28;
    f.dodgeCd = 0.9;
    emit(m, { t: "dodge", s: f.slot });
    return true;
  }
  if (btn === "J") {
    if (f.y > 0 || !FREE.has(f.st)) return false;
    setState(f, "jump", 1);
    f.vy = 8.5;
    emit(m, { t: "jump", s: f.slot });
    return true;
  }
  if (btn === "A") {
    if (canCancel && f.st === "skill" && f.t < f.times.s + f.times.a) return false;
    const idx = f.chainT > 0 ? f.chain % 4 : 0;
    startMove(m, f, f.c.basics[idx], "A", "attack");
    f.chain = idx + 1;
    f.chainT = 1.6;
    emit(m, { t: "swing", s: f.slot });
    return true;
  }
  const i = SLOT[btn], move = i === 3 ? f.c.ult : f.c.skills[i];
  if (f.y > 0) return false;
  if (f.cd[i] > 0 || f.en < move.cost) {
    f.buffer = null;
    emit(m, { t: "denied", s: f.slot, why: f.cd[i] > 0 ? "cooldown" : "energi" });
    return false;
  }
  f.en -= move.cost;
  f.cd[i] = move.cd;
  if (move.type === "teleport") f.chain = 0;
  f.chainT = Math.max(f.chainT, 2.2);
  startMove(m, f, move, btn, "skill");
  if (move.ult) {
    const foe = foeOf(m, f);
    foe.frozen = move.freeze || 0;
    f.invuln = move.freeze || 0;
  }
  emit(m, { t: "cast", s: f.slot, key: btn, name: move.name, fx: move.fxk, ult: !!move.ult, dur: f.times.s });
  return true;
}
function interrupt(f) {
  f.move = null;
  f.moveKey = null;
  f.buffer = null;
  f.chain = 0;
  f.chainT = 0;
}
function applyHit(m, atk, def, h) {
  if (m.phase !== "fight" || def.st === "ko") return false;
  if (def.invuln > 0 || def.st === "getup" || def.st === "down" && def.y <= 0) return false;
  if (def.st === "skill" && def.move?.type === "counter" && def.t <= def.times.s + def.move.window && !h.isCounter) {
    const mv = def.move;
    def.invuln = 0.5;
    setState(def, "attack", 0);
    def.move = def.c.basics[1];
    def.times = { s: 0, a: 0.1, r: 0.25 };
    def.dur = 0.35;
    def.hitCount = 1;
    def.ang = angleTo(def, atk);
    emit(m, { t: "counter", s: def.slot, x: def.x, z: def.z, fx: mv.fxk });
    interrupt(atk);
    applyHit(m, def, atk, { dmg: mv.dmg, kb: 9, stun: mv.stun, launch: 2, isCounter: true, fx: mv.fxk, key: "C" });
    return false;
  }
  const front = Math.abs(wrapAngle(angleTo(def, h.from || atk) - def.ang)) < 1.9;
  const blocking = def.st === "block" && front && !h.unblockable;
  if (blocking && def.blockT < 0.18 && !h.projectile) {
    emit(m, { t: "parry", s: def.slot, x: def.x, z: def.z });
    interrupt(atk);
    setState(atk, "stun", 0.7);
    def.en = Math.min(def.men, def.en + 80);
    return false;
  }
  const as = atk.c.stats;
  let dmg = h.dmg * 0.82 * (atk.c.tune || 1) * (as.atk * buffMul(atk, "atk") / 135) * (135 / (def.c.stats.def * buffMul(def, "def") + 24));
  if (!h.dot) dmg *= Math.max(0.5, 1 - 0.07 * atk.streak);
  const bonus = h.bonus ? h.bonus : 1;
  dmg = Math.round(dmg * bonus * (blocking ? 0.2 : 1));
  def.hp = Math.max(0, def.hp - dmg);
  atk.dealt += dmg;
  def.taken += dmg;
  atk.en = Math.min(atk.men, atk.en + dmg * (h.ult ? 0 : 1.1));
  def.en = Math.min(def.men, def.en + dmg * 0.9);
  const dir = angleTo(h.from || atk, def);
  emit(m, { t: "hit", s: atk.slot, d: def.slot, dmg, x: def.x, y: def.y + 1.2, z: def.z, block: blocking, fx: h.fx, heavy: dmg >= 90, ult: !!h.ult });
  if (blocking) {
    def.guard -= h.dmg * 0.28;
    def.vx = Math.sin(dir) * h.kb * 0.5;
    def.vz = Math.cos(dir) * h.kb * 0.5;
    if (def.guard <= 0) {
      def.guard = 60;
      setState(def, "stun", 1.1);
      emit(m, { t: "guardbreak", s: def.slot, x: def.x, z: def.z });
    }
  } else {
    atk.streak = atk.streakT > 0 ? atk.streak + 1 : 1;
    atk.streakT = 1.8;
    atk.maxStreak = Math.max(atk.maxStreak, atk.streak);
    def.streak = 0;
    comboReset(def);
    const armored = def.st === "skill" && def.move?.armor && !h.ult;
    if (!armored) {
      interrupt(def);
      def.vx = Math.sin(dir) * h.kb;
      def.vz = Math.cos(dir) * h.kb;
      if (h.launch > 0 || atk.streak >= 9 || def.y > 0) {
        setState(def, "down", 0.75);
        def.vy = Math.max(3, h.launch);
      } else if (h.stun > 0) setState(def, "stun", h.stun);
      else setState(def, "hit", 0.36);
    }
    if (h.burn) {
      def.burn = h.burn;
      def.burnT = 3;
    }
  }
  if (def.hp <= 0) finish(m, atk.slot, def);
  return !blocking;
}
function finish(m, winner, loser) {
  m.phase = "over";
  m.phaseT = 0;
  m.winner = winner;
  m.slow = 1.4;
  m.projectiles = [];
  m.zones = [];
  if (loser) {
    interrupt(loser);
    setState(loser, "ko");
    loser.vy = 4;
    loser.frozen = 0;
  }
  if (winner !== null) {
    const w = m.fighters[winner];
    interrupt(w);
    setState(w, "victory");
  }
  emit(m, { t: "ko", winner });
}
function updateFighter(m, f, dt) {
  const foe = foeOf(m, f);
  if (f.frozen > 0) {
    f.frozen -= dt;
    return;
  }
  f.t += dt;
  for (let i = 0; i < 4; i++) f.cd[i] = Math.max(0, f.cd[i] - dt);
  f.dodgeCd = Math.max(0, f.dodgeCd - dt);
  f.invuln = Math.max(0, f.invuln - dt);
  f.chainT -= dt;
  f.seqT -= dt;
  f.streakT -= dt;
  if (f.streakT <= 0) f.streak = 0;
  if (f.seqT <= 0 && f.seq.length) comboReset(f);
  f.buffs = f.buffs.filter((b) => (b.t -= dt) > 0);
  if (m.phase === "fight") {
    f.en = Math.min(f.men, f.en + 26 * dt);
    if (f.st !== "block") f.guard = Math.min(100, f.guard + 18 * dt);
    if (f.burnT > 0 && f.st !== "ko") {
      f.burnT -= dt;
      const d = f.burn / 3 * dt;
      f.hp = Math.max(0, f.hp - d);
      foe.dealt += d;
      f.taken += d;
      if (f.hp <= 0) return finish(m, foe.slot, f);
    }
    if (f.buffer) {
      f.bufferT -= dt;
      if (f.bufferT <= 0) f.buffer = null;
      else if (tryButton(m, f, f.buffer)) f.buffer = null;
    }
  }
  if (f.y > 0 || f.vy > 0) {
    f.vy -= 24 * dt;
    f.y += f.vy * dt;
    if (f.y <= 0) {
      f.y = 0;
      f.vy = 0;
    }
  }
  const { mx, mz, block } = f.input, moving = Math.hypot(mx, mz);
  const speed = 4.4 * speedOf(f) / 100;
  if (m.phase === "fight" && (FREE.has(f.st) || f.st === "jump")) {
    if (block && f.st !== "jump") {
      if (f.st !== "block") {
        setState(f, "block");
        f.blockT = 0;
      }
      f.blockT += dt;
      f.ang = angleTo(f, foe);
      f.vx = f.vz = 0;
    } else {
      const k = moving > 0.78 ? 1 : 0.55;
      f.vx = moving > 0.15 ? mx / moving * speed * k : 0;
      f.vz = moving > 0.15 ? mz / moving * speed * k : 0;
      if (f.st !== "jump") {
        const next = moving <= 0.15 ? "idle" : moving > 0.78 ? "run" : "walk";
        if (next !== f.st) setState(f, next);
        f.ang = next === "run" && Math.abs(wrapAngle(Math.atan2(mx, mz) - angleTo(f, foe))) > 1.7 ? Math.atan2(mx, mz) : angleTo(f, foe);
      }
      if (f.st === "jump" && f.y <= 0 && f.t > 0.1) setState(f, "idle");
    }
  } else if (f.st !== "dodge") {
    const drag = Math.pow(4e-3, dt);
    f.vx *= drag;
    f.vz *= drag;
  }
  if (f.st === "attack" || f.st === "skill") {
    executeSkill(m, f, foe, dt);
    if ((f.st === "attack" || f.st === "skill") && f.t >= f.dur) setState(f, f.y > 0 ? "jump" : "idle");
  } else if (f.st === "down") {
    if (f.y <= 0 && f.t >= f.dur) {
      setState(f, "getup", 0.45);
      f.invuln = 0.65;
    }
  } else if ((f.st === "hit" || f.st === "stun" || f.st === "dodge" || f.st === "getup") && f.t >= f.dur) setState(f, "idle");
  f.x += f.vx * dt;
  f.z += f.vz * dt;
  const r = Math.hypot(f.x, f.z);
  if (r > ARENA_R - 0.5) {
    f.x *= (ARENA_R - 0.5) / r;
    f.z *= (ARENA_R - 0.5) / r;
  }
}
function stepMatch(m, dt = TICK) {
  if (m.slow > 0) {
    m.slow -= dt;
    dt *= 0.35;
  }
  if (m.phase === "intro") {
    m.phaseT -= dt;
    if (m.phaseT <= 0) {
      m.phase = "fight";
      emit(m, { t: "fight" });
    }
  }
  if (m.phase === "over") {
    m.phaseT += dt;
    m.fighters.forEach((f) => f.st === "victory" || f.st === "ko" ? f.t += dt : null);
  } else {
    for (const f of m.fighters) {
      updateFighter(m, f, dt);
      if (m.phase === "over") break;
    }
  }
  const ko = m.fighters.find((f) => f.st === "ko");
  if (ko && (ko.y > 0 || ko.vy > 0)) {
    ko.vy -= 24 * dt;
    ko.y = Math.max(0, ko.y + ko.vy * dt);
  }
  if (m.phase !== "fight") return;
  const [a, b] = m.fighters, d = dist(a, b);
  if (d < 0.9 && Math.abs(a.y - b.y) < 1.2) {
    const ang = d > 1e-3 ? angleTo(a, b) : Math.PI / 2, push = (0.9 - d) / 2;
    a.x -= Math.sin(ang) * push;
    a.z -= Math.cos(ang) * push;
    b.x += Math.sin(ang) * push;
    b.z += Math.cos(ang) * push;
  }
  updateProjectiles(m, dt);
  updateZones(m, dt);
  if (m.phase !== "fight") return;
  m.time -= dt;
  if (m.time <= 0) {
    m.time = 0;
    const ra = a.hp / a.mhp, rb = b.hp / b.mhp;
    finish(m, Math.abs(ra - rb) < 5e-3 ? null : ra > rb ? 0 : 1, null);
  }
}
var r2 = (v) => Math.round(v * 100) / 100;
function snapshot(m) {
  return {
    phase: m.phase,
    phaseT: r2(m.phaseT),
    introLen: m.introLen,
    time: Math.ceil(m.time),
    winner: m.winner,
    slow: m.slow > 0,
    fighters: m.fighters.map((f) => ({
      x: r2(f.x),
      y: r2(f.y),
      z: r2(f.z),
      ang: r2(f.ang),
      st: f.st,
      t: r2(f.t),
      dur: r2(f.dur),
      anim: f.move?.anim || null,
      times: f.move ? [r2(f.times.s), r2(f.times.a), r2(f.times.r)] : null,
      mt: f.move?.type || null,
      hp: Math.ceil(f.hp),
      mhp: f.mhp,
      en: Math.floor(f.en),
      men: f.men,
      cd: f.cd.map(r2),
      dcd: r2(f.dodgeCd),
      streak: f.streak,
      maxStreak: f.maxStreak,
      dealt: Math.round(f.dealt),
      buff: f.buffs.length > 0,
      burn: f.burnT > 0,
      frozen: f.frozen > 0
    })),
    pro: m.projectiles.map((p) => ({ id: p.id, x: r2(p.x), y: r2(p.y), z: r2(p.z), r: p.radius, fx: p.fx, ult: p.ult })),
    zones: m.zones.map((z) => ({ id: z.id, x: r2(z.x), z: r2(z.z), r: z.radius, t: r2(z.t), fx: z.fx }))
  };
}

// ../../../tmp/claude-0/-home-claude/54e9e386-f02b-5817-a85e-d040f9b25c53/scratchpad/b/flatsrc/server.js
var root = path.dirname(fileURLToPath(import.meta.url));
var app = express();
var server = http.createServer(app);
var io = new Server(server, { maxHttpBufferSize: 4096, pingInterval: 5e3, pingTimeout: 6e3 });
for (const f of ["style.css", "app.js", "peerjs.min.js"]) app.get("/" + f, (_, res) => res.sendFile(path.join(root, f)));
app.get("/", (_, res) => res.sendFile(path.join(root, "index.html")));
app.get("/health", (_, res) => res.send("ok"));
var rooms = /* @__PURE__ */ new Map();
var GRACE = +process.env.RECONNECT_MS || 2e4;
var cleanName = (s) => String(s || "").replace(/[^\p{L}\p{N} _-]/gu, "").trim().slice(0, 16) || "Pendekar";
var validChar = (c) => Object.hasOwn(BY_ID, c) ? c : "paying";
var newCode = () => {
  const A = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  return Array.from(crypto.randomBytes(6), (b) => A[b % A.length]).join("");
};
var lobbyState = (r) => ({
  code: r.code,
  arena: r.arena,
  inMatch: !!r.match,
  players: r.players.map((p) => p && { slot: p.slot, name: p.name, character: p.character, ready: p.ready, online: !!p.sid, rematch: p.rematch, wins: p.wins })
});
var sync = (r) => io.to(r.code).emit("lobby", lobbyState(r));
var both = (r) => r.players[0] && r.players[1];
function startMatch(r) {
  r.players.forEach((p) => {
    p.ready = false;
    p.rematch = false;
  });
  r.match = createMatch(r.players.map((p) => p.character), r.arena);
  r.over = false;
  r.tick = 0;
  io.to(r.code).emit("matchStart", { chars: r.players.map((p) => p.character), arena: r.arena, names: r.players.map((p) => p.name) });
  sync(r);
}
function toLobby(r) {
  r.match = null;
  r.players.forEach((p) => p && (p.ready = p.rematch = false));
  io.to(r.code).emit("toLobby");
  sync(r);
}
function removePlayer(r, p) {
  clearTimeout(p.timer);
  r.players[p.slot] = null;
  if (!r.players.some(Boolean)) return rooms.delete(r.code);
  io.to(r.code).emit("opponentLeft");
  toLobby(r);
}
io.on("connection", (socket) => {
  let room = null, me = null, budget = 90, stamp = Date.now();
  socket.use((_, next) => {
    const now = Date.now();
    budget = Math.min(90, budget + (now - stamp) * 0.09);
    stamp = now;
    if (budget >= 1) {
      budget--;
      next();
    }
  });
  const fail = (msg) => socket.emit("errorMessage", msg);
  function attach(r, p) {
    room = r;
    me = p;
    p.sid = socket.id;
    clearTimeout(p.timer);
    p.timer = null;
    socket.join(r.code);
    socket.emit("joined", { code: r.code, token: p.token, slot: p.slot });
    sync(r);
  }
  function addPlayer(r, data) {
    const slot = r.players[0] ? 1 : 0;
    const p = { slot, name: cleanName(data?.name), character: validChar(data?.character), ready: false, rematch: false, wins: 0, token: crypto.randomBytes(12).toString("hex") };
    r.players[slot] = p;
    attach(r, p);
  }
  function leave() {
    if (!room) return;
    const r = room, p = me;
    room = me = null;
    socket.leave(r.code);
    removePlayer(r, p);
  }
  socket.on("createRoom", (data) => {
    leave();
    if (rooms.size >= 500) return fail("Server penuh, coba lagi nanti.");
    let code;
    do
      code = newCode();
    while (rooms.has(code));
    const r = { code, players: [null, null], arena: "desa", match: null };
    rooms.set(code, r);
    addPlayer(r, data);
  });
  socket.on("joinRoom", (data) => {
    const r = rooms.get(String(data?.code || "").toUpperCase().trim());
    if (!r) return fail("Kode room tidak ditemukan.");
    if (r === room) return;
    if (both(r)) return fail("Room sudah penuh.");
    leave();
    addPlayer(r, data);
  });
  socket.on("resume", (data) => {
    const r = rooms.get(String(data?.code || ""));
    const p = r?.players.find((x) => x && x.token === data?.token);
    if (!p) return socket.emit("resumeFailed");
    if (p.sid && p.sid !== socket.id) io.sockets.sockets.get(p.sid)?.disconnect(true);
    attach(r, p);
    if (r.match) socket.emit("matchStart", { chars: r.players.map((x) => x.character), arena: r.match.arena, names: r.players.map((x) => x.name), resumed: true });
    socket.to(r.code).emit("opponentBack");
  });
  socket.on("chooseCharacter", (c) => {
    if (!room || room.match || me.ready || !Object.hasOwn(BY_ID, c)) return;
    me.character = c;
    sync(room);
  });
  socket.on("chooseArena", (a) => {
    if (!room || room.match || me.slot !== 0 || !ARENAS.some((x) => x.id === a)) return;
    room.arena = a;
    sync(room);
  });
  socket.on("ready", (v) => {
    if (!room || room.match) return;
    me.ready = v !== false;
    sync(room);
    if (both(room) && room.players.every((p) => p.ready && p.sid)) startMatch(room);
  });
  socket.on("input", (d) => {
    if (room?.match) setInput(room.match, me.slot, d);
  });
  socket.on("action", (b) => {
    if (room?.match) pressButton(room.match, me.slot, b);
  });
  socket.on("rematch", () => {
    if (!room?.match || room.match.phase !== "over") return;
    me.rematch = true;
    sync(room);
    if (both(room) && room.players.every((p) => p.rematch && p.sid)) startMatch(room);
  });
  socket.on("toLobby", () => {
    if (room?.match && room.match.phase === "over") toLobby(room);
  });
  socket.on("leave", leave);
  socket.on("pingCheck", (cb) => typeof cb === "function" && cb());
  socket.on("disconnect", () => {
    if (!room || me.sid !== socket.id) return;
    const r = room, p = me;
    p.sid = null;
    p.ready = false;
    if (r.match) setInput(r.match, p.slot, {});
    p.timer = setTimeout(() => removePlayer(r, p), GRACE);
    io.to(r.code).emit("opponentOffline", { grace: GRACE / 1e3 });
    sync(r);
  });
});
var last = performance.now();
var acc = 0;
setInterval(() => {
  const now = performance.now();
  acc = Math.min(acc + (now - last) / 1e3, 0.25);
  last = now;
  while (acc >= TICK) {
    acc -= TICK;
    for (const r of rooms.values()) {
      const m = r.match;
      if (!m || !r.players.every((p) => p?.sid)) continue;
      if (m.phase === "over" && m.phaseT > 8) continue;
      stepMatch(m);
      if (m.phase === "over" && !r.over) {
        r.over = true;
        if (m.winner !== null) r.players[m.winner].wins++;
        io.to(r.code).emit("matchOver", { winner: m.winner, stats: m.fighters.map((f) => ({ dealt: Math.round(f.dealt), maxStreak: f.maxStreak, hp: Math.ceil(f.hp) })) });
        sync(r);
      }
      if (++r.tick % 3 !== 0 || m.events.length) {
        io.to(r.code).emit("snap", { ...snapshot(m), ev: m.events.splice(0) });
      }
    }
  }
}, 1e3 / 60);
var PORT = process.env.PORT || 3e3;
server.listen(PORT, "0.0.0.0", () => console.log(`Ajian Silit Ireng Online: http://localhost:${PORT}`));
