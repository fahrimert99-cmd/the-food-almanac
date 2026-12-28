// Sahne 57 — Kapanış öğüdü: tedaviye ek, yerine geçmez; en iyi yol gösterici kendi ölçümlerin ve doktorun.
// Düzen: ortada görsel, solda iki onay/çarpı bloğu, sağda iki kart. Kavanozdaki sahte yazı etiket rengi yamayla örtülür.
import React from "react";
import { ANTON, Baslik, Etiket, INTER, Ikon, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const Kart: React.FC<{ t: number; bas: number; y: number; renk: string; metin: string[]; children: React.ReactNode }> = ({
  t, bas, y, renk, metin, children,
}) => {
  const [sc, a] = pop(t, bas, 0.55);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: 1546, top: y, width: 320, height: 230, opacity: a, transform: `scale(${sc})`,
      background: "#FCF8EC", border: `4px solid ${renk}`, borderRadius: 26, boxShadow: "0 10px 26px rgba(48,40,34,0.18)",
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 14, boxSizing: "border-box" }}>
      <svg width={92} height={92} viewBox="0 0 48 48" fill="none" stroke={renk} strokeWidth={3} strokeLinecap="round" strokeLinejoin="round">
        {children}
      </svg>
      <div style={{ fontFamily: ANTON, fontSize: 40, lineHeight: 1.15, textAlign: "center", color: RENK.lacivert }}>
        {metin.map((m) => <div key={m}>{m}</div>)}
      </div>
    </div>
  );
};

const S57: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const tEk = K(0, "helpful addition"), tDegil = K(0, "not a replacement");
  const tOlcum = K(1, "Your own readings"), tDoktor = K(1, "your doctor"), tRehber = K(1, "best guide");
  return (
    <>
      <Kamera gorsel="tam/57" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [44, 26, 1832])}>
        {/* kavanoz etiketindeki sahte yazı */}
        <div style={{ position: "absolute", left: 1239, top: 909, width: 72, height: 46, background: "#E8E5D6", borderRadius: 8,
          boxShadow: "0 0 4px 2px #E8E5D6" }} />
        <div style={{ position: "absolute", left: 1328, top: 906, width: 18, height: 50, background: "#D9D5C6", borderRadius: 6,
          boxShadow: "0 0 3px 2px #D9D5C6" }} />
        {/* ocak düğmeleri üstündeki sahte işaretler: küçük alanlarda bulanıklaştır */}
        {[[524, 741, 32, 15], [628, 735, 150, 17], [596, 801, 26, 16]].map(([x, y, w, h]) => (
          <div key={x} style={{ position: "absolute", left: x, top: y, width: w, height: h, borderRadius: 9,
            backdropFilter: "blur(3.5px)" }} />
        ))}
        <Etiket t={t} bas={tEk} capa={[1040, 828]} konum={[660, 912]} metin="FLAXSEED" renk={RENK.altin} />
      </Kamera>

      <Ikon t={t} bas={tEk - 0.05} ad="onay" x={232} y={230} boyut={96} />
      <Baslik t={t} bas={tEk} metin="A HELPFUL" x={232} y={340} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tEk + 0.18} metin="ADDITION" x={232} y={422} boyut={72} hiza="orta" renk={RENK.koyuYesil} />

      <Ikon t={t} bas={tDegil - 0.05} ad="carpi" x={232} y={570} boyut={96} zemin={RENK.mercan} />
      <Baslik t={t} bas={tDegil} metin="NOT A" x={232} y={680} boyut={72} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={tDegil + 0.18} metin="REPLACEMENT" x={232} y={762} boyut={68} hiza="orta" renk={RENK.mercan} />

      <Kart t={t} bas={tOlcum - 0.05} y={150} renk={RENK.koyuYesil} metin={["YOUR OWN", "READINGS"]}>
        <circle cx="24" cy="24" r="19" /><path d="M24 24 L33 16" /><path d="M11 27 h4 M33 27 h4 M24 10 v4" /><circle cx="24" cy="24" r="2" />
      </Kart>
      <Kart t={t} bas={tDoktor - 0.05} y={420} renk={RENK.lacivert} metin={["YOUR", "DOCTOR"]}>
        <path d="M12 6 v12 a9 9 0 0 0 18 0 v-12" /><path d="M21 27 v6 a9 9 0 0 0 18 0 v-4" /><circle cx="39" cy="24" r="5" />
      </Kart>
      {(() => {
        const [sc, a] = pop(t, tRehber - 0.05, 0.5);
        return (
          <div style={{ position: "absolute", left: 1706, top: 686, opacity: a, transform: `translate(-50%, 0) scale(${sc})`,
            background: RENK.altin, color: "#fff", borderRadius: 999, padding: "14px 30px", fontFamily: INTER, fontWeight: 800,
            fontSize: 30, letterSpacing: 2, whiteSpace: "nowrap", boxShadow: "0 8px 22px rgba(48,40,34,0.2)" }}>BEST GUIDE</div>
        );
      })()}
    </>
  );
};

export default S57;
