"""Tiere und Landmaschinen im Rock-Stil: Anatomie statt Grundformen, schwarze Flächen, Schraffur."""

import math

from bewegung import teil
from zeichnen import ballung, kreis, maske, ohne_licht, pfad, rund, schraffur, setze, wuerfel

FELL, FELL2, SCHWARZ, HAUT = '#DDD3BC', '#A99F8C', '#242128', '#B98078'
STAHL, STAHL2, ROT, LILA, HORN = '#B4B6B4', '#77797C', '#B3283A', '#6B3A8C', '#C9B68E'
GOLD = '#D9A02B'  # Knopf in der Ohrmarke; als Handfarbe bleibt er in stimmung.py leuchtend


def zacke(pts, tiefe=1.0):
    """Offener Zug mit geraden Kanten (für Fell, Risse, Irokese)."""
    return 'M' + 'L'.join(f'{x} {y}' for x, y in pts)


NACKEN = (-150, -262)  # Drehpunkt des Kopfes


def _kuh(p, gras=True):
    rumpf = rund([(-158, -322), (-108, -314), (-66, -300), (-4, -288), (56, -291), (104, -306), (134, -310), (164, -297), (188, -281),
                  (199, -250), (197, -205), (190, -165), (168, -134), (124, -120), (72, -110), (12, -94), (-48, -100), (-100, -120), (-142, -142),
                  (-176, -170), (-192, -206), (-200, -244), (-196, -290)], True)
    kopf = rund([(-186, -338), (-214, -348), (-240, -334), (-256, -302), (-274, -264), (-298, -240), (-316, -216), (-311, -193), (-288, -181),
                 (-262, -187), (-240, -202), (-210, -224), (-184, -250), (-172, -292)], True)

    def bein(vorn, farbe, dx=0, offen=False):
        if vorn:
            a, b = rund([(-166, -166), (-151, -112), (-141, -84), (-139, -58), (-135, -26)]), rund([(-108, -28), (-113, -58), (-107, -84), (-98, -108), (-80, -136)])
            huf, gel = 'M-138 -30Q-146 -14 -151 1H-101Q-103 -16 -106 -31Q-122 -24 -138 -30Z', 'M-139 -88Q-126 -78 -109 -87M-137 -72Q-124 -66 -112 -72M-126 -28L-127 0'
        else:
            a, b = rund([(92, -150), (120, -104), (143, -80), (146, -52), (140, -26)]), rund([(167, -28), (171, -60), (184, -90), (185, -120), (194, -178)])
            huf, gel = 'M137 -30Q129 -14 125 1H176Q174 -16 169 -31Q153 -24 137 -30Z', 'M146 -80Q160 -92 178 -88M149 -64Q158 -58 168 -64M150 -28L149 0'
        d = a + b.replace('M', 'L', 1) + 'Z'
        o = pfad(d, farbe, 0) + schraffur(d, 0.8) + pfad(a, 'none', 1.1) + pfad(b, 'none', 1.1) if offen else pfad(d, farbe) + schraffur(d, 0.8)
        o += pfad(huf, SCHWARZ) + pfad(gel, 'none', 0.8)
        return f'<g transform="translate({dx} {-3 if dx else 0})">{o}</g>'
    # Hintere Beine im Schatten
    o = bein(True, FELL2, 44) + bein(False, FELL2, -46)
    # Euter
    e = 'M58 -116Q46 -84 66 -74L68 -60H77L79 -73Q92 -70 101 -75L105 -61H114L114 -80Q128 -96 124 -122Z'
    o += pfad(e, HAUT) + schraffur(e, 0.7)
    # Irokese hinter Kopf und Nacken
    iro = [(-232, -338), (-262, -372), (-228, -362), (-246, -408), (-208, -372), (-214, -428), (-184, -376), (-174, -432), (-160, -372), (-136, -418), (-134, -360), (-102, -390), (-112, -344), (-80, -354), (-100, -308), (-170, -310)]
    o += teil('kopf', pfad(zacke(iro) + 'Z', LILA) + pfad('M-216 -344L-238 -390M-198 -346L-208 -402M-176 -342L-176 -402M-154 -336L-142 -394M-132 -328L-112 -368M-116 -322L-94 -344M-186 -344L-190 -376M-164 -338L-156 -368', 'none', 1.1), um=NACKEN)
    # Schwanz
    sw = [(184, -286), (212, -272), (222, -226), (216, -176), (222, -134)]
    quaste = pfad(zacke([(212, -150), (206, -112), (212, -120), (208, -76), (218, -98), (222, -58), (229, -96), (240, -72), (236, -112), (242, -108), (230, -152)]) + 'Z', SCHWARZ)
    o += teil('schwanz', pfad(rund(sw), 'none', 4.4) + pfad(rund(sw), 'none', 2.2, linie=FELL) + quaste, um=(188, -284))
    # Rumpf: schwarze, ausgefranste Platten, Rippen und Hüfte
    platten = [
        [(-120, -340), (-104, -300), (-114, -268), (-98, -252), (-106, -226), (-84, -214), (-78, -190), (-58, -196), (-46, -176), (-30, -196), (-12, -204), (-18, -228), (2, -246), (-8, -268), (8, -310)],
        [(76, -330), (84, -286), (74, -262), (96, -244), (92, -216), (116, -206), (124, -178), (140, -190), (156, -168), (170, -188), (210, -176), (220, -330)],
        [(-10, -120), (2, -142), (24, -136), (40, -152), (58, -134), (76, -140), (92, -80), (-20, -80)],
    ]
    innen = ''.join(pfad(zacke(q) + 'Z', SCHWARZ, 0.5) for q in platten)
    innen += pfad('M30 -262Q22 -214 36 -168M48 -260Q40 -216 54 -176M12 -240Q6 -200 16 -166', 'none', 0.9)
    innen += pfad('M-152 -290Q-134 -238 -146 -190M-68 -170Q-88 -146 -112 -138M104 -154Q92 -136 98 -122', 'none', 1.1)
    innen += pfad('M112 -296Q124 -286 142 -292M124 -276L132 -262M-92 -282L-86 -266M-72 -246L-60 -236M150 -240L160 -224M104 -270L110 -258', 'none', 0.9, linie='#6F6A72')
    o += pfad(rumpf, FELL, 0) + maske(rumpf, innen + schraffur(rumpf, 1, 1.3)) + pfad(rumpf, 'none', 1.25)
    # Vordere Beine ohne Trennlinie am Rumpf
    o += bein(True, FELL, offen=True) + bein(False, FELL, offen=True)
    # Nietenhalsband mit Glocke
    band = 'M-150 -324Q-166 -262 -204 -218L-190 -196Q-146 -246 -126 -318Z'
    o += pfad(band, SCHWARZ)
    for x, y, a, b in ((-146, -302, -16, -9), (-155, -276, -17, -10), (-167, -252, -17, -13), (-182, -231, -15, -16)):
        o += pfad(f'M{x - b * 0.45} {y + a * 0.45}L{x + a * 1.35} {y + b * 1.35}L{x + b * 0.45} {y - a * 0.45}Z', STAHL, 0.9)
    o += ''.join(kreis(x, y, 4.6, STAHL, 0.7) for x, y in ((-137, -296), (-147, -266), (-161, -241), (-178, -218)))
    glocke = 'M-204 -200L-218 -158Q-200 -148 -174 -155L-182 -198Q-194 -204 -204 -200Z'
    o += teil('glocke', kreis(-195, -150, 7, SCHWARZ, 0.7) + pfad(glocke, '#A98432') + schraffur(glocke, 0.8) + pfad('M-215 -167Q-198 -159 -177 -165M-200 -190L-206 -172', 'none', 0.8), 0.2, um=(-193, -204))
    # Ohr mit Marke und Kerbe
    ohr = 'M-184 -318Q-160 -352 -122 -350L-132 -338L-118 -334Q-134 -302 -178 -298Z'
    schaedel = teil('ohr', pfad(ohr, SCHWARZ) + pfad('M-172 -314Q-156 -334 -136 -340Q-146 -318 -170 -306Z', HAUT, 0.6) + pfad('M-148 -320L-138 -300L-122 -308L-132 -328Z', '#C79A2E', 0.9), um=(-180, -308))
    # Hörner
    fern = 'M-226 -340Q-262 -352 -268 -386Q-270 -402 -258 -416Q-256 -384 -238 -366Q-222 -354 -212 -350Z'
    nah = 'M-206 -346Q-218 -368 -206 -392Q-198 -410 -178 -420Q-188 -396 -182 -376Q-178 -358 -184 -342Z'
    # Kopf
    ki = pfad(zacke([(-200, -360), (-222, -330), (-214, -306), (-236, -290), (-228, -268), (-250, -254), (-244, -232), (-226, -214), (-150, -230), (-150, -360)]) + 'Z', SCHWARZ, 0.5)
    ki += pfad(rund([(-300, -246), (-284, -232), (-272, -212), (-266, -178), (-330, -172), (-330, -236)], True), HAUT, 0.9)
    ki += pfad('M-262 -288L-268 -270M-254 -278L-262 -258M-272 -256L-264 -246M-238 -214L-252 -200M-258 -320L-248 -326', 'none', 0.9)
    schaedel += pfad(fern, HORN) + schraffur(fern, 0.7) + pfad(kopf, FELL, 0) + maske(kopf, ki + schraffur(kopf, 0.7, 0.9)) + pfad(kopf, 'none', 1.2)
    schaedel += pfad(nah, HORN) + schraffur(nah, 0.8) + pfad('M-207 -372Q-196 -368 -186 -372M-206 -384Q-196 -380 -187 -385M-206 -360Q-196 -355 -184 -359', 'none', 0.7)
    # Auge: halb geschlossen, schwere Braue
    schaedel += pfad('M-254 -300Q-246 -312 -228 -306Q-230 -290 -244 -288Q-252 -290 -254 -300Z', '#E9DDBE', 0.9) + kreis(-243, -297, 5, SCHWARZ, 0) + pfad('M-256 -303Q-242 -308 -226 -303L-228 -311Q-244 -319 -257 -309Z', FELL2, 0.8)
    schaedel += pfad('M-262 -314Q-246 -330 -222 -318', 'none', 2 * 0.8) + pfad('M-246 -284Q-238 -282 -230 -288', 'none', 0.7)
    # Nüstern, Maul, Nasenring
    schaedel += pfad('M-306 -222Q-296 -228 -292 -218Q-298 -208 -305 -212Z', SCHWARZ, 0.6) + pfad('M-309 -198Q-292 -190 -276 -196Q-264 -202 -256 -214M-258 -218Q-250 -214 -250 -206', 'none', 1.15)
    schaedel += pfad('M-312 -212C-326 -206 -326 -184 -311 -184C-299 -184 -298 -198 -303 -205', 'none', 2.6) + pfad('M-312 -212C-326 -206 -326 -184 -311 -184C-299 -184 -298 -198 -303 -205', 'none', 1.1, linie=STAHL)
    # Kopfhörer über dem Kopf
    b = 'M-197 -306Q-197 -336 -211 -351'
    schaedel += pfad(b, 'none', 5.2) + pfad(b, 'none', 3, linie=ROT)
    ohrm = rund([(-218, -302), (-212, -322), (-196, -328), (-180, -320), (-174, -300), (-180, -282), (-196, -274), (-212, -282)], True)
    schaedel += pfad(ohrm, ROT) + schraffur(ohrm, 0.9, 1.4) + kreis(-198, -301, 11, SCHWARZ, 0.8) + kreis(-198, -301, 5, GOLD, 0.6)
    o += teil('kopf', schaedel, um=NACKEN)
    if not gras:
        return o
    # Gras um die Hufe
    return o + pfad('M-160 6L-172 -20M-154 6L-156 -26M-148 6L-136 -14M-60 6L-68 -16M-54 6L-50 -20M118 6L106 -18M124 6L124 -22M182 6L192 -18M188 6L204 -10', 'none', 1.1)


def kuh(p, strich=0.74, gras=True):
    """Schwarzbunte Kuh mit Irokese, Nietenhalsband und Kopfhörern, blickt nach links."""
    return ohne_licht(setze, _kuh, 20, 0, 0.5, strich, p=p, gras=gras)
