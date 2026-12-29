/* The user flow, drawn like a train map: one blue line from welcome to goal
   reached, and the other journeys joining or leaving it where they happen. */

type Stop = { x: number; y: number; name: string; at?: "start" | "middle" | "end" };

const INK = "#0f172a";
const BLUE = "#2457e6";

export default function UserFlow() {
  return (
    <div>
      <div className="sr-only">
        <p>
          Main journey: Welcome, Sign up, Link bank, Create goal, Goal created, Home, Auto-save, Goal
          detail, Add money, Goal reached.
        </p>
        <p>Returning user: Log in, Face ID, then Home.</p>
        <p>Budget, from Home: Budget, Over-budget nudge, Edit budget.</p>
        <p>Staying informed: Notifications, then Goal detail.</p>
        <p>Taking money out, from Goal detail: Withdraw, Error with a fix, Done.</p>
      </div>

      {/* Phone and tablet: top to bottom */}
      <svg aria-hidden="true" viewBox="0 0 380 884" className="w-full max-w-xl xl:hidden">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g stroke={INK} strokeWidth="5">
            <path d="M206 262V334Q206 350 190 350H24" />
            <path d="M24 426H190Q206 426 206 442V546" />
            <path d="M206 604V624Q206 640 190 640H24" />
            <path d="M24 716H190Q206 716 206 732V836" />
          </g>
          <path d="M24 20V860" stroke={BLUE} strokeWidth="12" />
        </g>
        <Stops
          main
          side="right"
          stops={[
            { x: 24, y: 20, name: "Welcome" },
            { x: 24, y: 92, name: "Sign up" },
            { x: 24, y: 164, name: "Link bank" },
            { x: 24, y: 236, name: "Create goal" },
            { x: 24, y: 308, name: "Goal created" },
            { x: 24, y: 390, name: "Home" },
            { x: 24, y: 500, name: "Auto-save" },
            { x: 24, y: 678, name: "Goal detail" },
            { x: 24, y: 770, name: "Add money" },
            { x: 24, y: 860, name: "Goal reached" },
          ]}
        />
        <Stops
          side="right"
          stops={[
            { x: 206, y: 262, name: "Log in" },
            { x: 206, y: 304, name: "Face ID" },
            { x: 206, y: 462, name: "Budget" },
            { x: 206, y: 504, name: "Over-budget nudge" },
            { x: 206, y: 546, name: "Edit budget" },
            { x: 206, y: 604, name: "Notifications" },
            { x: 206, y: 752, name: "Withdraw" },
            { x: 206, y: 794, name: "Error with a fix" },
            { x: 206, y: 836, name: "Done" },
          ]}
        />
      </svg>

      {/* Computer: left to right */}
      <svg aria-hidden="true" viewBox="0 0 1350 460" className="hidden w-full xl:block">
        <g fill="none" strokeLinecap="round" strokeLinejoin="round">
          <g stroke={INK} strokeWidth="5">
            <path d="M440 60H617Q641 60 641 84V200" />
            <path d="M836 60H893Q917 60 917 84V200" />
            <path d="M779 200V386Q779 410 803 410H1130" />
            <path d="M1040 200V286Q1040 310 1064 310H1318" />
          </g>
          <path d="M20 200H1262" stroke={BLUE} strokeWidth="14" />
        </g>
        <Stops
          main
          side="above"
          stops={[
            { x: 20, y: 200, name: "Welcome", at: "start" },
            { x: 158, y: 200, name: "Sign up" },
            { x: 296, y: 200, name: "Link bank" },
            { x: 434, y: 200, name: "Create goal" },
            { x: 566, y: 200, name: "Goal created" },
            { x: 710, y: 200, name: "Home" },
            { x: 842, y: 200, name: "Auto-save" },
            { x: 986, y: 200, name: "Goal detail" },
            { x: 1118, y: 200, name: "Add money" },
            { x: 1262, y: 200, name: "Goal reached" },
          ]}
        />
        <Stops
          side="above"
          stops={[
            { x: 440, y: 60, name: "Log in" },
            { x: 556, y: 60, name: "Face ID" },
            { x: 836, y: 60, name: "Notifications" },
          ]}
        />
        <Stops
          side="below"
          stops={[
            { x: 830, y: 410, name: "Budget" },
            { x: 980, y: 410, name: "Over-budget nudge" },
            { x: 1130, y: 410, name: "Edit budget" },
            { x: 1084, y: 310, name: "Withdraw" },
            { x: 1212, y: 310, name: "Error with a fix" },
            { x: 1318, y: 310, name: "Done" },
          ]}
        />
      </svg>
    </div>
  );
}

function Stops({ stops, side, main }: { stops: Stop[]; side: "right" | "above" | "below"; main?: boolean }) {
  const r = main ? 11 : 7;
  return stops.map((s, i) => {
    const last = main && i === stops.length - 1;
    return (
      <g key={s.name}>
        <circle cx={s.x} cy={s.y} r={last ? 17 : r} fill={last ? BLUE : "#fff"} stroke={main ? BLUE : INK} strokeWidth={main ? 6 : 4} />
        <text
          x={side === "right" ? s.x + (main ? 26 : 18) : s.x}
          y={side === "right" ? s.y + 6 : side === "above" ? s.y - (main ? 30 : 22) : s.y + 36}
          textAnchor={side === "right" ? "start" : (s.at ?? "middle")}
          fontSize={side === "right" ? (main ? 19 : 17) : 19}
          fontWeight={main ? 700 : 500}
          letterSpacing="-0.02em"
          fill={INK}
        >
          {s.name}
        </text>
      </g>
    );
  });
}
