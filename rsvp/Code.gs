/* Penerima RSVP undangan Annisa & Hisyam.
   Pasang di Google Sheets: Ekstensi > Apps Script. Panduan: rsvp/README.md
   Urutan kolom di tab "RSVP" jangan diubah. Isi kolom Tampilkan dengan
   "Tidak" untuk menyembunyikan sebuah ucapan dari undangan. */
var TAB = "RSVP";
var HEADER = ["Waktu", "Nama", "Kehadiran", "Jumlah", "Ucapan", "Suka", "Tampilkan", "ID", "Perangkat"];
var KEHADIRAN = ["Hadir", "Masih Ragu", "Tidak Hadir"];
var MAKS_UCAPAN = 200;

function doGet() {
  var rows = sheet_().getDataRange().getValues().slice(1);
  var wishes = rows.filter(function (r) {
    return r[4] !== "" && String(r[6]).trim().toLowerCase() !== "tidak";
  }).map(publik_);
  wishes.sort(function (a, b) { return b.time - a.time; });
  return json_({ ok: true, wishes: wishes.slice(0, MAKS_UCAPAN) });
}

function doPost(e) {
  var lock = LockService.getScriptLock();
  try {
    var d = JSON.parse(e.postData.contents);
    lock.waitLock(15000);
    return json_(d.action === "like" ? suka_(d) : simpan_(d));
  } catch (err) {
    console.error(err);
    return json_({ ok: false });
  } finally {
    lock.releaseLock();
  }
}

/* Nama yang sama dari HP yang sama memperbarui baris lama, sehingga
   kirim ulang tidak menggandakan jumlah tamu. */
function simpan_(d) {
  var nama = bersih_(d.name, 60), ucapan = bersih_(d.text, 300), hp = bersih_(d.device, 64);
  if (!nama || KEHADIRAN.indexOf(d.att) < 0) return { ok: false };
  var jumlah = d.att === "Tidak Hadir" ? 0 : Math.min(4, Math.max(1, parseInt(d.count, 10) || 1));
  var sh = sheet_(), rows = sh.getDataRange().getValues(), baris = rows.length + 1, lama = null;
  for (var i = 1; i < rows.length; i++) {
    if (hp && rows[i][8] === hp && String(rows[i][1]).toLowerCase() === nama.toLowerCase()) {
      baris = i + 1; lama = rows[i]; break;
    }
  }
  var r = [new Date(), nama, d.att, jumlah, ucapan || (lama ? String(lama[4]) : ""),
    lama ? lama[5] : 0, lama ? lama[6] : "Ya", lama ? lama[7] : Utilities.getUuid(), hp];
  /* Awalan ' membuat Sheets menyimpannya sebagai teks, bukan rumus. */
  sh.getRange(baris, 1, 1, r.length).setValues([r.map(function (v) {
    return typeof v === "string" && v ? "'" + v : v;
  })]);
  /* Kolom Jumlah dan Suka harus berformat angka. Bila terbaca sebagai
     tanggal, angka 0 berubah menjadi 30/12/1899. */
  sh.getRange(baris, 4).setNumberFormat("0");
  sh.getRange(baris, 6).setNumberFormat("0");
  return { ok: true, wish: publik_(r) };
}

function suka_(d) {
  var sh = sheet_(), rows = sh.getDataRange().getValues();
  for (var i = 1; i < rows.length; i++) {
    if (d.id && rows[i][7] === d.id) {
      var n = Math.max(0, (Number(rows[i][5]) || 0) + (d.liked ? 1 : -1));
      sh.getRange(i + 1, 6).setValue(n);
      return { ok: true, likes: n };
    }
  }
  return { ok: false };
}

function publik_(r) {
  return { id: r[7], name: String(r[1]), att: r[2], text: String(r[4]), likes: Number(r[5]) || 0, time: new Date(r[0]).getTime() };
}

function bersih_(v, maks) {
  return String(v == null ? "" : v).replace(/\s+/g, " ").trim().slice(0, maks);
}

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName(TAB) || ss.insertSheet(TAB);
  if (sh.getLastRow() === 0) {
    sh.getRange(1, 1, 1, HEADER.length).setValues([HEADER]);
    sh.setFrozenRows(1);
  }
  return sh;
}

function json_(o) {
  return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
}
