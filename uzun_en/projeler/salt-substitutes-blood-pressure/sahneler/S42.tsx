// Sahne 42 — yüksek potasyum belirtisiz olabilir; acil belirtiler; kan testini sor.
import React from "react";
import { Baslik, Etiket, Kamera, Liste, RENK, SP, VurguRozet, Ikon, kameraYolu, kelimeZamani } from "../kutuphane";

const S42: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s), c = s.cumleler;
  const g1 = c[1].bas - 0.15, g2 = c[2].bas - 0.15;
  const r = RENK.mercan;
  return (
    <>
      <Kamera gorsel="tam/42" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [20, 30, 1800])}>
        <Etiket t={t} bas={K(0, "potassium")} bitis={g1} capa={[390, 350]} konum={[800, 270]} metin="HIGH POTASSIUM" renk={r} />
      </Kamera>
      <Baslik t={t} bas={K(0, "often") - 0.1} bitis={g1} metin="OFTEN" x={1430} y={380} boyut={104} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(0, "no symptoms")} bitis={g1} metin="NO SYMPTOMS" x={1430} y={505} boyut={104} hiza="orta" renk={RENK.koyuYesil} />
      <Baslik t={t} bas={K(1, "medical")} bitis={g2} metin="GET HELP" x={1430} y={175} boyut={104} hiza="orta" renk={r} />
      <Baslik t={t} bas={K(1, "right away")} bitis={g2} metin="RIGHT AWAY" x={1430} y={295} boyut={104} hiza="orta" renk={r} />
      <Liste t={t} x={1070} y={420} aralik={100} boyut={36} isaret="nokta" genislik={800} ogeler={[
        { bas: K(1, "Chest pain"), metin: "CHEST PAIN", renk: r, bitis: g2 },
        { bas: K(1, "trouble breathing"), metin: "TROUBLE BREATHING", renk: r, bitis: g2 },
        { bas: K(1, "weakness"), metin: "WEAKNESS", renk: r, bitis: g2 },
        { bas: K(1, "pounding"), metin: "POUNDING OR IRREGULAR HEARTBEAT", renk: r, bitis: g2 },
      ]} />
      <Baslik t={t} bas={K(2, "Feeling fine")} metin="FEELING FINE IS" x={1430} y={300} boyut={96} hiza="orta" renk={RENK.lacivert} />
      <Baslik t={t} bas={K(2, "no guarantee")} metin="NO GUARANTEE" x={1430} y={412} boyut={96} hiza="orta" renk={RENK.koyuYesil} />
      <VurguRozet t={t} bas={K(2, "ask")} vurgu="ASK" not="whether you need a blood test" x={1430} y={540} genislik={560} boyut={110} renk={RENK.koyuYesil} />
      <Ikon t={t} bas={K(2, "blood test")} ad="soru" x={1430} y={810} boyut={100} zemin={RENK.altin} />
    </>
  );
};

export default S42;
