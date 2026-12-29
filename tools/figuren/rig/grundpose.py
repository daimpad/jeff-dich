"""Ruhehaltung im Rollstuhl oder mit einem Instrument: steht als data-grund im SVG (die Steuerung geht davon aus) und ist schon eingerechnet,
damit die Datei auch ohne Steuerung richtig aussieht."""
import json,re
from rollstuhl import BODEN
UNTEN=1007 # hier stehen die Sohlen der stehenden Figuren
def svg(fig,mehr,box,grund,inhalt,sicht,hub=UNTEN-BODEN):
    """hub: Versatz nach unten; stehende Figuren mit eigener Ruhehaltung der Arme brauchen keinen (0)"""
    seite=sicht=='seite'
    def drehe(m):
        t,x,y=m[1],m[2],m[3]; w=grund.get(t,0)
        w*=(-1 if re.match('kiefer|braue|unterschenkel_',t) else 1) if seite else (1 if t in('kopf','oberkoerper','figur') and sicht=='vorn' else -1)
        return f'<g data-teil="{t}" data-px="{x}" data-py="{y}"'+(f' transform="rotate({w:g} {x} {y})"' if w else '')+'>'
    def kurz(m):
        k=grund.get('kurz_'+m[1],1); x,y,a=m[2],m[3],float(m[4])
        return m[0] if k==1 else m[0][:-1]+f' transform="translate({x} {y}) rotate({a:g}) scale(1 {k}) rotate({-a:g}) translate({-float(x):g} {-float(y):g})">'
    def schub(m):
        k=grund.get('kurz_'+m[1],1)-1; return m[0] if not k else m[0][:-1]+f' transform="translate({float(m[2])*k:.2f} {float(m[3])*k:.2f})">'
    i=re.sub(r'<g data-teil="(\w+)" data-px="([-\d.]+)" data-py="([-\d.]+)">',drehe,inhalt)
    i=re.sub(r'<g data-kurz="(\w+)" data-px="([-\d.]+)" data-py="([-\d.]+)" data-achse="([-\d.]+)">',kurz,i)
    i=re.sub(r'<g data-schub="(\w+)" data-dx="([-\d.]+)" data-dy="([-\d.]+)">',schub,i)
    i=re.sub(r'<g data-flicken="(\w+)">',lambda m:m[0] if grund.get('kurz_'+m[1],1)>.72 else m[0][:-1]+' display="none">',i)
    def hand(m):
        q=m[2]; an,aus='data-variante="faust" data-seite="a"','data-variante="offen" data-seite="a"'
        return m[1]+q.replace(an+' display="none"','#an').replace(aus,aus+' display="none"').replace('#an',an)
    for s_ in('links','rechts'):
        if grund.get('hand_form_'+s_)=='faust': i=re.sub(r'(<g data-teil="hand_'+s_+r'"[^>]*>)(.*?)(?=<g data-teil=|$)',hand,i,flags=re.S)
    return f"<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"{box}\" data-figur=\"{fig}\"{mehr} data-grund='{json.dumps(grund,separators=(',',':'))}' stroke-linejoin=\"round\" stroke-linecap=\"round\"><g transform=\"translate(0 {hub})\">{i}</g></svg>"
