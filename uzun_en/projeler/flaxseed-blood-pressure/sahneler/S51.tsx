// Sahne 51 — kimler dikkat etmeli: yutma güçlüğü, bağırsak darlığı/tıkanıklığı.
import React from "react";
import { BaslikBlok, Ikon, Img, Kamera, Liste, Not, RENK, SP, kagit, kameraYolu, kelimeZamani, staticFile } from "../kutuphane";

const S51: React.FC<SP> = ({ t, s }) => {
  const K = kelimeZamani(s);
  return (
    <>
      <Kamera gorsel="tam/51" pencere={kameraYolu(t, s.sure, [0, 0, 1920], [50, 30, 1820])}>
        {/* raftaki karalama izini yanındaki ahşap dokusuyla ört */}
        <div style={{ position: "absolute", left: 1214, top: 894, width: 60, height: 66, overflow: "hidden",
          WebkitMaskImage: "radial-gradient(ellipse, #000 55%, transparent 72%)", maskImage: "radial-gradient(ellipse, #000 55%, transparent 72%)" }}>
          <Img src={staticFile("img/tam/51.jpg")} style={{ position: "absolute", left: -1294, top: -894, width: 1920, height: 1080, maxWidth: "none" }} />
        </div>
      </Kamera>
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 720,
        background: `linear-gradient(to right, ${kagit(0.7)} 0%, ${kagit(0)} 100%)` }} />
      <BaslikBlok t={t} bas={K(0, "who")} satirlar={["WHO SHOULD", "BE CAREFUL"]} x={80} y={250} boyut={100} />
      <Not t={t} bas={K(1, "Do not take")} metin="DO NOT TAKE IT WITH:" x={80} y={450} boyut={32} agirlik={800} renk={RENK.mercan} />
      <Liste t={t} x={80} y={525} aralik={104} boyut={34} genislik={660} isaret="carpi" ogeler={[
        { bas: K(1, "trouble swallowing"), metin: "TROUBLE SWALLOWING", renk: RENK.mercan },
        { bas: K(1, "narrowing"), metin: "GUT NARROWING", renk: RENK.mercan },
        { bas: K(1, "blockage"), metin: "GUT BLOCKAGE", renk: RENK.mercan },
      ]} />
      <Ikon t={t} bas={K(0, "careful")} ad="uyari" x={1560} y={420} boyut={150} zemin={RENK.altin} />
    </>
  );
};

export default S51;
