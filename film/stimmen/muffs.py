#!/usr/bin/env python3
"""Macht aus einer rohen ElevenLabs-Aufnahme die Stimme eines Muffs (ohne Credits, nur ffmpeg).

Aufruf: python3 film/stimmen/muffs.py biese|breide roh.mp3 fertig.wav
"""
import subprocess
import sys


def tonhoehe(halbtoene):
    return f'rubberband=pitch={2 ** (halbtoene / 12):.5f}:formant=shifted'


KETTEN = {
    # hoch, gepresst, nasal, leicht übersteuert
    'biese': [
        tonhoehe(4),
        'highpass=f=380:p=2',
        'equalizer=f=1250:t=q:w=1.6:g=7',
        'equalizer=f=2700:t=q:w=1.8:g=5',
        'lowpass=f=7500',
        'acompressor=threshold=-24dB:ratio=5:attack=4:release=80:makeup=3',
        'volume=5dB',
    ],
    # klein und dick, träge, verstopfte Nase, kein Bassgrollen
    'breide': [
        tonhoehe(-2),
        'atempo=0.95',
        'highpass=f=130:p=2',
        'equalizer=f=700:t=q:w=1.2:g=5',
        'equalizer=f=1150:t=q:w=2:g=-4',
        'equalizer=f=2600:t=q:w=1.2:g=6',
        'lowpass=f=8000',
        'acompressor=threshold=-22dB:ratio=4:attack=8:release=120:makeup=2',
    ],
}
ANFANG = ['aresample=48000']
ENDE = ['asoftclip=type=tanh:oversample=4', 'loudnorm=I=-17:TP=-1.5', 'aresample=48000']


def bearbeite(wer, roh, fertig):
    kette = ','.join(ANFANG + KETTEN[wer] + ENDE)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', roh, '-af', kette, '-ac', '1', fertig], check=True)


if __name__ == '__main__':
    if len(sys.argv) != 4 or sys.argv[1] not in KETTEN:
        sys.exit(__doc__)
    bearbeite(*sys.argv[1:])
