import React from "react";
import { BaslikBlok, CubukGrafik, Hap, Ikon, Kamera, VurguRozet, ANTON, RENK, SP, pop, kameraYolu, kelimeZamani, sol } from "../kutuphane";

// Merkezden konumlanan, zamanlı hap
const H: React.FC<{ t: number; bas: number; bitis?: number; metin: string; x: number; y: number }> = ({ t, bas, bitis = 1e9, metin, x, y }) => {
  const [sc, al] = pop(t, bas, 0.5);
  const a = al * sol(t, bitis);
  if (a <= 0) return null;
  return (
    <div style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${sc})`, opacity: a }}>
      <Hap metin={metin} renk={RENK.altin} />
    </div>
  );
};

// Ortalama fincan ~31 mg; üç fincan İsveç çalışmasındaki 100 mg'a yaklaşır.
const S41: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const u = K(1, "Three") - 0.2;
  return (
    <>
      <Kamera gorsel="tam/41" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1840])}>
        {/* sağdaki dikiş izini yumuşat */}
        <div style={{ position: "absolute", left: 1220, top: 0, width: 700, height: 1080,
          background: "linear-gradient(to right, rgba(250,249,244,0) 0px, rgba(250,249,244,1) 59px, rgba(250,249,244,1) 100%)" }} />
        {[[380, 340], [710, 340], [890, 290]].map(([x, y], i) => {
          const [sc, al] = pop(t, K(1, "Three") + i * 0.3, 0.45);
          return (
            <div key={i} style={{ position: "absolute", left: x - 38, top: y - 38, width: 76, height: 76, borderRadius: "50%", background: RENK.koyuYesil,
              color: "#fff", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: ANTON, fontSize: 46, opacity: al,
              transform: `scale(${sc})` }}>{i + 1}</div>
          );
        })}
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "average")} bitis={u} satirlar={b.satirlar} x={1500} y={300} boyut={100} hiza="orta" />
      <VurguRozet t={t} bas={K(0, "31")} bitis={u} vurgu={`≈ ${b.vurgu}`} not="of glycyrrhizin" x={1500} y={390} genislik={500} />
      <H t={t} bas={K(0, "8 ounces")} bitis={u} metin="CUP OF ABOUT 8 OZ" x={1500} y={650} />
      {t > u && (
        <div style={{ opacity: sol(t, 99) }}>
          <CubukGrafik t={t} bas={K(1, "Three")} x={1290} y={380} w={580} h={400} maks={115} cubuklar={[
            { etiket: "3 CUPS", deger: 93, metin: "CLOSE", bas: K(1, "come close") },
            { etiket: "TRIAL", deger: 100, metin: "100 mg", renk: RENK.altin, bas: K(1, "100") },
          ]} />
        </div>
      )}
      <H t={t} bas={K(1, "Swedish")} metin="THE SWEDISH TRIAL" x={1550} y={890} />
    </>
  );
};
export default S41;
