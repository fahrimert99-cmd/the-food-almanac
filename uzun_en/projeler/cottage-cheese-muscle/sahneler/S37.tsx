// Sahne 37 — örnek hareketler sandalye üzerinde, sonra doktor uyarısı
import React from "react";
import { Baslik, Etiket, Ikon, Kamera, Liste, Panel, RENK, SP, eout, ilerle, kagit, kameraYolu, kelimeZamani, sol } from "../kutuphane";

const S37: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const cik = K(1, "heart") - 0.15;
  const pan = eout(ilerle(t, cik, 0.6));
  // panel gelirken sandalye sola kayar
  const p = kameraYolu(t, s.sure, [20, 0, 1880], [60, 20, 1780]);
  return (
    <>
      <Kamera gorsel="tam/37" sinirla={false} pencere={[p[0] + 260 * pan, p[1], p[2]]}>
        {/* üstteki ince çizgi kâğıtla örtülür */}
        <div style={{ position: "absolute", left: 945, top: -10, width: 70, height: 122,
          background: `linear-gradient(to right, ${kagit(0)}, ${kagit(1)} 30%, ${kagit(1)} 70%, ${kagit(0)})` }} />
        <Etiket t={t} bas={K(0, "rising from a chair")} bitis={cik} capa={[820, 570]} konum={[320, 520]} metin="RISE FROM A CHAIR" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "against a wall")} bitis={cik} capa={[1140, 330]} konum={[1540, 290]} metin="WALL PUSH" renk={RENK.yesil} />
        <Etiket t={t} bas={K(0, "bands")} bitis={cik} capa={[1010, 560]} konum={[1580, 620]} metin="BANDS" renk={RENK.altin} />
      </Kamera>
      <div style={{ opacity: sol(t, cik) }}>
        <Baslik t={t} bas={K(0, "without using your hands")} metin="NO HANDS" x={320} y={610} boyut={56} renk={RENK.koyuYesil} hiza="orta" />
      </div>
      <Panel a={pan} taraf="sag" genislik={960} />
      <Ikon t={t} bas={K(1, "heart")} ad="uyari" x={1180} y={240} zemin={RENK.altin} boyut={100} />
      <Liste t={t} x={1130} y={340} aralik={88} boyut={40} isaret="nokta" genislik={700} ogeler={[
        { bas: K(1, "heart"), metin: "Heart problems", renk: RENK.altin },
        { bas: K(1, "joint"), metin: "Joint problems", renk: RENK.altin },
        { bas: K(1, "balance"), metin: "Balance problems", renk: RENK.altin },
      ]} />
      <Baslik t={t} bas={K(1, "ask your doctor")} metin="ASK YOUR DOCTOR" x={1130} y={700} boyut={82} renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "where to start")} metin="where to start" x={1134} y={790} boyut={40} renk={RENK.lacivert} font="inter" agirlik={700} />
    </>
  );
};

export default S37;
