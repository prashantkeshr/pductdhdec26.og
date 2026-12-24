import type { SCREENS } from "@/lib/screens";

type Screen = (typeof SCREENS)[number];

/** Screenshots stacked in one display; only the current one is opaque, so a change crossfades. */
function Display({ screens, current, kind, lazy }: Props & { kind: "desktop" | "mobile" }) {
  const [width, height] = kind === "desktop" ? [1280, 800] : [390, 844];
  const device = kind === "desktop" ? "computer" : "phone";

  return screens.map((s, i) => (
    // eslint-disable-next-line @next/next/no-img-element -- static export serves the file as is.
    <img key={s.slug} src={s[kind]} width={width} height={height}
      alt={i === current ? `${s.name} on a ${device}` : ""}
      aria-hidden={i === current ? undefined : true}
      data-on={i === current || undefined}
      loading={lazy ? "lazy" : undefined}
      className="device-shot" />
  ));
}

interface Props {
  /** The screens loaded so far. */
  screens: Screen[];
  current: number;
  /** For frames below the first screen. */
  lazy?: boolean;
}

/** A laptop and a phone drawn in CSS, showing the same app. */
export default function DeviceFrames({ screens, current, lazy }: Props) {
  return (
    <div className="devices">
      <div className="laptop">
        <div className="laptop-lid">
          <span aria-hidden="true" className="laptop-camera" />
          <div className="laptop-display">
            <Display screens={screens} current={current} kind="desktop" lazy={lazy} />
          </div>
        </div>
        <div aria-hidden="true" className="laptop-base" />
      </div>
      <div className="phone">
        <div className="phone-display">
          <Display screens={screens} current={current} kind="mobile" lazy={lazy} />
        </div>
        <span aria-hidden="true" className="phone-island" />
      </div>
    </div>
  );
}
