#!/usr/bin/env python3
"""Gera print.png e demo.gif com PIL (desenho procedural, sem navegador)."""
import math, os, random
from PIL import Image, ImageDraw, ImageFont
RAIZ = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
def fonte(tam):
    for p in ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf","/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"]:
        if os.path.exists(p): return ImageFont.truetype(p, tam)
    return ImageFont.load_default()
def salvar(img, nome): img.save(os.path.join(RAIZ,"assets",nome))
def salvar_gif(frames):
    frames[0].save(os.path.join(RAIZ,"assets","demo.gif"), save_all=True, append_images=frames[1:], duration=140, loop=0)

def cena(frac=1.0):
    W,H=1200,760; img=Image.new("RGB",(W,H),(42,18,8)); d=ImageDraw.Draw(img)
    d.rectangle([0,470,W,H],fill=(122,59,30)); d.polygon([(0,520),(400,480),(800,525),(1200,495),(1200,760),(0,760)],fill=(147,80,42))
    d.ellipse([1020,50,1090,120],fill=(255,217,176))
    d.text((48,36),"ARA 977 — Colonização Espacial",font=fonte(44),fill=(255,217,176))
    d.text((48,92),"cúpula de habitat marciano em corte (simulação rotulada)",font=fonte(24),fill=(216,168,120))
    # cúpula
    d.pieslice([180,150,1020,790],start=180,end=360,fill=(255,232,208),outline=(255,217,176),width=5)
    # recorta interior com cor de fundo translúcida simulada
    d.pieslice([196,166,1004,774],start=180,end=360,fill=(58,32,18))
    # estufa
    d.rectangle([280,330,500,470],fill=(46,74,34),outline=(126,217,87),width=4)
    d.polygon([(280,330),(390,262),(500,330)],outline=(126,217,87),width=4)
    for x in range(310,490,36): d.ellipse([x,400,x+24,448],fill=(126,217,87))
    d.text((300,292),"estufa",font=fonte(26),fill=(200,245,176))
    # dormitórios + tanque
    d.rectangle([540,318,760,470],fill=(58,42,28),outline=(216,168,120),width=4)
    d.text((562,348),"dormitórios",font=fonte(26),fill=(255,217,176)); d.text((562,392),"6 tripulantes",font=fonte(22),fill=(216,168,120))
    d.ellipse([800,318,950,468],fill=(28,58,74),outline=(77,184,255),width=5)
    nivel=468-130*frac; d.chord([800,318,950,468],start=0,end=180,fill=(77,184,255))
    d.rectangle([806,max(330,nivel),944,462],fill=(77,184,255))
    d.text((822,478),"água",font=fonte(24),fill=(191,230,255))
    # painéis solares
    for i in range(3): d.rectangle([70,560+i*44,330,592+i*44],fill=(34,64,106),outline=(127,212,255),width=2)
    d.text((70,522),"painéis solares",font=fonte(23),fill=(191,224,255))
    d.text((600,640),"autonomia: estoques dia a dia",font=fonte(23),fill=(255,217,176))
    return img
if __name__=="__main__":
    salvar(cena(0.72),"print.png")
    salvar_gif([cena(1-i/28) for i in range(24)])
    print("assets 977 ok")
