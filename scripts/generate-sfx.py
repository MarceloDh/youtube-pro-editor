import os
import wave
import numpy as np

ROOT = r"c:\Users\pinoc\Desktop\Vídeos YT"
SFX_DIR = os.path.join(ROOT, "public", "sfx")
os.makedirs(SFX_DIR, exist_ok=True)
SR = 44100
rng = np.random.default_rng(1337)


def save_wav(name, samples):
    samples = np.clip(samples, -0.95, 0.95)
    pcm = (samples * 32767).astype(np.int16)
    out = os.path.join(SFX_DIR, name)
    with wave.open(out, "wb") as wf:
        wf.setnchannels(1)
        wf.setsampwidth(2)
        wf.setframerate(SR)
        wf.writeframes(pcm.tobytes())
    print(f"[sfx] {name} ({len(samples)/SR:.2f}s)")


def main():
    # 1. Pop suave (pet_meme_popup, íconos, viral post)
    t = np.linspace(0, 0.14, int(SR * 0.14), False)
    freq = 280 + 480 * np.exp(-t * 32)
    save_wav("pop.wav", np.sin(2 * np.pi * np.cumsum(freq) / SR) * np.exp(-t * 28) * 0.72)

    # 2. Whoosh corto (cambios de fase, split-screen, transiciones)
    t = np.linspace(0, 0.34, int(SR * 0.34), False)
    noise = rng.normal(0, 1, len(t))
    env = np.sin(np.pi * (t / 0.34)) ** 1.6
    whoosh = np.convolve(noise, np.ones(18) / 18, mode="same") * env * 0.85
    save_wav("whoosh.wav", whoosh)

    # 3. Tick mecánico limpio (contadores, reloj, likes subiendo)
    t = np.linspace(0, 0.045, int(SR * 0.045), False)
    tick = (np.sin(2 * np.pi * 1650 * t) * 0.65 + rng.normal(0, 0.25, len(t))) * np.exp(-t * 95)
    save_wav("tick.wav", tick * 0.65)

    # 4. Crujido de papel suave (paper rustle para recortes / certificados / breaking news)
    t = np.linspace(0, 0.32, int(SR * 0.32), False)
    n = rng.normal(0, 1, len(t))
    k_bp = np.array([-0.3, 0.8, -0.3])
    env = np.exp(-((t - 0.11) ** 2) / 0.008) * 0.75 + np.exp(-((t - 0.22) ** 2) / 0.005) * 0.55
    rustle = np.convolve(n, k_bp, mode="same") * env * 0.58
    save_wav("paper_rustle.wav", rustle)

    # 5. Papel rasgado (transición entre actos)
    t = np.linspace(0, 0.38, int(SR * 0.38), False)
    n = rng.normal(0, 1, len(t))
    bursts = (np.sin(2 * np.pi * 24 * t) * 0.35 + 0.65) * np.exp(-((t - 0.14) ** 2) / 0.012)
    tear = np.convolve(n, np.array([-0.5, 1.0, -0.5]), mode="same") * bursts * 0.82
    save_wav("paper_tear.wav", tear)

    # 6. Impacto sub-grave (plot twists, golpes fuertes)
    t = np.linspace(0, 0.45, int(SR * 0.45), False)
    f_imp = 112 * np.exp(-t * 7) + 38
    save_wav("impact.wav", np.sin(2 * np.pi * np.cumsum(f_imp) / SR) * np.exp(-t * 7.5) * 0.88)

    # 7. Glitch digital
    t = np.linspace(0, 0.22, int(SR * 0.22), False)
    sq = np.sign(np.sin(2 * np.pi * (880 + 420 * (t > 0.07) - 310 * (t > 0.14)) * t))
    save_wav("glitch.wav", (sq * 0.26 + rng.normal(0, 0.18, len(t))) * np.exp(-t * 10))

    # 8. Notificación push de celular (doble tono cristalino)
    t1 = np.linspace(0, 0.12, int(SR * 0.12), False)
    t2 = np.linspace(0, 0.28, int(SR * 0.28), False)
    ping1 = np.sin(2 * np.pi * 987.77 * t1) * np.exp(-t1 * 18) * 0.52
    ping2 = np.sin(2 * np.pi * 1318.51 * t2) * np.exp(-t2 * 10) * 0.62
    save_wav("notify.wav", np.concatenate([ping1, ping2]))

    # 9. Timbre/campana limpia para separadores de fase (1.5s)
    t = np.linspace(0, 0.72, int(SR * 0.72), False)
    bell = (
        np.sin(2 * np.pi * 784.0 * t) * 0.55
        + np.sin(2 * np.pi * 1568.0 * t) * 0.25
        + np.sin(2 * np.pi * 2352.0 * t) * 0.12
    ) * np.exp(-t * 5.2)
    save_wav("bell_phase.wav", bell * 0.68)

    # 10. Sello seco (stamp para Breaking News / Verificado)
    t = np.linspace(0, 0.18, int(SR * 0.18), False)
    thud = np.sin(2 * np.pi * (180 * np.exp(-t * 22) + 55) * t) * np.exp(-t * 24) * 0.78
    snap = np.convolve(rng.normal(0, 1, len(t)), np.array([-0.5, 1.0, -0.5]), mode="same") * np.exp(-t * 48) * 0.45
    save_wav("stamp.wav", thud + snap)

    # 11. Power down (apagón global de red / caída de nodos)
    t = np.linspace(0, 0.85, int(SR * 0.85), False)
    f_pd = 520 * np.exp(-t * 3.1) + 42
    hum = np.sin(2 * np.pi * np.cumsum(f_pd) / SR) * 0.65 + np.sin(2 * np.pi * np.cumsum(f_pd * 0.5) / SR) * 0.30
    env_pd = np.minimum(1.0, t / 0.02) * np.exp(-t * 2.2)
    save_wav("power_down.wav", hum * env_pd * 0.88)

    # 12. Swoosh suave (transición limpia a B-roll / cambios ligeros)
    t = np.linspace(0, 0.24, int(SR * 0.24), False)
    n_sw = rng.normal(0, 1, len(t))
    env_sw = np.sin(np.pi * (t / 0.24)) ** 1.4
    swoosh = np.convolve(n_sw, np.ones(28) / 28, mode="same") * env_sw * 0.82
    save_wav("swoosh_soft.wav", swoosh)

    # 13. Ding de contador (cierre de porcentaje o cifra clave)
    t = np.linspace(0, 0.42, int(SR * 0.42), False)
    ding = (
        np.sin(2 * np.pi * 1046.5 * t) * 0.58
        + np.sin(2 * np.pi * 2093.0 * t) * 0.24
    ) * np.exp(-t * 7.8)
    save_wav("ding_counter.wav", ding * 0.78)

    # 14. Click de teclado / UI táctil
    t = np.linspace(0, 0.06, int(SR * 0.06), False)
    body = np.sin(2 * np.pi * 420 * t) * np.exp(-t * 75) * 0.55
    clack = np.convolve(rng.normal(0, 1, len(t)), np.array([-0.4, 1.0, -0.4]), mode="same") * np.exp(-t * 110) * 0.52
    save_wav("keyboard_click.wav", (body + clack) * 0.85)


if __name__ == "__main__":
    main()
