// Sahne 59: ilaç kullananlar — bırakma, beslenme değişikliğini söyle
import React from "react";
import { AdimAkisi, Baslik, Etiket, Hap, INTER, Kamera, RENK, SP, kameraYolu, kelimeZamani, pop } from "../kutuphane";

const S59: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  const gec = K(0, "keep taking") - 0.2;
  const haplar = [
    { bas: K(0, "diabetes"), metin: "DIABETES", x: 560 },
    { bas: K(0, "blood pressure"), metin: "BLOOD PRESSURE", x: 935 },
    { bas: K(0, "cholesterol"), metin: "CHOLESTEROL", x: 1345 },
  ];
  return (
    <>
      <Kamera gorsel="tam/59" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        <Etiket t={t} bas={K(0, "change")} capa={[1260, 790]} konum={[1690, 700]} metin="DIET CHANGE?" renk={RENK.altin} boyut={32} />
      </Kamera>
      {t < gec && (
        <>
          <Baslik t={t} bas={K(0, "medicine")} metin="ON MEDICINE FOR" x={960} y={70} boyut={32} renk={RENK.lacivert} hiza="orta" font="inter" aralik={5} />
          {haplar.map((h) => {
            const [sc, al] = pop(t, h.bas, 0.5);
            return (
              <div key={h.metin} style={{ position: "absolute", left: h.x, top: 160, fontFamily: INTER, opacity: al,
                transform: `translate(-50%, -50%) scale(${sc})` }}>
                <Hap metin={h.metin} renk={RENK.lacivert} boyut={34} />
              </div>
            );
          })}
        </>
      )}
      <Baslik t={t} bas={K(0, "keep taking")} metin="KEEP TAKING IT" x={960} y={80} boyut={96} renk={RENK.koyuYesil} hiza="orta" />
      {t >= K(0, "pharmacist") && (
        <AdimAkisi t={t} x={960} y={175} boyut={28} numarali={false} adimlar={[
          { bas: K(0, "pharmacist"), metin: "TELL YOUR PHARMACIST", renk: RENK.yesil },
          { bas: K(0, "doctor"), metin: "OR DOCTOR", renk: RENK.yesil },
        ]} />
      )}
    </>
  );
};

export default S59;
