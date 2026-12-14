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
  // Ignore only known sign-offs after the order block. Never drop later orders.
  const footer = lines.findIndex((line,i)=>i>=3 && /^(?:Dit is een test van de nieuwe werkplaatsapp\. Geen actie nodig\.|Please note: Our office is closed\b|Met vriendelijke groet\b|With kind regards\b|Kind regards\b)/i.test(line));
  if (footer>=0) {
    if(lines.slice(footer).some(line=>/R-[a-z0-9-]+|\b\d{8}\b|\b\d+\s*[x×]\s/i.test(line))) throw Error("Controleer orderregels na de afsluiting");
    lines.length=footer;
  }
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

// Call only from the authenticated Sent Items reader. Configure addresses
// server-side, never from message content. No writes in pilot mode.
export function previewSentMail(message, config, existingNumbers = []) {
  const clean = s => String(s || "").trim().toLowerCase();
  const address = person => clean(person?.emailAddress?.address);
  const from = clean(config.sender), to = clean(config.recipient);
  if (!from || !to || message.isDraft !== false ||
      address(message.from) !== from || address(message.sender) !== from ||
      !message.toRecipients?.some(p=>address(p) === to)) return [];
  if (clean(message.body?.contentType) !== "text") throw Error("Platte tekst vereist");
  const existing = new Set(Array.from(existingNumbers, n=>String(n).trim()));
  return parseWorkshopMail(message.body.content).map(row=>({
    actie:existing.has(row.number) ? "overslaan" : "voorbeeld",
    werkopdracht:{order_nummer:row.number,schip_klant:row.schip_klant,status:"verwacht"},
    werkorder:{motortype:row.motortype,aantal_koppen:row.aantal,
      werkbeschrijving:row.aantal+"x "+row.onderdeel+"\nKlantreferentie: "+row.reference}
  }));
}
