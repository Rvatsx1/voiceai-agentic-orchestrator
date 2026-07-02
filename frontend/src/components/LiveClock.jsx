import { useEffect, useState } from "react";

export default function LiveClock() {
  const [time, setTime] = useState(
    new Date()
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 px-8 py-5">

      <p className="text-[11px] uppercase tracking-[4px] text-zinc-500">
        New York Time
      </p>

      <h2 className="mt-2 text-4xl font-black text-white">

        {time.toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        })}

      </h2>

    </div>
  );
}