import { deflateRawSync, crc32 } from 'node:zlib';

/**
 * Minimale zip-schrijver (deflate), zonder extra pakket. Genoeg voor een backup
 * met een paar honderd bestanden; alles staat in het geheugen.
 */
export function maakZip(bestanden: { naam: string; data: Buffer | string }[], datum = new Date()): Buffer {
  const dosTijd = (datum.getHours() << 11) | (datum.getMinutes() << 5) | Math.floor(datum.getSeconds() / 2);
  const dosDatum = ((datum.getFullYear() - 1980) << 9) | ((datum.getMonth() + 1) << 5) | datum.getDate();
  const lokaal: Buffer[] = [];
  const centraal: Buffer[] = [];
  let offset = 0;

  for (const b of bestanden) {
    const naam = Buffer.from(b.naam, 'utf8');
    const data = typeof b.data === 'string' ? Buffer.from(b.data, 'utf8') : b.data;
    const ingepakt = deflateRawSync(data);
    const crc = crc32(data);

    const kop = Buffer.alloc(30);
    kop.writeUInt32LE(0x04034b50, 0);
    kop.writeUInt16LE(20, 4); // versie nodig
    kop.writeUInt16LE(0x0800, 6); // UTF-8-bestandsnamen
    kop.writeUInt16LE(8, 8); // deflate
    kop.writeUInt16LE(dosTijd, 10);
    kop.writeUInt16LE(dosDatum, 12);
    kop.writeUInt32LE(crc, 14);
    kop.writeUInt32LE(ingepakt.length, 18);
    kop.writeUInt32LE(data.length, 22);
    kop.writeUInt16LE(naam.length, 26);
    kop.writeUInt16LE(0, 28);
    lokaal.push(kop, naam, ingepakt);

    const c = Buffer.alloc(46);
    c.writeUInt32LE(0x02014b50, 0);
    c.writeUInt16LE(20, 4); // gemaakt door
    c.writeUInt16LE(20, 6);
    c.writeUInt16LE(0x0800, 8);
    c.writeUInt16LE(8, 10);
    c.writeUInt16LE(dosTijd, 12);
    c.writeUInt16LE(dosDatum, 14);
    c.writeUInt32LE(crc, 16);
    c.writeUInt32LE(ingepakt.length, 20);
    c.writeUInt32LE(data.length, 24);
    c.writeUInt16LE(naam.length, 28);
    c.writeUInt32LE(offset, 42);
    centraal.push(c, naam);

    offset += kop.length + naam.length + ingepakt.length;
  }

  const centraalBuf = Buffer.concat(centraal);
  const eind = Buffer.alloc(22);
  eind.writeUInt32LE(0x06054b50, 0);
  eind.writeUInt16LE(bestanden.length, 8);
  eind.writeUInt16LE(bestanden.length, 10);
  eind.writeUInt32LE(centraalBuf.length, 12);
  eind.writeUInt32LE(offset, 16);
  return Buffer.concat([...lokaal, centraalBuf, eind]);
}
