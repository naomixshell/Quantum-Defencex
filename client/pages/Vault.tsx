import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import VaultDoor from "@/components/three/VaultDoor";

const schema = z.object({
  secret: z.string().min(1, "Enter the passphrase"),
});

type FormData = z.infer<typeof schema>;

function playSuccessTone() {
  try {
    const ctx = new (window.AudioContext || (window as any).webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = 55; // Low frequency
    gain.gain.setValueAtTime(0.7, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 1.2);
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 1.25);
  } catch {}
}

export default function Vault() {
  const [open, setOpen] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<FormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: FormData) => {
    setErrorMsg(null);
    const res = await fetch("/api/vault", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    const json = await res.json();
    if (json.ok) {
      setOpen(true);
      playSuccessTone();
    } else {
      setOpen(false);
      setErrorMsg(json.message ?? "Access denied");
    }
    reset({ secret: "" });
  };

  return (
    <section className="min-h-screen bg-black/80 p-4 md:p-8">
      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-2 items-center">
        <div className="relative aspect-video rounded-xl overflow-hidden bg-black/60 shadow-fog">
          <VaultDoor open={open} />
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 rounded-xl bg-black/60 p-6 backdrop-blur-xs shadow-fog">
          <h2 className="text-2xl font-unifraktur text-gold text-center">Ghost Vault</h2>

          <textarea
            {...register("secret")}
            placeholder="Enter passphrase to unlock..."
            className="w-full h-32 rounded-md bg-black/30 p-2 text-grayLight focus:outline-none focus:ring-2 focus:ring-gold"
          />
          {errors.secret && <p className="text-red-500 text-sm">{errors.secret.message}</p>}
          {errorMsg && <p className="text-red-500 text-sm">{errorMsg}</p>}

          <button type="submit" disabled={isSubmitting} className="w-full py-2 bg-gold text-black font-unifraktur rounded-md hover:shadow-glitch transition">
            {isSubmitting ? "Validating…" : open ? "Unlocked" : "Unlock Vault"}
          </button>
        </form>
      </div>
    </section>
  );
}
