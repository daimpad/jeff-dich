"""Rig-Daten je Figur zusammenstellen"""
import json,sys,glob,re
from ausdruck import NAMEN; from kopfteil import *; from koerper import NACKEN
T=json.load(open('rig/kopf_vorne.json'))
for f in sys.argv[1:] or NAMEN:
    a=json.load(open(f'rig/{f}.json')); ko={}
    for n in NAMEN[f]: k=open(f'kopf/{f}_{n}.svg').read(); ko[n]=re.sub(r' id="[^"]+"','',k[k.index('>')+1:k.rindex('</svg>')])
    M=T[f]; h=json.load(open('rig/haende.json')) if os.path.exists('rig/haende.json') else {}; i=json.load(open('rig/dinge.json')) if os.path.exists('rig/dinge.json') else {}
    d=dict(figur=f,ansichten=a,kopf=dict(nacken=NACKEN[f],lage=[M[0][0],M[1][0],M[0][1],M[1][1],M[0][2],M[1][2]]),koepfe=ko,haende=h.get(f,{}),dinge=i.get('dinge',{}),instrumente={k:v for k,v in i.get(f,{}).items() if k[0]!='_'}); d['kopf']['mund']=i[f]['_mund']
    if f=='saengerin':
        for v,t in json.load(open('rig/kette.json')).items(): a[v]['teile']['kette']=dict(svg=t)
        d['kopf']['lage'][5]+=22
    d['dinge']={}; kit=d['instrumente']['schlagzeug'].pop('svg'); json.dump(dict(dinge=i['dinge'],instrumente=dict(schlagzeug=dict(svg=kit))),open('rigjs/gemeinsam.json','w')); json.dump(d,open(f'rigjs/{f}.json','w'),ensure_ascii=False); print(f,os.path.getsize(f'rigjs/{f}.json')//1024,'KB')
