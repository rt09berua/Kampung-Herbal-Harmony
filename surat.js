'use strict';
/* Formulir SURAT PENGANTAR RT/RW. Satu susunan (dalam mm) dipakai untuk pratinjau (SVG) dan PDF. */
const SURAT = (() => {
  const KIRI = ['Kartu Tanda Penduduk (KTP)', 'Kartu Keluarga (KK)', 'Izin Kawin', 'Surat Ket. Tidak Mampu', 'Surat Ket. Berkelakuan Baik Dari Polisi', 'Surat Ket. Izin Usaha', 'Surat Ket. Domisili', 'Surat Ket. Izin Keramaian', 'Surat Keterangan Pindah', 'Akte Kelahiran', 'Ket. Domisili Lembaga/Masjid/SITU-SIUP'];
  const KANAN = ['Izin Membangun Rumah (IMB)', 'Pengurusan PBB', 'Ket. Belum Pernah Menikah', 'Pengurusan Akte Jual Beli Tanah', 'Pengurusan Sertifikat Tanah', 'Surat Ket. Ahli Waris', 'Surat Ket. Kematian', 'Surat Keterangan Janda', 'Surat Ket. Belum Bekerja', 'Tanda Tangan Surat', 'Surat Pernyataan', 'Dan lain-lain'];
  const LAIN = 'Dan lain-lain', PERLU = [...KIRI, ...KANAN], PBB = ['Lunas', 'Kontrak', 'Numpang', 'Belum Lunas'], AGAMA = ['Islam', 'Kristen', 'Budha', 'Katolik', 'Hindu', 'Konghucu'];
  const KERJA = ['PNS', 'Pensiunan', 'Karyawan swasta', 'Pelajar', 'Buruh'], W = 215.9, H = 333.8, MM = 25.4 / 72;
  const kerja = t => { const s = String(t || '').trim().toLowerCase(), i = [/^(pns|asn)\b/, /^pensiun/, /^kary\w*\.?\s*swasta?/, /^(siswa|siswi|pelajar)/, /^buruh/].findIndex(r => r.test(s)); return i; };
  const titik = n => '.'.repeat(n);

  /* d: rt rw kel kec kota nomor tahun nama ttl nik alamat jk(L/P) kerja agama pbb perlu[] lain tanggal ketua ketuaRw ttd cap qr contoh */
  function susun(d, ukur) {
    const o = [], up = s => String(s || '').toUpperCase(), judul = s => String(s || '');
    const T = (x, y, s, z = 12, e = {}) => { s = String(s); if (e.maks) while (z > 6.5 && ukur(s, z, e.b) > e.maks) z -= .25; o.push({ t: 'T', x, y, s, z, ...e }); return x + (e.a ? 0 : ukur(s, z, e.b)); };
    const K = (x, y, on, s, z, e) => { o.push({ t: 'C', x: x + .35, y: y - 2.55, l: 2.6, on }); if (s) T(x + (e?.j || 3.7), y, s, z, e); };
    const R = (x, y, w, h) => o.push({ t: 'R', x, y, w, h });
    // bingkai
    for (const [a, l] of [[11.45, .5], [12.55, 1]]) { const b = W - 2 * a, y = a - 2.9, h = H - 2 * a + 2.9; R(a, y, b, l); R(a, y + h - l, b, l); R(a, y, l, h); R(a + b - l, y, l, h); }
    // kop
    o.push({ t: 'I', id: 'kota', x: 20.4, y: 11.7, w: 19.9, h: 24.9 }, { t: 'I', id: 'lurah', x: 173.1, y: 12.7, w: 22.2, h: 24.4 });
    const tb = { b: 1, a: 'm', maks: 128 };
    T(107.9, 18.5, 'ORGANISASI RUKUN TETANGGA', 14, tb); T(107.9, 26, `ORT.${d.rt}  ORW.${d.rw}`, 18, tb); T(107.9, 31.5, `KELURAHAN ${up(d.kel)}, KECAMATAN ${up(d.kec)}`, 12, tb); T(107.9, 36.4, 'KOTA ' + up(d.kota), 12, tb);
    R(19.95, 38.55, 176, .25); R(19.95, 39.05, 176, .25);
    T(107.9, 47.5, 'SURAT PENGANTAR', 14, { b: 1, a: 'm', u: 1 }); T(107.9, 52.5, 'Nomor : ' + (d.nomor || `....../RT.${d.rt}/RW.${d.rw}/${up(d.kel)}/....../${d.tahun}`), 12, { a: 'm', maks: 150 });
    const J = (y, s) => T(20.4, y, s, 12, { w: 175.2, maks: 175.2 });
    J(62.4, `Yang bertanda tangan dibawah ini Kami Ketua ORT.${d.rt} ORW.${d.rw} Kelurahan ${judul(d.kel)}`); T(20.4, 67.4, `Kecamatan ${judul(d.kec)} Kota ${judul(d.kota)}, Menerangkan sebagai berikut :`, 12, { maks: 175 });
    // data diri
    ['Nama Lengkap', 'Tempat/Tgl. Lahir', 'NIK', 'Alamat', 'Jenis Kelamin', 'Pekerjaan', 'Agama', 'Pembayaran PBB'].forEach((s, i) => { const y = [77.6, 83.3, 89, 94.7, 101, 107.5, 120.7, 127.4][i]; T(26.8, y, i + 1 + '.'); T(33.1, y, s); T(84, y, ':'); });
    [[77.6, d.nama], [83.3, d.ttl], [89, d.nik], [94.7, d.alamat]].forEach(([y, s]) => T(86.7, y, s || titik(66), 12, { maks: 107 }));
    const X = [86.7, 109.3, 134.7, 160.1];
    K(X[0], 101, d.jk === 'L', 'Laki-laki', 10); K(X[1], 101, d.jk === 'P', 'Perempuan', 10);
    const k = kerja(d.kerja), kl = k < 0 && d.kerja; K(X[0], 107.5, k === 0, 'PNS', 10); K(X[1], 107.5, k === 1, 'Pensiunan', 10); K(X[2], 107.5, k === 2, 'Kary.Swast', 10); K(162.9, 107.5, k === 3, 'Siswa/Pelajar', 10); K(X[0], 114.1, k === 4, 'Buruh', 10); K(X[1], 114.1, !!kl, kl ? 'Lainnya: ' + d.kerja : 'Lainnya' + titik(40), 10, { maks: 78 });
    const g = AGAMA.indexOf(d.agama); ['Islam', 'Kristen', 'Budha'].forEach((s, i) => K(X[i], 120.7, g === i, s, 10)); const gl = d.agama && (g < 0 || g > 2); K(X[3], 120.7, !!gl, gl ? d.agama : titik(18), 10, { maks: 29 });
    PBB.forEach((s, i) => K(X[i], 127.4, d.pbb === s, s, 10));
    J(138.2, `Adalah benar Oknum tersebut diatas bertempat tinggal di wilayah Kelurahan ${judul(d.kel)}`); J(143.9, `Kecamatan ${judul(d.kec)} Kota ${judul(d.kota)}, dalam lingkungan ORT.${d.rt} ORW.${d.rw}`); J(149.6, `Kelurahan ${judul(d.kel)} dan Surat Pengantar ini kami berikan untuk keperluan sebagai`); T(20.4, 155.4, 'berikut :');
    // keperluan
    const ya = s => d.perlu.includes(s), Y = i => 166.3 + i * 7.29;
    KIRI.forEach((s, i) => { if (i < 10) K(33.1, Y(i), ya(s), s, 11, { j: 4.6, maks: 82 }); else { K(33.1, Y(i), ya(s), 'Ket. Domisili Lembaga/', 11, { j: 4.6 }); T(37.7, 244.5, 'Masjid/SITU-SIUP', 11); } });
    KANAN.slice(0, 11).forEach((s, i) => K(122, Y(i), ya(s), s, 11, { j: 4.6, maks: 70 })); K(122, 244.5, ya(LAIN), ya(LAIN) && d.lain ? 'Lain-lain: ' + d.lain : 'Dan lain-lain' + titik(26), 11, { j: 4.6, maks: 69 });
    T(20.4, 254, 'Demikian atas kerjasama yang baik diucapkan terima kasih.');
    // tanda tangan
    T(119.9, 265.4, `${d.kota}, ${d.tanggal || titik(24) + d.tahun}`, 12, { maks: 75 }); T(29.1, 270.4, 'Mengetahui'); T(29.6, 275.4, 'Ketua ORW.' + d.rw, 12, { b: 1 }); T(119.9, 275.4, 'Ketua ORT.' + d.rt, 12, { b: 1 });
    T(29.6, 305.2, d.ketuaRw || titik(34), 12, { b: d.ketuaRw ? 1 : 0, u: !!d.ketuaRw, maks: 62 }); T(119.9, 305.2, d.ketua || titik(34), 12, { b: 1, u: 1, maks: 75 });
    if (d.ttd) o.push({ t: 'I', src: d.ttd, muat: 1, x: 132, y: 277.5, w: 46, h: 23 }); if (d.cap) o.push({ t: 'I', src: d.cap, muat: 1, x: 114, y: 275.5, w: 28, h: 28 });
    if (d.qr) { const n = d.qr.getModuleCount(), s = 19 / n; for (let i = 0; i < n; i++) for (let j = 0, a = -1; j <= n; j++) { const h = j < n && d.qr.isDark(i, j); if (h && a < 0) a = j; if (!h && a >= 0) { R(93 + a * s, 278.5 + i * s, (j - a) * s, s + .01); a = -1; } } T(102.5, 300.6, 'Pindai untuk cek keaslian', 6, { a: 'm' }); }
    return o;
  }

  const e = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';'), f = n => +n.toFixed(2); let kv;
  function ukurLayar(s, z, b) { kv ??= document.createElement('canvas').getContext('2d'); kv.font = `${b ? 700 : 400} 100px SuratRT, "Bookman Old Style", serif`; return kv.measureText(s).width / 100 * z * MM; }
  const siap = () => Promise.all([document.fonts.load('400 20px SuratRT'), document.fonts.load('700 20px SuratRT')]).catch(() => {});
  function svg(d, gb) {
    let r = '', ko = '';
    for (const i of susun(d, ukurLayar)) {
      if (i.t === 'R') ko += `M${f(i.x)} ${f(i.y)}h${f(i.w)}v${f(i.h)}h${f(-i.w)}z`;
      else if (i.t === 'I') r += `<image href="${e(i.src || gb[i.id])}" x="${i.x}" y="${i.y}" width="${i.w}" height="${i.h}"/>`;
      else if (i.t === 'C') r += `<rect x="${f(i.x)}" y="${f(i.y)}" width="${i.l}" height="${i.l}" fill="none" stroke="#111" stroke-width=".25"/>` + (i.on ? `<path d="M${f(i.x + .35)} ${f(i.y + 1.2)}l.85 1 1.9-2.9" fill="none" stroke="#111" stroke-width=".55"/>` : '');
      else { const w = ukurLayar(i.s, i.z, i.b), u = i.a ? i.x - w / 2 : i.x; r += `<text x="${f(i.x)}" y="${i.y}" font-size="${f(i.z * MM)}"${i.b ? ' font-weight="700"' : ''}${i.a ? ' text-anchor="middle"' : ''}${i.w && i.w > w ? ` word-spacing="${f((i.w - w) / (i.s.split(' ').length - 1))}"` : ''} xml:space="preserve">${e(i.s)}</text>`; if (i.u) ko += `M${f(u)} ${f(i.y + .7)}h${f(w)}v.3h${f(-w)}z`; }
    }
    return `<svg class="formulir" viewBox="0 0 ${W} ${H}" role="img" aria-label="Surat pengantar ${e(d.nama)}" font-family='SuratRT,"Bookman Old Style",serif' fill="#111"><rect width="${W}" height="${H}" fill="#fff"/><path d="${ko}"/>${r}${d.contoh ? `<text x="108" y="185" font-family="sans-serif" font-weight="800" font-size="42" text-anchor="middle" fill="#c4161c" fill-opacity=".13" transform="rotate(-50 108 170)">CONTOH</text>` : ''}</svg>`;
  }
  const b64 = async u => { const r = await fetch(u); if (!r.ok) throw { pesan: 'Huruf untuk surat gagal dimuat. Coba lagi.' }; const b = new Uint8Array(await r.arrayBuffer()); let s = ''; for (let i = 0; i < b.length; i += 8192) s += String.fromCharCode(...b.subarray(i, i + 8192)); return btoa(s); };
  const muat = s => new Promise((ok, no) => { const i = new Image; i.onload = () => ok(i); i.onerror = no; i.src = s; });
  async function pdf(p, d, gb, huruf) {
    const [a, b] = await Promise.all(huruf.map(b64)); p.addFileToVFS('s.ttf', a); p.addFont('s.ttf', 'SuratRT', 'normal'); p.addFileToVFS('sb.ttf', b); p.addFont('sb.ttf', 'SuratRT', 'bold'); p.setFillColor(17, 17, 17).setTextColor(17, 17, 17).setDrawColor(17, 17, 17);
    const ukur = (s, z, t) => { p.setFont('SuratRT', t ? 'bold' : 'normal').setFontSize(z); return p.getTextWidth(s); };
    for (const i of susun(d, ukur)) {
      if (i.t === 'R') p.rect(i.x, i.y, i.w, i.h, 'F');
      else if (i.t === 'I') { const s = i.src || gb[i.id], g = await muat(s); let { x, y, w, h } = i; if (i.muat) { const k = Math.min(w / g.width, h / g.height); x += (w - g.width * k) / 2; y += (h - g.height * k) / 2; w = g.width * k; h = g.height * k; } p.addImage(g, /jpe?g/i.test(s.slice(0, 40)) || /\.jpg$/.test(s) ? 'JPEG' : 'PNG', x, y, w, h); }
      else if (i.t === 'C') { p.setLineWidth(.25).rect(i.x, i.y, i.l, i.l, 'S'); if (i.on) p.setLineWidth(.55).line(i.x + .35, i.y + 1.2, i.x + 1.2, i.y + 2.2).line(i.x + 1.2, i.y + 2.2, i.x + 3.1, i.y - .7); }
      else { const w = ukur(i.s, i.z, i.b); if (i.w && i.w > w) { const k = i.s.split(' '), j = (i.w - ukur(k.join(''), i.z, i.b)) / (k.length - 1); let x = i.x; k.forEach(s => { p.text(s, x, i.y); x += p.getTextWidth(s) + j; }); } else p.text(i.s, i.a ? i.x - w / 2 : i.x, i.y); if (i.u) p.rect(i.a ? i.x - w / 2 : i.x, i.y + .7, w, .3, 'F'); }
    }
  }
  return { PERLU, LAIN, PBB, AGAMA, KERJA, svg, pdf, siap, W, H };
})();
