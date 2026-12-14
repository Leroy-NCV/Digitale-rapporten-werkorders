// Input: plain text from Outlook after HTML-to-text conversion.
// Parse the entire block before writing anything. Never guess a report phase.
const parts = new Map([
  ["liners","Cilindervoeringen"], ["pistons","Zuigers"],
  ["cyl head","Cilinderkoppen"], ["cw pump","Koelwaterpomp"],
  ["con rods","Drijfstangen"], ["fiv","Verstuivers"], ["fip","Brandstofpompen"]
]);

export function parseWorkshopMail(body) {
  const lines = body.split(/\r\n?|\n/).map(s=>s.trim().replace(/\s+/g," ")).filter(Boolean);
  if (!/^word(?:t|en)? verwacht[,:.!]?$/i.test(lines[0])) return [];
  const ship = /^(.+?) [-–—] ([\w./-]+(?: [\w./-]+)*)$/.exec(lines[1] || "");
  if (!ship || lines.length < 3) throw Error("Controleer schip, motortype en orderregels");
  const seen = new Set();
  return lines.slice(2).map((line,i)=>{
    const row = /^(R-[A-Z0-9-]+) (\d{8}) (\d{1,3})\s*[x×] (.+)$/i.exec(line);
    if (!row || +row[3]<1 || +row[3]>100 || !parts.has(row[4].toLowerCase()))
      throw Error("Controleer regel "+(i+3));
    const [,reference,number,count,part] = row;
    if (seen.has(number)) throw Error("Dubbel ordernummer "+number);
    seen.add(number);
    return {schip_klant:ship[1],motortype:ship[2],reference,number,
      aantal:Number(count),onderdeel:parts.get(part.toLowerCase()),original:line};
  });
}
