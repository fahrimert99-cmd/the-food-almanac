// Sahne 27 — 65+ doğrulanmış enfeksiyonların yaklaşık yarısı hastanede.
import React from "react";
import { BaslikBlok, KaynakEtiketi, Kamera, RENK, SP, VurguRozet, INTER, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S27: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const b = s.meta.baslik!;
  const mikroplar = [
    { bas: K(0, "Salmonella"), ad: "SALMONELLA", x: 1290, y: 420 },
    { bas: K(0, "Campylobacter"), ad: "CAMPYLOBACTER", x: 1650, y: 420 },
    { bas: K(0, "Listeria"), ad: "LISTERIA", x: 1290, y: 510 },
    { bas: K(0, "E."), ad: "E. COLI", x: 1650, y: 510 },
  ];
  return (
    <>
      <Kamera gorsel="tam/27" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 20, 1800])} />
      <KaynakEtiketi t={t} metin={s.meta.etiket!} bas={K(0, "CDC")} />
      <VurguRozet t={t} bas={K(0, "nearly half")} vurgu={b.vurgu!} not={b.not} x={1480} y={130} genislik={620} boyut={130} />
      {mikroplar.map((m) => {
        const [sc, al] = pop(t, m.bas, 0.5);
        return (
          <div key={m.ad} style={{ position: "absolute", left: m.x, top: m.y, transform: `translate(-50%,0) scale(${sc})`, opacity: al,
            whiteSpace: "nowrap", background: RENK.kagitAcik, border: `3px solid ${RENK.lacivert}`, borderRadius: 999,
            padding: "12px 26px", fontFamily: INTER, fontWeight: 800, fontSize: 30, color: RENK.lacivert }}>{m.ad}</div>
        );
      })}
      <BaslikBlok t={t} bas={K(1, "end up")} satirlar={b.satirlar} x={1470} y={710} boyut={110} hiza="orta" renkler={[RENK.mercan]} />
    </>
  );
};

export default S27;
