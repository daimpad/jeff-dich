"""Prüft auf Drift: python3 tools/drift.py (läuft auch in jedem Pull Request)

1. Erzeugte Dateien: baut Umgebungen, Bibliothek und Figuren neu und vergleicht sie mit dem Stand in Git. Weicht etwas ab, wurde
   eine erzeugte Datei von Hand geändert oder nach einer Änderung am Skript nicht neu gebaut. Lösung: neu gebaute Dateien committen.
2. Verweise: Jede Datei, auf die eine .md-Datei verlinkt, muss es geben.
"""

import re
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

WURZEL = Path(__file__).resolve().parents[1]
RIGS = 'shared/brand/figuren/rigs'
# Jede Zeile läuft für sich und gleichzeitig mit den anderen; innerhalb einer Zeile zählt die Reihenfolge.
BAUEN = [
    [['tools/umgebungen/bauen.py']],
    [['tools/figuren/rig/rig.py', RIGS], ['tools/figuren/rig/bau_frontal.py', RIGS]],
    [['tools/figuren/rig/historisch.py'], ['tools/figuren/rig/autoprolls.py'], ['tools/figuren/rig/ufofamilie.py'], ['tools/figuren/rig/fans.py'], ['tools/figuren/muff.py'], ['tools/figuren/breider_muff.py'], ['tools/umgebungen/nachtwiese.py']],
]


def git(*args):
    return subprocess.run(['git', '-c', 'core.quotePath=false', *args], cwd=WURZEL, capture_output=True, text=True, check=True).stdout


def baue(reihe):
    for befehl in reihe:
        lauf = subprocess.run([sys.executable, *befehl], cwd=WURZEL, capture_output=True, text=True)
        if lauf.returncode:
            return f'{befehl[0]} bricht ab:\n{lauf.stderr[-1500:]}'
    return None


def erzeugtes():
    """Dateien unter shared/, die nach dem Neubau anders aussehen als vorher."""
    if git('status', '--porcelain', '--', 'shared'):
        return ['shared/ enthält nicht committete Änderungen. Erst committen, dann prüfen.']
    with ThreadPoolExecutor() as pool:
        fehler = [f for f in pool.map(baue, BAUEN) if f]
    # Der Bestand liest die Figuren, deshalb zum Schluss
    fehler += filter(None, [baue([['tools/umgebungen/bestand.py']])])
    return fehler + [f'weicht vom Skript ab: {z[3:]}' for z in git('status', '--porcelain', '--', 'shared').splitlines()]


def verweise():
    fehler = []
    for name in git('ls-files', '*.md').splitlines():
        text = re.sub(r'```.*?```', '', (WURZEL / name).read_text(), flags=re.S)
        for ziel in re.findall(r'\]\(<?([^)\s>]+)', text):
            pfad = ziel.split('#')[0]
            if pfad and not re.match(r'[a-z]+:', pfad) and not ((WURZEL / name).parent / pfad).exists():
                fehler.append(f'{name}: Verweis ins Leere: {ziel}')
    return fehler


if __name__ == '__main__':
    fehler = verweise() + erzeugtes()
    print('\n'.join(fehler) or 'Keine Drift: erzeugte Dateien passen zu ihren Skripten, alle Verweise stimmen.')
    sys.exit(bool(fehler))
