#!/usr/bin/env python3
"""Draws the Tamarind Square map for games/placemap.html and writes games/tamarind.js.
Shapes are traced from the mall's own directory sign (levels 1-6), scaled and turned north-up to match the real site.
Shop names and lot numbers come from tamarindsq.com/directory (checked 22 Dec 2026). To update a shop, edit SHOPS and run this again."""
import json, os, re
SHOPS = """2 Monsters Shop=D1-03-08|3TD Solutions=E3-06-03,E3-06-03A|10 Creative Solutions=A-03-02,A-04-02,A-05-02|10 Gram=A-03-05,A-03-09,C-03-05|10 Pots=B-03-01|10 Thai=A-03-08|A Bite of Yunnam=D3-03-13|AACWL Tech=D2-05-09|Accolades Lounge=A-05-01|Acherkemer Resources=D3-05-06|Acumen=A-01-05|Adam & Eve Pre School=A-01-02,A-02-02|Adiwangsa=D3-05-13|After 7 Lounge=A-03-01|Afters Baker=D3-04-05|Ahorro Empire=D3-04-18|AIG Holdings=D2-05-08,E2-06-01|AJ Wonderland=E2-05-01|Aku Dan Istanbul Travel=D2-06-13|Alaminda Healthcare=C-01-03A|Alcea Coffee=A-03-06|Alfi Luxury=D3-04-09|Amirah Ali Solutions=D3-04-12|Anytime Fitness=L3M-01|Archisoft Consulting=B-04-09|Aspire Gymnastic=E1-04-01|Astana Sepadu=D3-05-11|Atma Dental=B-01-05|ATS Applied Tech=D3-05-09|Auntea Jenny=A-01-01|Avisena=A-01-12|Axis Intertrade=B-05-02|Ayam Gepuk Boss=D3-03-13A|Bakez Grocer=D3-04-10,D3-04-11|Barba Bros=D2-03-01|Barium Selat=A-02-11,A-02-12,B-02-01|Bings Cafe=D3-03-16|Bits and Blob=D3-05-17|Blue Window=C-02-02,C-02-03|Boat Noodle=D3-03-18|Bolt Studio=D3-05-01|BookXcess=L3M-04|Botanist Services=E2-05-03|Brain Freeze Vape Shop=D1-03-02|Breesa=D2-06-12|Brew Communications=E1-05-06|Bright Lab Consultancy=E1-05-07|Brightnet=C-03-06|Bunka Tei=D2-04-02|Burger King=D3-03-07|Buyu Art Academy=D2-05-03|Cafe Met=D3-04-17|Candle Lab=E3-04-10|Cantik Global=B-01-10|Catzcope=E3-05-05|Certibuild=E3-05-08|Cha Tra Mue=D1-03-03A|Chagee=D3-03-09|Chamrun Digital=D2-05-05|Clean Pro=B-01-06|Cosasco Malaysia=B-01-03A|Cove Esport=A-01-06|Cubixi Worldwide=D3-05-18|Dallas Roboter=D1-04-06,D1-04-07|Dayang Design=D2-06-15|De Creative Media=E2-06-03A|De Scale Green=E2-06-07|Diagnohab Malaysia=A-04-03A|Digital Pylot=D2-03-05,E2-04-07,E2-05-07|Dino Rex Care Centre=C-01-03|Diqih Tech=D2-04-05|Dokebi Chicken=D3-03-08|Duer Cafe=D3-03-17|Ebright=E1-04-02|eBusinessPal=D1-05-01|Eduwis=C-01-05,C-01-01|Ekuiti Mekar=B-05-09|Elite Co-Working=C-04-02|Elysian Dental Clinic=A-03-03|Emart24=B-01-01|Embun Solutions=A-04-10|Epogi Consultation=E2-06-05|Ethos Healthcare=A-04-11|EXS Synergy=B-02-05|Falih Ad Deen Academy=E2-04-02,E2-04-03|Farahs=E3-05-01|Flair Design & Events=E1-04-09|Fomema Haemodialysis=C-01-08|Four Season Noodle House=D3-03-11,D3-03-12|Fuel Shack=D1-03-01|Furu Japanese=C-03-02|Fusion Studio=D1-05-03|Gilmore House=A-01-09|Gisomo Group=D2-03-03A|Glam Fit=C-02-08,C-03-08|Glaze Eatery=A-03-03A|Global Envdk=A-05-12,C-04-06,D3-05-16|Go Learn=E3-05-03A|Green Shoots=E3-04-02|Hammerfist=E3-04-08|Hammerfist Fight Club=C-05-08|Hava Optique=D1-05-05,D1-03-07|Heartstrings Music & Arts=E3-04-03A|Herbs & Butter=D3-03-15|HLA Integrated=B-02-08|House of Oceanus=D3-04-13A|Iburuj Network=B-04-01|IFZ Oil & Gas=C-05-01|IJF Traffic=C-05-02|Ilham Chenta=D2-03-02,D2-05-07|Intl Green Training Centre=A-02-10|Green Trends Cockpit=D1-05-07|Intl Learning Academy=D2-05-11|IPInfra=D3-06-05|iTherbs.com=A-04-01|iTools=A-02-09|IX Telecom=D1-04-09,D1-04-10,D1-05-10|Jin Gwan Sunkyo=C-02-01|Jolly Kidz Care Centre=E2-04-08|Jomsayheart Nutrition=D2-04-10|JZ Airways International=E3-05-09|KAG Advisory=D2-04-07|Kanda Beauty=D1-03-09|Kaysha=A-03-12|Kedai Mari=E3-05-07|Keeklr Talents=D1-05-03A|Kick Start Self Defense=E2-05-02|KiddoScience=A-04-07|Kinofit Yoga & Fitness=A-04-08|Klinik Cyberjaya=C-01-02|Klinik Pergigian Tamarind=C-01-07|Koperasi MKM=E1-05-03|Koperasi Proton=D2-05-12|Koperasi Impian Selangor=E2-04-06,E2-05-06|Koputra=E1-04-06,E1-04-07|Kuma Journals=D2-05-16|Kurechii=B-03-02|La Bright Kids=E1-04-03|Lashington=D2-03-08|Lawa Studio=D2-05-13A|Leap Academy=D2-04-03A|Little Master=E3-04-05|Lourve Cafe & Co=D3-03-10|Lume=E3-05-06|Lutuk Technologies=D3-04-13|Makdas=C-03-01|Mareka Interior Design=D3-05-10|Masturah Law Chamber=A-02-06|Matmemorex Group=E3-06-09|Mechanikos=B-04-03A,C-05-07|Mind Mechatronic=D3-05-07|MJA Brilliant=D3-05-05|MK Curtain=A-01-03A|Mobiz Consulting=D3-05-08|Moonkicks Gymnastic=D3-04-16|Mr DIY=L3M-02|Al Basha Palace=B-01-03|MTC Orec=D1-05-02,D3-05-13A|Muezza Travel=E3-06-10|Murni Discovery=A-01-10|My Medlife=D1-04-01|My Optometry=D2-03-06|My Trip Global=E2-05-03A|MyNews=D2-03-10|Myrz Empire=D3-05-03|Mysoft=E3-04-09|Next Studio=D2-05-13|NHI Veterinary=A-01-07|Noir=D3-05-02|One Day MPW Sanam=D3-04-08|Orient Academy=B-01-02,B-02-09,C-02-06|Orion Child Care=A-02-03|Orion Clinic=A-01-03|Orion Preschool=A-02-05|OWL Baby & Childcare=B-03-10|Padang Ijau=C-03-03A|Kocha Lala=D2-03-10A|Pastribella=D3-04-03|PB Network=E1-06-03|PCB Development=E3-06-11|PEERS Consult=D2-06-11|Pekan Ipoh=D2-04-11|People & Pixel=D3-06-06|Petra Kencana=E1-05-09|Pilates Collective=D2-04-16|Pinewater Qasia=D2-04-06|Plnt.co=B-03-03A|Polygon Properties=D1-04-02|Prides Tour=D1-04-08|Print Here=A-02-01|Pro Sport Taekwondo=E3-05-10|Ihana Garten=E1-04-05|PXP=E2-05-08|Pyjamas Party Concept=D1-04-03A|QDees=B-01-08,B-01-09|QKids=B-03-08|Radmik Solution=D1-05-09|Radzs Hair Studio=D1-03-05|RAMS Peopletech=B-03-05|RAMS Solutions=B-03-06,B-04-06|Remssol Group=B-04-05|Republic Urut=D3-06-02|Restoran Rajo Padang=B-03-03|RF Laiyon Interactive=B-05-01|Ribuan Mutiara Cekal=D2-06-13A|Ridge Biomed=C-02-07|Rifhan Teknologi=A-04-06|RIXS Technology=D3-05-12|RLDE=C-04-03|Roll Robotics=D1-04-05,D3-04-06|RP Design Illuminazione=A-02-08|RR Medical Group=C-03-03|RunCloud=D2-04-08,D2-04-09|S.I Protech=B-02-07|Sabrina Emporium=D3-04-07|San Francisco Coffee=D2-03-03|Sand Kitchen=B-03-07|Savoir Cafe=D2-05-02|Sek. Ren. Islam Baihaqi=C-02-03A,C-02-05|Senii Empire=A-04-09|Sepohon=A-04-05|Seri Spa=E3-04-01|Shangren Malaysia=E1-06-01,E1-06-02|SheFights=D2-05-06|Shisha Town=A-01-11|Shutterstudio=E1-05-01|Simple Box=D3-05-15|Space Up Design=E2-06-03|Spectre MD=D1-05-06|Stagetec Asia=B-04-08|Stealzone=D2-04-12|Storm Technical=C-04-07|Stratagile=D2-04-03|Studio Lawa=C-04-03A|Studylab Academy=B-02-06|Sukhothai Cuisine=A-03-07|Summer Balloon & Gifts=E2-05-05|SVG Worldwide=E3-06-05,E3-06-06,E3-06-07|Synermatic=E3-05-11|Syntx=E1-05-02|Tackle Classic=D1-03-03|Tangerine Picture=B-04-03|Team C Cut=E3-04-06|Terus Tumboh=D2-04-15|Texphere=C-04-08|Thai Moment=B-01-07|Thai Tomyam Maphraw=C-01-06|The Avenue=D2-05-01|The English Studio=B-04-02|The Glass Galore=E1-06-09|The Kitchen Club=D1-04-03|The Laser Centre=E3-04-07|Timering=D2-04-01|Tinka=E1-04-08|Tinklewave=A-02-07|Toast Maker=D1-03-06|The Hour=E2-04-01|TRAC Consulting=E1-05-08|Tujuan Gemilang=B-02-03|Unipin=A-04-03|Uniti Brick=E1-06-06|UR By Switch=D2-03-07|UX Solutions=E3-06-02|Vcyberiz=A-04-12,D1-05-08|Virtual Space Centre=D3-06-03|Virtuoso Ventures=D2-05-03A|Visiolab=C-04-01|Vortex Petro=A-01-08|Warung Geprek=D2-03-09|WD Glassbox=E3-04-11|We Rent Fashion=E1-06-07|Wonderbee=E3-06-01|X86 Network=E3-05-03|XPD Global=D2-05-15|Yang Li Guan Ren=B-03-09|Zans Pizza=A-03-10|Zen Alchemy Beautech=D3-04-01,D3-04-02|Zen Den Workspace=A-02-03A|Dapur Pramugari=GP1-03|Praise the Cut=GP1-03M|Antipodean Black=GP2-03|Kopi & Wrap=GP2-03M|Jamu Haus Cafe=GP2-04|The Botanist=GP3-03,GP3A-03M|Maybematcha=GP3-03M|Food Project=GP3-04|Arabesq=GP3A-03|Alfie Coffee=GP5-03|Wow Tea & Beautea=GP5-03M|Zuby=GP5-04|ZUS Coffee=D1-03-10|Ninety Six Cafe=E2-04-05|Rasa Lemak=GP6-03|Valentine Cafe=GP6-03M|Mixue=L3-K06|HWC Coffee=L3-K08|Hot & Roll=L3-K02|CAN Money Changer=L3M-K01|Dotty=L3M-K02"""
NAME = {}
for row in SHOPS.split("|"):
    n, lots = row.rsplit("=", 1)
    for l in lots.split(","): assert l not in NAME, l; NAME[l] = n
used = set()
# Working space is the sign's Level 4 drawing (south at the top). K turns it into map units, north-up.
S = 1000 / 710; H = round(1100 * S)
K = lambda p: [round((750 - p[0]) * S), round((1150 - p[1]) * S)]
flat = lambda ps: [c for p in ps for c in K(p)]
A, B, C, D, E, GREEN, GREY, YEL, SKY = 1, 3, 5, 0, 6, 2, 7, 8, 4
NUM = lambda n: ["01", "02", "03", "03A", "05", "06", "07", "08", "09", "10", "11", "12", "13", "13A", "15", "16", "17", "18"][n - 1]
def room(lot, pts, col, name=None):
    if name is None: name = NAME.get(lot, ""); used.add(lot)
    f = flat(pts); xs, ys = f[::2], f[1::2]
    return [name, min(xs), min(ys), max(xs) - min(xs), max(ys) - min(ys), col, f, lot]
def strip(a, b, c, d, lots, col):   # a->b is one long side, c->d the other; one unit per lot along it
    n = len(lots); L = lambda p, q, t: (p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t)
    return [room(l, [L(a, b, i / n), L(a, b, (i + 1) / n), L(c, d, (i + 1) / n), L(c, d, i / n)], col) for i, l in enumerate(lots)]
def lots(block, lv, a, b): return [f"{block}-{lv}-{NUM(i)}" for i in range(a, b + 1)]
def blockA(lv, only=None):
    out = []
    for i, x in enumerate([697, 664.500, 608, 575.500, 520, 487.500, 433, 400, 345, 312, 257, 224]):
        if only and i + 1 not in only: continue
        w = 32.5; p = [(x, 1038), (x, 1130), (x - w, 1130), (x - w, 1038)]
        if i == 11: p = [(x, 1038), (x, 1130), (190, 1130), (165, 1126), (157, 1098), (184, 1072), (191, 1038)]
        out.append(room(f"A-{lv}-{NUM(i + 1)}", p, A))
    return out
def side(block, lv, ys, col, only=None):
    out = []
    for i, (b, t) in enumerate(ys):
        if only and i + 1 not in only: continue
        p = [(170, b), (170, t), (75, t), (75, b)]
        if block == "B" and i == 0: p = [(170, 1026), (170, t), (75, t), (75, 1030), (98, 1060), (140, 1048), (146, 1026)]
        out.append(room(f"{block}-{lv}-{NUM(i + 1)}", p, col))
    return out
BY = [(1026, 996), (994, 963), (937, 907), (905, 874), (851, 822), (820, 788), (764, 733), (731, 701), (676, 645), (643, 613)]
CY = [(533, 503), (500, 470), (446, 415), (412, 381), (359, 327), (324, 293), (270, 240), (238, 205)]
def abc(lv, a=None, b=None, c=None): return blockA(lv, a) + side("B", lv, BY, B, b) + side("C", lv, CY, C, c)
def d1(lv): return strip((549, 891), (342, 891), (549, 960), (342, 960), lots("D1", lv, 1, 9), D) + [room(f"D1-{lv}-10", [(340, 912), (340, 952), (301, 987), (272, 957), (315, 912)], D)]
def d2(lv, top=16):
    o = [room(f"D2-{lv}-01", [(299, 873), (299, 903), (257, 943), (225, 914), (247, 897), (247, 873)], D)] + strip((319, 870), (319, 668), (247, 870), (247, 668), lots("D2", lv, 2, 10), D)
    return o + (d2top(lv) if top == 16 else [])
def d2top(lv): return strip((376, 668), (376, 534), (295, 668), (295, 534), lots("D2", lv, 11, 16), D)
def d3top(lv): return strip((517, 522), (532, 652), (600, 513), (613, 643), lots("D3", lv, 1, 6), D)
def d3low(lv): return strip((560, 655), (585, 897), (635, 642), (663, 885), lots("D3", lv, 7, 17), D) + [room(f"D3-{lv}-18", [(578, 924), (661, 914), (667, 955), (583, 963)], D)]
def eb(lv, tails):
    o = strip((327, 535), (327, 352), (245, 535), (245, 352), lots("E1", lv, 1, 8), E)
    o.append(room(f"E1-{lv}-09", [(300, 352), (245, 352), (245, 335), (221, 314), (247, 283), (296, 327)] if tails else [(308, 352), (245, 352), (245, 296), (258, 302), (308, 345)], E))
    o.append(room(f"E2-{lv}-01", [(328, 262), (335, 332), (311, 322), (264, 276), (290, 248), (312, 264)] if tails else [(328, 262), (335, 330), (322, 326), (281, 268)], E))
    o += strip((328, 262), (486, 243), (337, 340), (494, 323), lots("E2", lv, 2, 8), E)
    o.append(room(f"E3-{lv}-01", [(515, 240), (594, 231), (598, 263), (550, 268), (550, 274), (518, 277)], E))
    return o + strip((518, 297), (544, 513), (600, 290), (625, 510), lots("E3", lv, 2, 11), E)
UK = lambda x, y: (750 - x / S, 1150 - y / S)   # map units back to the sign
SUITES = room("", [UK(944, 1378), UK(548, 1424), UK(552, 1482), UK(948, 1440)], GREY, "Tamarind Suites")   # kept under the building, where satellite shows it
BASE = flat([(65, 107), (430, 67), (470, 115), (555, 112), (560, 143), (630, 140), (628, 180), (606, 228), (674, 955), (730, 1018), (732, 1132), (190, 1134), (152, 1128), (140, 1064), (96, 1064), (70, 1034), (70, 200)])
WALK, COURT, VOID, PARK = 0, 1, 2, 3
SPINE = [[WALK, flat([(168, 205), (184, 205), (184, 1024), (732, 1022), (732, 1039), (186, 1039), (168, 1030)]), ""]]
HULL = [WALK, flat([(262, 262), (598, 230), (627, 512), (668, 915), (340, 915), (299, 900), (247, 873), (247, 300)]), ""]
def m(fx, fy): return lambda *ps: [(fx(x), fy(y)) for x, y in ps]
M1 = m(lambda x: (x - 57) * .986 + 73, lambda y: (y - 245) * .96 + 205); M2 = m(lambda x: x - 105, lambda y: (y - 112) * .942 + 107)
M3 = m(lambda x: x - 97, lambda y: y * .973 - 24); MM = m(lambda x: x + 5, lambda y: (y - 108) * .9706 + 107)
M5 = m(lambda x: x * 1.01 + 19, lambda y: y * .975 + 20); M6 = m(lambda x: x - 20, lambda y: y * .975 + 2); M4 = m(lambda x: x, lambda y: y)
def pins(M, lift, esc=(), trav=(), doors=True):
    o = [["lift", *K(p), "Lift"] for p in M(*lift)] + [["stairs", *K(p), "Escalator"] for p in M(*esc)] + [["stairs", *K(p), "Travelator"] for p in M(*trav)]
    return o + ([["exit", *K((712, 1100)), "Entrance A"], ["exit", *K((120, 573)), "Entrance B"], ["exit", *K((345, 88)), "Entrance C"]] if doors else [])
P = lambda t="Car park": [PARK, BASE, t]
grocer = M3((283, 367), (367, 367), (367, 408), (640, 396), (643, 422), (690, 420), (693, 446), (735, 444), (742, 552), (700, 557), (700, 575), (612, 586), (608, 568), (283, 556))
food = M3((281, 558), (364, 558), (364, 618), (333, 618), (333, 673), (278, 673))
fud = [food[0], food[1], food[2], (food[0][0], food[2][1])], [(food[0][0], food[2][1]), food[3], food[4], food[5]]
levels = [
    {"name": "1", "base": BASE, "flats": [P()] + SPINE, "rooms": abc("01"), "pins": pins(M1, [(175, 275), (544, 316), (174, 685), (188, 1078), (663, 1080), (611, 970)], [(83, 427), (83, 834), (434, 781), (98, 1128), (425, 1160)])},
    {"name": "2", "base": BASE, "flats": [P()] + SPINE, "rooms": abc("02") + [SUITES], "pins": pins(M2, [(292, 250), (669, 315), (297, 692), (306, 1067), (769, 1070), (724, 965)], [(208, 405), (212, 826), (567, 775), (259, 1113), (549, 1147)], [(426, 606)])},
    {"name": "3", "base": BASE, "flats": [P("")] + SPINE + [[WALK, flat(M3((320, 665), (715, 642), (755, 665), (780, 990), (765, 1010), (400, 1016), (398, 1038), (370, 1038), (320, 990))), ""], [WALK, flat(M3((364, 556), (608, 568), (742, 555), (745, 570), (718, 602), (480, 628), (364, 630), (364, 692), (275, 692), (275, 640))), ""], [COURT, flat(M3((443, 735), (637, 725), (653, 913), (440, 915))), "North Court"]],
     "rooms": abc("03") + d1("03") + d2("03", 10) + [room("D2-03-10A", M3((365, 668), (430, 668), (430, 703), (365, 703)), D)] + d3low("03") + [room("L3-01", grocer, GREEN, "Village Grocer"), room("L3-02", fud[0], SKY, "Tama Food Court"), room("L3-03", fud[1], SKY, "Wallace Chicken"), SUITES],
     "pins": pins(M3, [(307, 255), (680, 310), (298, 700), (300, 1055), (760, 1053), (700, 962)], [(525, 587), (560, 763), (254, 1100)], [(431, 604)])},
    {"name": "3M", "base": BASE, "flats": [P(), [WALK, flat(MM((210, 545), (365, 500), (450, 500), (455, 543), (600, 530), (640, 495), (630, 357), (560, 366), (487, 370), (650, 350), (650, 518), (608, 522), (608, 545), (293, 576), (218, 576))), ""]],
     "rooms": [room("L3M-04", MM((155, 265), (470, 227), (487, 370), (435, 375), (447, 500), (365, 502), (350, 545), (238, 547), (232, 317), (155, 313)), SKY), room("L3M-3A, 3B, 3C", MM((437, 376), (470, 375), (525, 385), (500, 460), (502, 540), (455, 543)), E, "Eco Shop, Signature Kitchen, Big Ben"), room("L3M-02", MM((527, 380), (550, 376), (570, 388), (567, 535), (502, 540), (500, 460)), E), room("L3M-01", MM((570, 388), (600, 390), (605, 412), (632, 410), (640, 495), (605, 515), (602, 530), (567, 535)), E), SUITES],
     "pins": pins(MM, [(170, 218), (562, 272)], [(403, 526)])},
    {"name": "4", "base": BASE, "flats": SPINE + [HULL, [COURT, flat([(341, 357), (513, 341), (529, 500), (487, 505), (487, 523), (378, 528), (376, 510), (344, 512)]), "South Court"], [COURT, flat([(388, 548), (507, 540), (515, 642), (392, 652)]), "Hyprground Pickleball"], [VOID, flat([(400, 697), (455, 712), (525, 708), (545, 740), (547, 800), (510, 845), (440, 860), (400, 838), (350, 815), (347, 780), (355, 735)]), ""]],
     "rooms": abc("04") + d1("04") + d2("04") + d3top("04") + d3low("04") + eb("04", False) + [room("Glassbox", [(416, 392), (474, 386), (476, 410), (455, 413), (468, 497), (428, 498)], YEL, "Glassbox"), SUITES],
     "pins": pins(M4, [(200, 219), (204, 635), (213, 1004), (679, 1000), (606, 908), (578, 280)], [(400, 480), (409, 538), (512, 683)])},
    {"name": "5", "base": BASE, "flats": SPINE + [HULL, [VOID, flat(M5((368, 525), (486, 520), (497, 690), (527, 690), (548, 880), (320, 872), (310, 690), (368, 685))), ""], [VOID, flat(M5((322, 350), (382, 343), (393, 517), (322, 517))), ""], [VOID, flat(M5((395, 342), (497, 331), (510, 495), (463, 510), (455, 377), (397, 378))), ""]],
     "rooms": abc("05", {1, 2, 11, 12}, {1, 2, 9, 10}, {1, 2, 7, 8}) + d1("05") + d2("05") + d3top("05") + d3low("05") + eb("05", True) + [SUITES],
     "pins": pins(M5, [(185, 208), (181, 630), (190, 1005), (658, 1007), (585, 908), (563, 268)], [(422, 482), (502, 681)])},
    {"name": "6", "base": BASE, "flats": [[WALK, flat(M6((325, 330), (565, 288), (600, 285), (632, 540), (640, 910), (700, 905), (703, 928), (640, 935), (640, 975), (620, 975), (585, 938), (585, 912), (345, 912), (340, 550), (330, 550))), ""], [VOID, flat(M6((388, 558), (555, 547), (570, 680), (615, 885), (360, 885), (364, 705), (395, 705))), ""], [VOID, [312, 915, 580, 908, 576, 1118, 345, 1130], ""]],   # the South Court is open to the sky in the satellite view
     "rooms": d2top("06") + d3top("06") + eb("06", True) + [SUITES], "pins": pins(M6, [(583, 290), (632, 921)], [(471, 524)], doors=False)},
]
TAG = {"A": (440, 1084), "B": (122, 800), "C": (122, 380), "D": (283, 760), "D ": (612, 760), "E": (286, 440), "E ": (580, 400)}
for l in levels:
    l["h"] = H; have = {re.match(r"[A-E]", r[7]).group() for r in l["rooms"] if re.match(r"[A-E]\d?-", r[7])}
    l["tags"] = [["Block " + t.strip(), *K((TAG[t][0], 600) if l["name"] == "6" and t[0] == "D" else TAG[t])] for t in TAG if t.strip() in have]
    if l["name"] == "3": l["tags"].append(["Car park", *K((400, 235))])
# ---------- traced from satellite and the architects' section drawing (map units, north-up) ----------
# garden pavilions in the North Court (the round thatched roofs) and the kiosks; which cafe is in which pavilion follows Google's pins, so it can be off by a few metres
import math
# seven of them: middles checked against an aerial photo and Google's satellite view (Dec 2026)
PAV = {"GP1": (302, 573, 20), "GPW": (312, 506, 20), "GP2": (358, 462, 20), "GP3": (444, 474, 20), "GP3A": (425, 405, 20), "GP5": (486, 514, 20), "GP6": (490, 576, 20)}
# the seventh has no lot on the sign; the name is Google's pin
NAME.update({"GPW-03": "Haji & Umrah Shop"})
def raw(name, lot, pts, col):
    used.add(lot); f = [round(c) for q in pts for c in q]; return [name, min(f[::2]), min(f[1::2]), max(f[::2]) - min(f[::2]), max(f[1::2]) - min(f[1::2]), col, f, lot]
for l in levels:
    for g, (x, y, q) in PAV.items():
        lot = f"{g}-0{l['name']}"
        if lot in NAME: l["rooms"].append(raw(NAME[lot], lot, [(x + q * math.cos(a * math.pi / 4 + .39), y + q * math.sin(a * math.pi / 4 + .39)) for a in range(8)], YEL))
KIOSK = {"L3-K06": (474, 382), "L3-K08": (317, 664), "L3-K02": (524, 664), "L3M-K01": (300, 842), "L3M-K02": (463, 858)}
for lot, (x, y) in KIOSK.items():
    levels[2 if lot.startswith("L3-") else 3]["rooms"].append(raw(NAME[lot], lot, [(x - 11, y - 7), (x + 11, y - 7), (x + 11, y + 7), (x - 11, y + 7)], YEL))
n1 = lambda px, py: (round(426 + (px - 697) * .434), round(538 + (py - 432) * .434)); n2 = lambda px, py: (round(403 + (px - 697) * .434), round(1051 + (py - 432) * .434))
NT = [n1(*q) for q in [(400, 180), (520, 175), (600, 190), (780, 110), (880, 100), (905, 175), (850, 250), (935, 250), (700, 335), (620, 380), (470, 380), (560, 430), (645, 450), (715, 420), (760, 400), (745, 490), (680, 530), (570, 575), (490, 560), (410, 580), (350, 590), (350, 330), (385, 380), (925, 440), (940, 540), (880, 580), (800, 585), (955, 340), (770, 190), (450, 260), (620, 560), (520, 500)]]
ST = [n2(*q) for q in [(425, 350), (445, 420), (395, 470), (485, 480), (520, 575), (430, 570), (545, 350), (530, 440), (835, 190), (900, 150), (955, 200), (1010, 250), (880, 270), (850, 375), (940, 340), (1060, 330), (1075, 430), (1030, 500), (860, 540), (940, 560), (1000, 600), (700, 530), (650, 570), (780, 570), (455, 650), (830, 480), (470, 250), (500, 180)]]
size = lambda i: 11 + (i * 7) % 8
def open_sky(x, y, a, m=7):   # a tree under a walkway can't be right, so only keep the ones with sky above
    ins = lambda x, y: sum((a[i + 1] > y) != (a[i - 1] > y) and x < (a[i - 2] - a[i]) * (y - a[i + 1]) / (a[i - 1] - a[i + 1]) + a[i] for i in range(0, len(a), 2)) % 2
    return all(ins(x + dx, y + dy) for dx, dy in [(-m, 0), (m, 0), (0, -m), (0, m)]) and all(math.hypot(x - q[0], y - q[1]) > q[2] + 5 for q in PAV.values())
GARDEN = next(f[1] for f in levels[4]["flats"] if f[0] == VOID)
# the garden is wider than the sign draws it: this is the opening in the aerial photo
GARDEN[:] = [252, 390, 574, 386, 586, 640, 478, 640, 470, 625, 276, 625]
NT += [(357, 543), (420, 590), (443, 555), (343, 421), (540, 428), (290, 440), (525, 610), (390, 560), (270, 400), (470, 440)]
NT = [t for t in NT if open_sky(*t, GARDEN)]
TREES = [[], [], [[x, y, size(i)] for i, (x, y) in enumerate(NT)], [], [[x, y, size(i + 3)] for i, (x, y) in enumerate(ST)], [], []]
# escalators: middle x, y, the way they climb (0 east, 90 south, 180 west), from level, to level, kind
ESC = [[415, 594, 0, 0, 1, "e"], [415, 612, 180, 1, 2, "e"], [484, 846, 0, 2, 3, "e"], [484, 862, 180, 3, 4, "e"], [430, 882, 0, 4, 5, "e"], [430, 898, 180, 5, 6, "e"], [315, 656, 90, 4, 5, "e"], [566, 828, 180, 1, 2, "t"], [872, 146, 45, 0, 1, "e"], [860, 158, 225, 1, 2, "e"], [900, 531, 180, 0, 1, "e"], [900, 1084, 180, 0, 1, "e"], [430, 92, 90, 0, 1, "e"]]
Q = lambda *ps: [K(p) for p in ps]
rooms_ = lambda i, pre: [q for q in levels[i]["rooms"] if len(q) > 7 and q[7].startswith(pre)]
F = lambda ps: flat(ps)
HOLE = lambda i: [f[1] for f in levels[i]["flats"] if f[0] == VOID]
# ---------- the streets around it, traced from OpenStreetMap (© OpenStreetMap contributors, ODbL) ----------
# points are pixels of the zoom 18 map centred on 2.9196, 101.6366, where one pixel is .685 m
O = lambda *ps: [c for x, y in ps for c in (round(513 + ((x - 697) * .685 + 1.1) / .192), round(763 + ((y - 456) * .685 + 38.7) / .192))]
def curve(*ps, step=9):   # a smooth line through the points
    out = []; P = [ps[0], *ps, ps[-1]]
    for i in range(1, len(P) - 2):
        a, b, c, d = P[i - 1:i + 3]; n = max(1, round(math.dist(b, c) / step))
        for k in range(n):
            t = k / n; out.append(tuple(.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3) for j in (0, 1)))
    return O(*out, ps[-1])
RING = [(584 + 33 * math.cos(-a * math.pi / 12), 669 + 33 * math.sin(-a * math.pi / 12)) for a in range(25)]
LOOP = [(566, 173), (680, 172), (780, 172), (812, 180), (827, 204), (829, 330), (830, 470), (830, 588), (812, 611), (730, 619), (640, 627), (606, 612), (590, 596)]
# name, width in metres, lanes, 1 if one way, line
ROADS = [["Persiaran Multimedia", 10.5, 3, 1, curve((150, 206), (240, 182), (330, 158), (420, 141), (522, 128), (620, 126), (765, 122), (862, 118), (955, 105), (1108, 68), (1260, 30))],
         ["Persiaran Multimedia", 10.5, 3, 1, curve((1264, 46), (1121, 84), (965, 124), (862, 139), (784, 144), (650, 147), (571, 149), (447, 159), (330, 184), (240, 208), (155, 230))],
         ["Persiaran Bestari", 10.5, 3, 1, curve((985, 930), (945, 840), (903, 740), (877, 632), (865, 520), (863, 380), (862, 244), (862, 147), (862, 60), (862, 0))],
         ["Persiaran Bestari", 10.5, 3, 1, curve((879, 0), (879, 60), (879, 147), (880, 244), (881, 380), (884, 480), (895, 590), (917, 700), (960, 800), (1012, 915))],
         ["", 6, 1, 1, curve((882, 262), (893, 310), (898, 365), (898, 440), (902, 520), (912, 600), (922, 660))],
         ["", 5.5, 1, 1, curve((790, 146), (822, 154), (845, 176), (858, 212))], ["", 5.5, 1, 1, curve((948, 128), (912, 152), (890, 182), (882, 216))],
         ["", 5.5, 1, 1, curve((820, 119), (842, 106), (856, 84), (861, 58))], ["", 5.5, 1, 1, curve((880, 58), (890, 84), (910, 102), (944, 107))],
         ["", 9, 2, 0, curve((587, 20), (587, 60), (583, 122))], ["Tamarind Bldg Rd", 6, 2, 0, curve((542, 152), (551, 230), (562, 340), (573, 460), (583, 545), (590, 596))],
         ["Tamarind Bldg Rd", 7, 2, 0, curve(*LOOP)], ["", 7, 2, 0, curve((830, 414), (858, 414))], ["", 8, 2, 1, curve(*RING)],
         ["", 9, 2, 0, curve((616, 661), (700, 655), (800, 643), (840, 632), (872, 612))], ["", 6, 2, 0, curve((708, 621), (711, 652))],
         ["Persiaran Sepang", 8, 2, 1, curve((205, 250), (240, 335), (278, 425), (300, 505), (325, 605), (342, 700), (347, 780), (352, 920))],
         ["Persiaran Sepang", 8, 2, 1, curve((332, 920), (325, 790), (320, 680), (305, 590), (283, 498), (260, 432), (222, 345), (188, 262))],
         ["Jalan Fauna 1", 9, 2, 0, curve((1375, 330), (1325, 420), (1292, 520), (1258, 620), (1222, 735), (1180, 800), (1090, 868))],
         ["", 5, 1, 0, curve((882, 274), (985, 274))], ["", 5, 1, 0, curve((898, 361), (960, 361), (984, 354), (987, 300), (987, 215), (978, 204), (936, 204), (930, 215), (930, 361))],
         ["", 5, 1, 0, curve((905, 565), (1000, 565), (1026, 560), (1029, 522), (1060, 517), (1130, 526), (1205, 540), (1248, 552), (1282, 556))]]
rect = lambda x0, y0, x1, y1: O((x0, y0), (x1, y0), (x1, y1), (x0, y1))
def turned(cx, cy, w, h, deg): c, z = math.cos(math.radians(deg)), math.sin(math.radians(deg)); return O(*[(cx + a * w / 2 * c - b * h / 2 * z, cy + a * w / 2 * z + b * h / 2 * c) for a, b in [(-1, -1), (1, -1), (1, 1), (-1, 1)]])
# outline, height in metres (judged from the pictures), 1 for a tiled roof, name
NEAR = [[rect(938, 207, 980, 272), 15, 0, "Nadayu 99"], [rect(938, 280, 977, 357), 15, 0, "Nadayu 99"], [rect(977, 177, 998, 197), 5, 0, ""],
        [rect(973, 394, 1062, 414), 12, 1, "SK Cyberjaya"], [rect(973, 415, 991, 459), 12, 1, ""], [rect(1036, 415, 1062, 445), 12, 1, ""], [rect(975, 446, 1062, 468), 12, 1, ""], [rect(988, 484, 1066, 514), 9, 1, ""], [rect(932, 413, 952, 452), 5, 1, ""],
        [turned(1187, 410, 66, 17, 14), 13, 1, "SMK Cyberjaya"], [turned(1170, 488, 80, 17, 14), 13, 1, ""], [turned(1136, 447, 17, 74, 14), 13, 1, ""], [turned(1208, 453, 17, 74, 14), 13, 1, ""], [turned(1237, 425, 40, 18, 14), 13, 1, ""], [turned(1228, 482, 34, 18, 14), 13, 1, ""],
        [rect(1056, 550, 1116, 596), 8, 1, "Surau Al-Falah"], [turned(1024, 612, 52, 36, 12), 7, 1, ""], [turned(1116, 628, 46, 50, 12), 7, 1, ""], [turned(1134, 713, 48, 66, 14), 12, 1, "Hall"],
        [rect(353, -12, 463, 62), 18, 0, "Gem In Mall"], [rect(683, 20, 803, 82), 8, 1, ""], [rect(953, -40, 1003, 18), 48, 0, "Cyberia"], [rect(1013, -92, 1073, -42), 48, 0, "Cyberia"],
        [turned(140, 645, 72, 26, -31), 8, 1, "Ceria Residence"], [turned(210, 662, 118, 26, -36), 8, 1, ""], [turned(232, 738, 100, 26, -36), 8, 1, ""], [turned(172, 482, 48, 34, -36), 9, 0, "Autoville"], [turned(118, 512, 40, 34, -36), 9, 0, ""], [turned(66, 546, 40, 34, -36), 9, 0, ""]]
CITY = {"roads": ROADS, "near": NEAR, "pave": O(*LOOP, (577, 480), (562, 340), (556, 230)),
        # 0 sports pitch, 1 bare soil, 2 school yard
        "land": [[O((905, 388), (1288, 390), (1262, 560), (1200, 720), (1127, 805), (1010, 860), (930, 670), (905, 560)), 2], [O((931, 672), (1072, 623), (1127, 805), (1010, 860)), 0], [O((953, 607), (980, 598), (993, 640), (965, 649)), 0], [O((478, 176), (524, 171), (566, 560), (520, 566)), 1], [O((625, 690), (850, 660), (905, 800), (800, 850), (640, 860)), 1]],
        "woods": [O((318, 212), (470, 180), (520, 566), (560, 600), (530, 660), (560, 720), (600, 880), (372, 880), (362, 700), (340, 580), (300, 440)), O((915, 700), (930, 700), (1000, 870), (990, 870)), O((1010, 160), (1250, 100), (1290, 300), (1250, 370), (1010, 370))],
        "lights": O((871, 129)), "stops": O((687, 163), (912, 501))}
# the ring road between the blocks: [level, width in metres, line]
# the first one runs on under cover, past the front of Village Grocer, as the photos show
LANES = [[2, 6, O((738, 241), (572, 244), (577, 300), (588, 395)) [:-2] + [146, 744, 166, 786, 196, 802, 652, 802]], [2, 6, O((750, 252), (760, 290)) + [744, 690]], [4, 6, O((761, 440), (757, 543), (608, 555), (597, 500), (589, 430))]]
real = {"lanes": LANES, "city": CITY, "elev": [0, 4.6, 9.2, 12.4, 15.4, 19.1, 22.700], "top": 26.2,
  # floors: level -> [outline, holes, material]
  "floors": [[[BASE, [], "park"]], [[BASE, [], "park"]], [[BASE, [], "road"]],
             [[F([(186, 130), (600, 150), (628, 180), (606, 228), (642, 533), (186, 533)]), [], "park"], [[283, 832, 575, 832, 575, 871, 283, 871], [], "walk"]],   # the second piece is the landing the escalators reach
             [[F([(186, 130), (628, 180), (606, 228), (648, 668), (186, 668)]), [], "road"], [HULL[1], HOLE(4), "walk"], [SPINE[0][1], [], "walk"]],
             [[HULL[1], HOLE(5), "walk"], [SPINE[0][1], [], "walk"]], [[levels[6]["flats"][0][1], HOLE(6), "walk"]]],
  # tiled roofs: inner edge a->b, outer edge c->d, height of the floor above which they sit
  "roofs": [[Q((549, 891), (342, 891), (549, 960), (342, 960)), 22.700], [Q((319, 870), (319, 668), (247, 870), (247, 668)), 22.700], [Q((376, 668), (376, 534), (295, 668), (295, 534)), 26.2], [Q((517, 522), (532, 652), (600, 513), (613, 643)), 26.2], [Q((560, 655), (585, 897), (635, 642), (663, 885)), 22.700], [Q((327, 535), (327, 352), (245, 535), (245, 352)), 26.2], [Q((328, 262), (486, 243), (337, 340), (494, 323))[2:] + Q((328, 262), (486, 243)), 26.2], [Q((518, 297), (544, 513), (600, 290), (625, 510)), 26.2]],
  "caps": [[r[6], h] for i, pre, h in [(5, "D1-05-10", 22.700), (5, "D2-05-01", 22.700), (5, "D3-05-18", 22.700), (6, "E1-06-09", 26.2), (6, "E2-06-01", 26.2), (6, "E3-06-01", 26.2)] for r in rooms_(i, pre)],
  "canopy": [[290, 640], [494, 626], [493, 893], [322, 905]], "glassbox": [[386, 918], [470, 918], [470, 1067], [386, 1067]],
  "towers": [[Q((250, 87), (437, 66), (442, 146), (258, 166)), 24], [Q((65, 107), (243, 88), (251, 167), (74, 186)), 36]],
  "esc": ESC, "trees": TREES, "pav": [[*v, max(i for i, l in enumerate(levels) if any(q[7:] == [f"{g}-0{l['name']}"] for q in l["rooms"]))] for g, v in PAV.items()]}
# ---------- newer than the sign: shops as Google Maps lists them (Dec 2026) ----------
def rename(lot, new):
    q = [q for l in levels for q in l["rooms"] if len(q) > 7 and q[7] == lot]; assert len(q) == 1, lot; q[0][0] = new
rename("D3-03-10", "Focus Point"); rename("D3-04-15", "Bored."); rename("GP2-04", "JAAD Cafe"); rename("GP2-03", "Origin Blend")
def lot(lv, name, code, f, col): levels[lv]["rooms"].append([name, min(f[::2]), min(f[1::2]), max(f[::2]) - min(f[::2]), max(f[1::2]) - min(f[1::2]), col, f, code])
# Luckin and Watsons share Village Grocer's lot; the size of each is my guess, the spot is Google's pin
g = next(q for q in levels[2]["rooms"] if q[7] == "L3-01"); assert g[6][:6] == [794, 1151, 676, 1151, 676, 1094] and g[6][-4:] == [337, 875, 794, 892]
g[6] = [794, 1040, 676, 1040] + g[6][4:-2] + [345, 875, 345, 928, 425, 928, 425, 878, 794, 892]; g[4] = 1111 - 850
lot(2, "Luckin Coffee", "L3-01A", [345, 875, 425, 878, 425, 928, 345, 928], YEL); lot(2, "Watsons", "L3-G06", [676, 1040, 794, 1040, 794, 1151, 676, 1151], GREEN)
lot(3, "Celsius Coffee", "K-05", [334, 835, 370, 835, 370, 855, 334, 855], YEL)
# the four pickleball courts on Level 4, laid out as on the venue's own plan: middle, turn, half width and depth in metres, then each court's middle and turn
real["courts"] = {"l": 4, "x": 422, "y": 781, "a": -.0655, "w": 16.1, "d": 13.7, "at": [[-7.3, 6.7, 0, "1"], [-7.3, -1.5, 0, "2"], [-7.3, -9.7, 0, "3"], [8.6, -5, 1, "Lounge"]]}
# the tree houses are joined by raised decks, with open steps up from the garden; which way the decks run is my guess
DK = lambda *p: [list(p), [], "deck"]
real["floors"][3] += [DK(374, 504, 372, 486, 380, 480, 384, 452, 396, 447, 372, 414, 381, 401, 402, 420, 412, 434, 417, 452, 415, 466, 414, 504),
                      DK(376, 488, 376, 504, 346, 524, 332, 546, 325, 555, 314, 549, 317, 536, 334, 514, 340, 500), DK(412, 488, 412, 504, 438, 514, 450, 536, 464, 562, 474, 554, 463, 531, 459, 511, 444, 503, 424, 494)]
real["floors"][4] += [DK(250, 455, 334, 455, 334, 470, 250, 470), DK(468, 469, 592, 469, 592, 485, 468, 485)]
# s: open steps, h: the hedge-lined steps from the garden to the Centre Court
real["esc"] += [[373, 404, 41, 2, 3, "s"], [452, 604, 90, 2, 4, "h"]]
real["parked"] = [[2, x, 825, 0] for x in range(212, 452, 27) if abs(x - 320) > 14] + [[2, x, 778, 180] for x in range(520, 640, 27)]
real["cross"] = [[2, 320, 786, 320, 818]]
real["bare"] = [444, 474]   # the one tree house with nothing growing on it
# short stretches of walkway the sign shows but my tracing missed, so nobody's door opens onto nothing
AP = lambda x0, y0, x1, y1: [[x0, y0, x1, y0, x1, y1, x0, y1], [], "walk"]
for lv in (4, 5): real["floors"][lv].append(AP(117, 312, 252, 342))
# Tamarind Suites, from satellite: blocks along one line, [from, to, back, front, bottom, top (metres), kind 0 pale 1 dark, folded top]
real["suites"] = {"o": [217, 1459], "a": -.1147, "blocks": [[0, 480, -112, -55, 22, 46.8, 0, 0], [25, 305, -108, -62, 49.6, 105.4, 0, 1], [40, 290, -62, -40, 22, 117.8, 1, 0], [25, 305, -40, 0, 22, 105.4, 0, 1],
  [334, 730, 22, 60, 22, 80, 1, 0], [328, 440, 14, 72, 22, 81, 0, 1], [452, 478, 14, 72, 22, 81, 0, 1], [490, 628, 14, 72, 22, 81, 0, 1], [640, 665, 14, 72, 22, 81, 0, 1], [677, 735, 14, 72, 22, 81, 0, 1], [490, 735, -45, 14, 22, 81, 0, 1]],
  "plaza": [350, 1440, 417, 1439, 438, 1524, 354, 1524], "sign": [417, 1603, -.06]}
real["floors"][3].append(AP(788, 1262, 832, 1350))
real["floors"][6] += [AP(495, 640, 530, 870), AP(600, 1118, 641, 1166), AP(222, 1200, 334, 1246)]
gone = sorted(set(NAME) - used)
print("rooms", [len(l["rooms"]) for l in levels], "named", sum(1 for l in levels for r in l["rooms"] if r[0]), "not on the sign:", gone)
place = {"real": real, "id": "tamarind-square", "name": "Tamarind Square", "m": 192, "geo": {"lat": 2.91995, "lon": 101.63659, "x": K((386, 608))[0], "y": K((386, 608))[1]}, "levels": levels}
out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "games", "tamarind.js")
open(out, "w").write("// Tamarind Square, Cyberjaya. Made by tools/tamarind_map.py: edit that and run it again instead of changing this file.\n(window.DREX_PLACES = window.DREX_PLACES || []).unshift(" + json.dumps(place, ensure_ascii=False, separators=(",", ":")) + ");\n")
print(os.path.getsize(out), "bytes")
