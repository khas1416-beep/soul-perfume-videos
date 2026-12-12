import { Composition, Still } from "remotion";
import { Banner } from "./promo/Banner";
import { Starter, STARTER_TOTAL, starterMetadata } from "./templates/Starter";
import { FreshCoP1, FC1_TOTAL } from "./stories/freshco/FreshCoP1";
import { FreshCoP2B, FC2B_TOTAL } from "./stories/freshco/FreshCoP2B";
import { LastTrainP1, LT1_TOTAL } from "./stories/last-train/LastTrainP1";
import { LastTrainP2B, LT2B_TOTAL } from "./stories/last-train/LastTrainP2B";
import { LastTrainP3A, LT3A_TOTAL } from "./stories/last-train/LastTrainP3A";
import { LastTrainP3B, LT3B_TOTAL } from "./stories/last-train/LastTrainP3B";

import { Salary, SAL_DURATION, SalaryCover } from "./salary/Salary";
import { Sahab, SAH_DURATION, SahabCover } from "./sahab/Sahab";
import { Karrossa, KAR_DURATION, KarrossaCover } from "./karrossa/Karrossa";
import { Tasleef, TAS_DURATION, TasleefCover } from "./tasleef/Tasleef";
import { Alf, ALF_DURATION, AlfCover } from "./alf/Alf";
import { La, LA_DURATION, LaCover } from "./la/La";
import { Tayha, TAY_DURATION, TayhaCover } from "./tayha/Tayha";
import { Saa, SAA_DURATION, SaaCover } from "./saa/Saa";
import { Kissa, KIS_DURATION, KissaCover } from "./kissa/Kissa";
import { Dahka, DAH_DURATION, DahkaCover } from "./dahka/Dahka";
import { Safha, SAF_DURATION, SafhaCover } from "./safha/Safha";
import { Kennach, KEN_DURATION, KennachCover } from "./kennach/Kennach";
import { Achra, ACH_DURATION, AchraCover } from "./achra/Achra";
import { Mizan, MIZ_DURATION, MizanCover } from "./mizan/Mizan";
import { Sout, SOUT_DURATION, SoutCover } from "./sout/Sout";
import { Khedma, KHEDMA_DURATION, KhedmaCover } from "./khedma/Khedma";
import { Harf, HARF_DURATION, HarfCover } from "./harf/Harf";
import { Rokhs, ROKHS_DURATION, RokhsCover } from "./rokhs/Rokhs";
import { Libas, LIBAS_DURATION, LibasCover } from "./libas/Libas";
import { Almokalama, DURATION as ALM_DUR } from "./almokalama/Video";
import { Video as SoulTest, DURATION as SoulTest_DURATION } from "./soul-test/Video";
/** Every episode is a 1080x1920 (9:16) composition at 30 fps. Add new episodes here. */
const SHORT = { fps: 30, width: 1080, height: 1920 } as const;

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="LastTrain-P1" component={LastTrainP1} durationInFrames={LT1_TOTAL} {...SHORT} />
    <Composition id="LastTrain-P2B" component={LastTrainP2B} durationInFrames={LT2B_TOTAL} {...SHORT} />
    <Composition id="LastTrain-P3A" component={LastTrainP3A} durationInFrames={LT3A_TOTAL} {...SHORT} />
    <Composition id="LastTrain-P3B" component={LastTrainP3B} durationInFrames={LT3B_TOTAL} {...SHORT} />
    <Composition id="FreshCo-P1" component={FreshCoP1} durationInFrames={FC1_TOTAL} {...SHORT} />
    <Composition id="FreshCo-P2B" component={FreshCoP2B} durationInFrames={FC2B_TOTAL} {...SHORT} />
    {/* Format-agnostic starter: --props='{"format":"horizontal"}' or "square" */}
    <Composition id="Starter" component={Starter} durationInFrames={STARTER_TOTAL} fps={30} width={1080} height={1920} defaultProps={{ format: "vertical" as const }} calculateMetadata={starterMetadata} />
    <Still id="Banner" component={Banner} width={1280} height={640} />
        <Composition
        id="SoulTest"
        component={SoulTest}
        durationInFrames={SoulTest_DURATION}
        fps={30}
        width={1080}
        height={1920}
        defaultProps={{ music: 0.35, sfx: 0.8, voice: "", captions: false }}
      />
      <Composition id="Almokalama" component={Almokalama} durationInFrames={ALM_DUR} fps={60} width={1080} height={1920} />
      <Composition id="Salary" component={Salary} durationInFrames={SAL_DURATION} fps={60} width={1080} height={1920} />
      <Still id="SalaryCover" component={SalaryCover} width={1080} height={1920} />
      <Composition id="Sahab" component={Sahab} durationInFrames={SAH_DURATION} fps={60} width={1080} height={1920} />
      <Still id="SahabCover" component={SahabCover} width={1080} height={1920} />
      <Composition id="Karrossa" component={Karrossa} durationInFrames={KAR_DURATION} fps={60} width={1080} height={1920} />
      <Still id="KarrossaCover" component={KarrossaCover} width={1080} height={1920} />
      <Composition id="Tasleef" component={Tasleef} durationInFrames={TAS_DURATION} fps={60} width={1080} height={1920} />
      <Still id="TasleefCover" component={TasleefCover} width={1080} height={1920} />
      <Composition id="Alf" component={Alf} durationInFrames={ALF_DURATION} fps={60} width={1080} height={1920} />
      <Still id="AlfCover" component={AlfCover} width={1080} height={1920} />
      <Composition id="La" component={La} durationInFrames={LA_DURATION} fps={60} width={1080} height={1920} />
      <Still id="LaCover" component={LaCover} width={1080} height={1920} />
      <Composition id="Tayha" component={Tayha} durationInFrames={TAY_DURATION} fps={60} width={1080} height={1920} />
      <Still id="TayhaCover" component={TayhaCover} width={1080} height={1920} />
      <Composition id="Saa" component={Saa} durationInFrames={SAA_DURATION} fps={60} width={1080} height={1920} />
      <Still id="SaaCover" component={SaaCover} width={1080} height={1920} />
      <Composition id="Kissa" component={Kissa} durationInFrames={KIS_DURATION} fps={60} width={1080} height={1920} />
      <Still id="KissaCover" component={KissaCover} width={1080} height={1920} />
      <Composition id="Dahka" component={Dahka} durationInFrames={DAH_DURATION} fps={60} width={1080} height={1920} />
      <Still id="DahkaCover" component={DahkaCover} width={1080} height={1920} />
      <Composition id="Safha" component={Safha} durationInFrames={SAF_DURATION} fps={60} width={1080} height={1920} />
      <Still id="SafhaCover" component={SafhaCover} width={1080} height={1920} />
      <Composition id="Kennach" component={Kennach} durationInFrames={KEN_DURATION} fps={60} width={1080} height={1920} />
      <Still id="KennachCover" component={KennachCover} width={1080} height={1920} />
      <Composition id="Achra" component={Achra} durationInFrames={ACH_DURATION} fps={60} width={1080} height={1920} />
      <Still id="AchraCover" component={AchraCover} width={1080} height={1920} />
      <Composition id="Mizan" component={Mizan} durationInFrames={MIZ_DURATION} fps={60} width={1080} height={1920} />
      <Still id="MizanCover" component={MizanCover} width={1080} height={1920} />
      <Composition id="Sout" component={Sout} durationInFrames={SOUT_DURATION} fps={60} width={1080} height={1920} />
      <Still id="SoutCover" component={SoutCover} width={1080} height={1920} />
      <Composition id="Khedma" component={Khedma} durationInFrames={KHEDMA_DURATION} fps={60} width={1080} height={1920} />
      <Still id="KhedmaCover" component={KhedmaCover} width={1080} height={1920} />
      <Composition id="Harf" component={Harf} durationInFrames={HARF_DURATION} fps={60} width={1080} height={1920} />
      <Still id="HarfCover" component={HarfCover} width={1080} height={1920} />
      <Composition id="Rokhs" component={Rokhs} durationInFrames={ROKHS_DURATION} fps={60} width={1080} height={1920} />
      <Still id="RokhsCover" component={RokhsCover} width={1080} height={1920} />
      <Composition id="Libas" component={Libas} durationInFrames={LIBAS_DURATION} fps={60} width={1080} height={1920} />
      <Still id="LibasCover" component={LibasCover} width={1080} height={1920} />
    </>
);
