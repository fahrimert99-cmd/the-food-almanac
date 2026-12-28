// Sahne 17 — etiket: kahvaltıdan 30–60 dk önce; ATA: 60 dk önce ya da yatarken.
import React from "react";
import { ANTON, Baslik, BaslikBlok, Etiket, INTER, Kamera, KaynakEtiketi, RENK, SP, VurguRozet, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S17: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), m = s.meta, b = m.baslik!;
  const tAta = K(1, "American");
  const secenek = [
    { bas: K(1, "60 minutes"), buyuk: "60 MIN", alt: "before breakfast", renk: RENK.yesil },
    { bas: K(1, "bedtime"), buyuk: "AT BEDTIME", alt: "the other option", renk: RENK.lacivert },
  ];
  const [so, ao] = pop(t, K(1, "or at"), 0.4);
  return (
    <>
      <Kamera gorsel="tam/17" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [30, 30, 1820])}>
        <Etiket t={t} bas={K(0, "empty stomach")} capa={[535, 728]} konum={[750, 880]} metin="EMPTY STOMACH" renk={RENK.altin} />
      </Kamera>
      <BaslikBlok t={t} bas={K(0, "empty stomach")} satirlar={b.satirlar} x={1450} y={250} boyut={128} hiza="orta" bitis={tAta - 0.3} />
      <VurguRozet t={t} bas={K(0, "30")} vurgu={b.vurgu!} not="minutes" x={1450} y={540} genislik={520} boyut={160} bitis={tAta - 0.3} />
      <Baslik t={t} bas={tAta} metin="A STEADY ROUTINE" x={1450} y={230} boyut={84} renk={RENK.koyuYesil} hiza="orta" />
      <Baslik t={t} bas={K(1, "guidelines")} metin="ATA GUIDELINES" x={1450} y={320} boyut={30} renk={RENK.altin} hiza="orta" font="inter" aralik={6} />
      {secenek.map((o, i) => {
        const [sc, al] = pop(t, o.bas, 0.5);
        return (
          <div key={i} style={{ position: "absolute", left: 1150, top: 410 + i * 260, width: 600, textAlign: "center", opacity: al,
            transform: `scale(${sc})`, background: "#FCF8EC", border: `4px solid ${o.renk}`, borderRadius: 28, padding: "10px 0 18px",
            boxShadow: "0 10px 26px rgba(48,40,34,0.16)" }}>
            <div style={{ fontFamily: ANTON, fontSize: 88, lineHeight: 1.1, color: o.renk }}>{o.buyuk}</div>
            <div style={{ fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{o.alt}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: 1450, top: 640, transform: `translate(-50%, -50%) scale(${so})`, opacity: ao,
        background: RENK.altin, color: "#fff", borderRadius: 999, padding: "6px 24px", fontFamily: INTER, fontWeight: 800, fontSize: 28 }}>OR</div>
      {m.etiket && <KaynakEtiketi t={t} metin={m.etiket} />}
    </>
  );
};

export default S17;
