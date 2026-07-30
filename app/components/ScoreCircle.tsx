const getTier = (score: number) => {
  if (score >= 80) {
    return { label: "Strong Match", ink: "#254d4a", ring: "#254d4a" };
  }
  if (score >= 60) {
    return { label: "Needs Work", ink: "#73321b", ring: "#73321b" };
  }
  return { label: "At Risk", ink: "#752522", ring: "#752522" };
};

const ScoreCircle = ({ score = 75 }: { score: number }) => {
  const tier = getTier(score);
  const radius = 44;
  const stroke = 2;
  const dashRadius = radius - 10;
  const dashCircumference = 2 * Math.PI * dashRadius;

  return (
    <div
      className="relative w-[104px] h-[104px] shrink-0 select-none"
      style={{ animation: "stampIn 400ms ease-out" }}
    >
      <div
        className="relative w-full h-full flex items-center justify-center rounded-full"
        style={{
          transform: "rotate(-8deg)",
          border: `2px solid ${tier.ring}`,
          color: tier.ink,
        }}
      >
        {/* Inner perforated ring — the "stamp" detail */}
        <svg
          className="absolute inset-0 w-full h-full"
          viewBox="0 0 104 104"
        >
          <circle
            cx="52"
            cy="52"
            r={dashRadius}
            fill="none"
            stroke={tier.ring}
            strokeWidth={stroke}
            strokeDasharray="2 4"
            opacity={0.6}
          />
        </svg>

        <div className="flex flex-col items-center justify-center gap-0.5">
          <span className="font-mono font-semibold text-2xl leading-none">
            {score}
          </span>
          <span className="font-mono text-[8px] uppercase tracking-widest leading-none opacity-80">
            / 100
          </span>
        </div>
      </div>

      {/* Tier label — sits just under the stamp, unrotated so it's easy to read */}
      <p
        className="absolute -bottom-5 left-1/2 -translate-x-1/2 whitespace-nowrap font-mono text-[9px] uppercase tracking-widest"
        style={{ color: tier.ink }}
      >
        {tier.label}
      </p>
    </div>
  );
};

export default ScoreCircle;