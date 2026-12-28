// Sahne 21 — İspanya çalışması: aynı sıcaklık, yaklaşık %90 daha az akrilamid.
import React from "react";
import { ANTON, Baslik, Etiket, Hap, INTER, Kamera, KaynakEtiketi, Not, RENK, SP, VurguRozet, eout, ilerle, kameraYolu, kelimeZamani, pop, sol } from "../kutuphane";

const S21: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const b = s.meta.baslik;
  const [sc, al] = pop(t, K(0, "same temperature"), 0.5);
  const [se, ae] = pop(t, K(1, "without any"), 0.5);
  const cubuklar = [
    { ad: "DEEP FRIED", oran: 1, renk: RENK.mercan, bas: K(1, "deep frying") },
    { ad: "AIR FRIED", oran: 0.1, renk: RENK.yesil, bas: K(1, "Air frying") },
  ];
  const aG = eout(ilerle(t, K(1, "Air frying"), 0.5));
  return (
    <>
      <Kamera gorsel="tam/21" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [0, 24, 1840])}>
        <Etiket t={t} bas={K(0, "potatoes")} bitis={c[1].bas} capa={[520, 850]} konum={[930, 860]} metin="POTATOES" renk={RENK.altin} />
      </Kamera>
      {s.meta.etiket && <KaynakEtiketi t={t} metin={s.meta.etiket} bas={K(0, "2015")} />}
      <Baslik t={t} bas={K(0, "Spain")} metin={b?.satirlar[0] ?? ""} x={1440} y={180} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <div style={{ position: "absolute", left: 1440, top: 260, transform: `translateX(-50%) scale(${sc})`, opacity: al }}>
        <Hap metin="SAME TEMPERATURE · ABOUT 356°F" renk={RENK.altin} boyut={28} />
      </div>
      <VurguRozet t={t} bas={K(1, "90 percent")} vurgu={b?.vurgu ?? ""} not={b?.not} x={1440} y={350} genislik={520} boyut={140} renk={RENK.koyuYesil} />
      {/* çubuklar: "yaklaşık %90 daha az" oranı */}
      <div style={{ position: "absolute", left: 1040, top: 620, width: 800, opacity: aG }}>
        {cubuklar.map((u) => (
          <div key={u.ad} style={{ display: "flex", alignItems: "center", gap: 18, marginBottom: 22 }}>
            <div style={{ width: 220, textAlign: "right", fontFamily: INTER, fontWeight: 800, fontSize: 28, color: RENK.lacivert }}>{u.ad}</div>
            <div style={{ width: 560 * u.oran * eout(ilerle(t, u.bas, 0.9)), height: 46, borderRadius: 10, background: u.renk }} />
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 1440, top: 790, transform: `translateX(-50%) scale(${se})`, opacity: ae * sol(t, c[2].bas - 0.1) }}>
        <Hap metin="NO SPECIAL PREPARATION" renk={RENK.yesil} boyut={28} />
      </div>
      <Baslik t={t} bas={K(2, "large gap")} metin="A LARGE GAP" x={1440} y={815} boyut={70} hiza="orta" renk={RENK.lacivert} />
      <Not t={t} bas={K(2, "headlines")} metin="the kind of result headlines repeat" x={1440} y={868} hiza="orta" genislik={700} boyut={30} />
    </>
  );
};

export default S21;
