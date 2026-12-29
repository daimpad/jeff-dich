"""Kleine Sprechmuender der Saengerin: python3 sprechen.py <ordner figuren/teile>
Zieht am neutralen Gesicht die Kinnlinie duenn und durchgehend (vorher ein breiter schwarzer Keil mit Luecke) und setzt darauf je einen neuen Mund, damit sie beim Sprechen die Augen offen und die Miene ruhig laesst.
Danach bau_frontal.py ausfuehren."""
import pathlib,re,sys
HAUT,LIPPEN,LINIE,MUND,WEISS='#77BB3A','#3F7F2B','#131211','#5A1518','#FBF6E9'
def p(id_,f,d,s=0): return f'<path id="{id_}" fill="{f}"'+(f' stroke="{LINIE}" stroke-width="{s}" stroke-linejoin="round" stroke-linecap="round"' if s else '')+f' d="{d}"/>'
def l(d,s): return f'<path fill="none" stroke="{LINIE}" stroke-width="{s}" stroke-linecap="round" d="{d}"/>'
DECKE=p('haut',HAUT,'M290 203C291 192 304 187 322 186.5C340 186 353 190 353 199C353 209 343 216 324 217.5C304 218.500 290 213 290 203Z')
def u(d): # Punkte aus der vergroesserten Ansicht (Kinn, 7,27-fach) in das Mass des Kopfes
    return re.sub(r'(-?[\d.]+) (-?[\d.]+)',lambda m:f'{float(m[1])*.18456+232:.1f} {float(m[2])*.18456+141.6:.1f}',d)
KINN='<g id="kinn">'+p('haut',HAUT,u('M216 432L300 478L392 520L440 505L540 505L556 552L556 600L400 612L320 590L216 500Z'))+p('linien',LINIE,u('M140 352C170 392 250 438 330 480C392 512 430 532 480 535C522 536 552 524 580 498L572 545C545 554 515 558 480 557C425 555 380 540 318 510C270 486 235 466 205 446Z'))+'</g>'
MUENDER={
 # Mundwinkel leicht hochgezogen, Lippen geschlossen
 'schmunzeln':p('lippen',LIPPEN,'M297 204C304 198 313 194.500 319 195.500C322 196 324 196 327 195C334 193.500 343 193 350 193.500C346 203 336 212 324 212.500C312 213 303 209 297 204Z')
  +l('M295 203C304 206.500 314 206 323 204.500C334 202.500 343 199 351 192.500',2.6)+l('M352.500 189.500C354 191.500 354 194 353 196',1.6)+l('M315 213.500C320 214.500 326 214.300 331 213',1.4),
 # e, i: ein Spalt
 'sprechen_e':p('lippen',LIPPEN,'M297 203.500C304 197 313 192.500 319 193.500C322 194 324 194 327 193C334 191.500 342 193 348 198C344 207 335 214 324 214.500C312 215 303 210 297 203.500Z')
  +p('mund',MUND,'M299 203C307 199.500 315 198.500 323 198.500C332 198 340 197.500 346 198.500C341 204.500 333 208 324 208.500C314 209 305 207 299 203Z',2)
  +p('weiss',WEISS,'M307 201.500C313 200 332 199 340 199.600C334 203 314 204.500 307 201.500Z')+l('M315 215.500C320 216.500 326 216.300 331 215',1.4),
 # a: etwas weiter offen
 'sprechen_a':p('lippen',LIPPEN,'M299 202C305 195 313 190.500 319 191.500C322 192 324 192 327 191C334 189.500 341 191.500 346 197C343 209 335 217.500 324 218C312 218.500 303 211 299 202Z')
  +p('mund',MUND,'M302 201.500C309 197.500 316 196.500 323 196.300C331 196 338 196 343.500 197.500C340 206 333 212 324 212.500C314 213 306 208.500 302 201.500Z',2)
  +p('weiss',WEISS,'M308.500 199.800C315 197.800 331 197.200 338.500 198.200C333 202.500 315 203.500 308.500 199.800Z')+l('M316 219.500C320 220.400 326 220.200 330 219',1.4),
 # o, u: gerundet
 'sprechen_o':p('lippen',LIPPEN,'M307 202.500C309 195 316 191.500 321 192.500C323 193 325 193 327 192C334 191.500 339 196 340 201.500C339 210 332 216 324 216.500C315 217 308 211 307 202.500Z')
  +p('mund',MUND,'M313 203C314.500 198.500 319 197 323.500 197C329 196.800 333 199 334 202.500C333 207.500 329 210.500 324 210.800C318.500 211 314 208 313 203Z',2),
}
if __name__=='__main__':
    o=pathlib.Path(sys.argv[1])/'saengerin'; q=(o/'kopf_neutral.svg').read_text()
    if 'id="kinn"' not in q: q=q.replace('</svg>',KINN+'</svg>'); (o/'kopf_neutral.svg').write_text(q)
    a,b=q.rsplit('</svg>',1)
    for n,m in MUENDER.items(): (o/f'kopf_{n}.svg').write_text(a+DECKE+m+'</svg>'+b)
