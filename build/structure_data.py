# -*- coding: utf-8 -*-
"""구조 분해 페이지의 자료. 좌표는 600×900 그림에서 눈으로 짚은 위치이고, 비율과 각도는 이 좌표로 계산한다."""
import math
def D(a, b): return math.hypot(a[0]-b[0], a[1]-b[1])
def tilt(a, b):
    t = math.degrees(math.atan2(b[1]-a[1], b[0]-a[0])); return "거의 수평" if abs(t) < 1.5 else f"{abs(t):.0f}°, 화면 {'오른쪽' if t > 0 else '왼쪽'}이 낮음"
HARU = "Haru, an adult woman in her twenties, long straight pink hair with navy streaks, one thick navy streak down the center of the bangs, two round hair buns, blue eyes"
SIA = "Sia, an adult woman in her twenties, long straight jet-black hair, gray eyes, small silver drop earrings"
MOA = "Moa, an adult woman in her twenties, long wavy ash-beige hair, white frilled headband, white ribbon over her LEFT ear (viewer's right), amber eyes"
DOC = "the Professor, an adult man in his thirties, spiky charcoal hair with a white streak at the front, very thick black eyebrows, teal rectangular glasses"
TEA = "the Art Teacher, an adult woman in her late thirties, chin-length dark navy bob, a small yellow pencil-shaped hairpin on the viewer's right, calm narrow eyes"
def P(c,*d,w=5): return [("path",q,c,w) for q in d]
def L(c,*p,w=3): return [("line",list(q),c,w) for q in p]
def dots(c,r,*p): return [("dot",q,c,r) for q in p]
def cir(cx,cy,r,c="T"): return P(c,f"M{cx-r},{cy} a{r},{r} 0 1,0 {2*r},0 a{r},{r} 0 1,0 {-2*r},0")
def ew(p): return max(x for x,_ in p)-min(x for x,_ in p)
def eh(p): return max(y for _,y in p)-min(y for _,y in p)
def face_o(cx,top,eye,hw,chin,cc=None):
    k=cx if cc is None else cc
    return P("out",f"M{cx},{top} C{cx-hw*.8:g},{top} {cx-hw-8},{eye-90} {cx-hw},{eye} C{cx-hw+3},{eye+(chin-eye)*.5:g} {k-hw*.6:g},{chin-28} {k},{chin} C{k+hw*.6:g},{chin-28} {cx+hw-3},{eye+(chin-eye)*.5:g} {cx+hw},{eye} C{cx+hw+8},{eye-90} {cx+hw*.8:g},{top} {cx},{top}Z",w=3)
FT="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 자리는 자동 추출이 아니라 그림을 보고 직접 짚었습니다."
APR=", wearing a black dress with a white frilled apron and a gray bow";HOOD=", wearing a lavender hoodie and a white lab coat";CARD=", wearing a camel cardigan over a white blouse with a plaid bow"
def wig(who,style,eyes): return who.split(", an adult")[0]+", an adult woman in her twenties; HAIRSTYLE CHANGE (a wig, ignore the hairstyle of the reference): "+style+"; "+eyes+" eyes"
def hx(*ps): return [("poly",p,"eye",.16) for p in ps]
def br(a,b): return f"{abs(math.degrees(math.atan2(b[1]-a[1],b[0]-a[0]))):.0f}°"
CLOSE="Framing: close-up portrait, the head fills most of the picture, cropped at the upper chest; not a full-body picture."
UP="Framing: upper body from the top of the head to the waist, the figure fills the picture; not a full-body picture."
FULL="Framing: full body, head to toe inside the frame, front view."
FACE_EN="It is a facial expression map: red lines = eyebrows, blue shapes = eyes with filled blue irises, orange shape = mouth, golden dots = sweat drops, golden lines = tears, magenta lines = symbols such as blush, gloom or trembling, golden arrow = gaze direction, green = glasses, yellow = the character's right arm and hand, red limb with dots = left arm and hand, teal = face center and eye level, gray = outlines."

def pol(c,o,*ps): return [("poly",list(p),c,o) for p in ps]
def tube(a,b,r1,r2,c):
    t=math.atan2(b[1]-a[1],b[0]-a[0])+math.pi/2; x,y=math.cos(t),math.sin(t)
    return [("poly",[(a[0]+x*r1,a[1]+y*r1),(b[0]+x*r2,b[1]+y*r2),(b[0]-x*r2,b[1]-y*r2),(a[0]-x*r1,a[1]-y*r1)],c,.16)]
def ov(cx,cy,rx,ry,c,w=5): return P(c,f"M{cx-rx},{cy} a{rx},{ry} 0 1,0 {2*rx},0 a{rx},{ry} 0 1,0 {-2*rx},0",w=w)
def ar(a,b): return [("line",[a,b],"sun",7,"",True)]
CREDIT="구조 분해 방식은 18편 포즈 구조도에서 이어졌습니다. 자리는 그림을 보고 직접 짚었습니다."

META = dict(repo="drawing_lab_11", series="구조 먼저 그리기 연구실 11 · 캐릭터 디자인편", short="캐릭터 디자인편", h1="구조 분해 — 완성된 의상에서 디자인을 꺼낸다",
 desc="완성된 의상 6벌을 큰 덩어리, 튀어나온 곳, 색의 비율로 나누고, 그 구조를 다른 인물에게 입혀 봅니다.",
 lead="좋은 디자인은 검게 칠해도 누구인지 보입니다. 완성된 의상을 큰 도형 몇 개로 되돌리면 무엇이 그 인물을 알아보게 하는지 드러납니다.",
 how="그림마다 완성 그림, 구조만, 겹쳐 보기를 나란히 놓았습니다. 초록 덩어리가 몸을 덮는 큰 도형, 빨간 선이 몸 밖으로 튀어나온 부분, 주황색이 눈길을 끄는 강조입니다.",
 note="색의 비율은 컴퓨터로 그림의 배경을 빼고 비슷한 색끼리 묶어 센 값입니다. 살색과 머리색도 들어 있어서 옷만 잰 비율과는 다릅니다.",
 key=[("T","큰 덩어리"),("con","튀어나온 곳"),("ten","강조"),("N","머리"),("out","팔·다리와 신발"),("sun","움직임")],
 guide_en="It is a costume design map: gray oval = head, green shapes = the big masses of the costume, red = parts that stick out of the body silhouette, orange = accent parts, gray lines = arms, legs and shoes, golden lines = flowing movement, blue shapes = the pale inner lining of a cloak.",foot=CREDIT)
def legs(*p): return P("out",*p,w=4)
z1=[("ell",240,78,58,68)]+pol("T",.16,[(155,168),(335,165),(390,365),(330,438),(122,435)],[(150,438),(330,438),(395,765),(325,785),(235,470),(245,765),(165,765)])+pol("con",.12,[(205,145),(320,150),(450,127),(566,160),(545,222),(430,200),(566,285),(500,340),(385,225),(215,190)])+L("con",[(62,248),(75,400),(138,812)],w=11)+legs("M165,770 L112,835 L118,858 L245,848 L240,770 M335,785 L342,865 L435,875 L437,850 L395,770")+pol("ten",.2,[(375,195),(405,290),(395,352),(345,345),(345,200)])
z2=[("ell",290,88,50,60)]+cir(232,52,20,"con")+cir(345,48,20,"con")+pol("T",.16,[(288,140),(330,150),(432,262),(300,195),(200,290),(182,258),(255,150)],[(245,255),(350,255),(430,470),(300,490),(178,460)])+ov(415,360,62,102,"con",8)+pol("ten",.35,[(440,315),(448,342),(462,350),(448,360),(452,385),(436,368),(418,380),(425,355),(412,342),(432,340)])+legs("M232,480 L250,600 L245,770 L234,860 L300,860 L308,770 L298,600 L290,490","M325,485 L365,600 L420,770 L425,875 L465,875 L455,770 L412,595 L380,480")
z3=[("ell",295,92,54,72)]+pol("T",.16,[(235,165),(355,165),(335,290),(250,290)],[(250,290),(335,290),(452,468),(430,518),(170,518),(145,465)])+pol("con",.14,[(186,152),(222,156),(236,225),(215,232),(192,205)],[(368,156),(424,152),(420,205),(400,232),(372,225)])+pol("ten",.3,[(52,365),(75,360),(105,392),(105,362),(165,352),(166,428),(105,426),(80,382)])+L("con",[(232,195),(205,290),(142,328)],[(358,195),(400,335),(488,412)],w=7)+legs("M245,525 L262,730 L245,870 L310,860 L300,725 L298,525","M315,525 L372,730 L395,870 L436,870 L410,725 L368,525")
z4=[("ell",300,75,52,64)]+pol("T",.14,[(300,140),(380,160),(425,300),(580,795),(530,825),(90,836),(22,800),(172,330),(222,160)])+P("T","M255,195 L265,290 L145,845 M350,195 L345,290 L480,845",w=5)+pol("ten",.9,[(303,155),(311,167),(303,179),(295,167)])+pol("eye",.12,[(245,320),(150,800),(92,795),(180,430)],[(355,320),(470,800),(525,795),(425,430)])
z5=[("ell",300,80,52,58)]+pol("T",.16,[(248,155),(352,155),(435,315),(395,350),(205,330),(170,280)],[(222,310),(368,310),(432,805),(362,812),(293,430),(318,805),(248,795)])+L("con",[(205,85),(438,585)],w=11)+pol("ten",.35,[(156,8),(195,42),(207,82),(180,92),(165,55)])+L("con",[(210,330),(195,460)],[(385,340),(402,470)],w=7)+legs("M250,805 L242,862 L318,845 L312,808","M395,812 L398,850 L455,880 L455,860 L425,812")
z6=[("ell",340,165,52,56)]+pol("T",.16,[(255,205),(405,225),(465,405),(410,440),(310,330),(215,420),(110,335)],[(280,365),(395,370),(388,830),(328,830),(328,470),(205,818),(148,800)])+L("con",[(160,75),(38,535)],w=11)+pol("ten",.35,[(190,38),(198,60),(168,100),(148,85),(160,50)])+L("con",[(260,235),(200,215),(135,152)],[(405,255),(445,360),(550,362)],w=8)+P("sun","M200,30 C330,0 560,50 570,150 C575,230 490,250 415,262","M28,290 C0,420 130,470 320,490 C520,520 620,640 545,690 C470,735 330,770 240,782",w=9)
CW="Costume: "
def it(id,img,name,lead,frm,s,n,pr,fix,to,who,ref,why,**k): return dict(id=id,key="st11_"+id,img=img,name=name,lead=lead,**{"from":frm},s=s,n=n,pr=pr,fix=fix,to=to,who=who,ref=ref,fr="Framing: full body, head to toe inside the frame, front view.",why=why,**k)
ITEMS=[
it("scarf","b4_2_doctor","여행자 박사 — 목도리가 한쪽으로 튀어나온다","두꺼운 몸에서 목도리와 지팡이만 밖으로 나옵니다.",("02_silhouette.html","2부"),z1,
 [("목도리가 나온 길이 ÷ 어깨 너비",f"{(566-335)/(335-155):.1f}배","화면 오른쪽입니다."),("지팡이의 길이 ÷ 키",f"{(812-248)/(879-9):.2f}배",""),("갈색 : 붉은색과 주황색","72 : 14","남은 부분은 얼굴, 머리, 틈입니다.")],
 [("큰 덩어리","두꺼운 겉옷과 바지를 한 덩어리로 봅니다.",CW+"a thick dark-brown field jacket and cargo trousers read as one heavy mass, brown boots."),("튀어나온 곳","목도리와 지팡이만 밖으로 냅니다.","Silhouette: only two parts stick out of the body, a long red and orange striped scarf flying to the viewer's right and a tall gnarled wooden staff held at the viewer's left."),("강조","배낭만 주황색입니다.","Accent: an orange backpack behind the shoulder.")],
 ("바지와 신발의 색이 비슷해 발이 묻힙니다.","The boots are clearly lighter brown than the trousers."),
 "시아로 옮기기",SIA+", slender build; the clothes are the traveler costume described below","sia_anime_base.png","체형이 가는 인물에게 입혀도 목도리와 지팡이로 알아볼 수 있는지 봅니다."),
it("shield","b4_2_haru","방패를 든 하루 — 둥근 도형 하나가 균형을 깬다","좌우가 같은 옷에 방패 하나가 더해져 한쪽이 무거워집니다.",("02_silhouette.html","2부"),z2,
 [("방패의 높이 ÷ 키",f"{204/(880-11)*100:.0f}%",""),("방패의 자리","화면 오른쪽","몸 밖으로 절반쯤 나옵니다."),("흰색 : 파란색 : 분홍색","53 : 35 : 12","흰색에는 옷의 옅은 그늘도 넣었습니다.")],
 [("큰 덩어리","삼각형 두 개를 위아래로 겹칩니다.",CW+"a short light-blue capelet above a white tunic that flares to mid-thigh, white leggings and white boots; two stacked triangles."),("튀어나온 곳","큰 방패를 한쪽에만 둡니다.","Silhouette: one large round light-blue shield on her left arm at the viewer's right, sticking out beyond the body."),("강조","별만 분홍색입니다.","Accent: a pink star on the shield and one small pink brooch.")],
 ("방패의 파랑과 옷의 파랑이 같아 방패가 옷에 붙어 보입니다.","The shield is one step darker blue than the capelet and has a thick white rim."),
 "모아로 옮기기",MOA+"; the clothes are the guardian costume described below","moa_anime_base.png","둥근 머리띠를 한 모아에게서 방패의 원이 여전히 가장 크게 보이는지 봅니다."),
it("garden","b4_2_moa","정원사 모아 — 작은 도형을 여러 개 붙인다","날개, 물뿌리개, 주름 치마가 둘레에 고르게 놓입니다.",("03_shape.html","3부"),z3,
 [("치마 너비 ÷ 허리 너비",f"{(452-145)/(335-250):.1f}배","종 모양으로 퍼집니다."),("튀어나온 곳","네 군데","날개 둘, 물뿌리개, 펼친 손입니다."),("크림색 : 초록색 : 주황색","67 : 23 : 3","크림색에는 살색도 섞여 있습니다.")],
 [("큰 덩어리","가는 허리에서 넓게 퍼지는 종 모양입니다.",CW+"a cream dress shaped like a bell, narrow green sash at the waist, layered ruffles, knee-length, white socks and brown shoes."),("튀어나온 곳","날개를 어깨 뒤로 조금만 보입니다.","Silhouette: small green butterfly wings peek out behind both shoulders."),("강조","물뿌리개만 주황색입니다.","Accent: one bright orange watering can in her right hand at the viewer's left; nothing else is orange.")],
 ("머리카락이 날개를 가려 날개가 옷깃처럼 보입니다.","The wings are larger and rise above the shoulders, not covered by hair."),
 "하루로 옮기기",HARU+"; the clothes are the gardener costume described below","haru_anime_base.png","날개를 키우면 검게 칠했을 때도 날개로 보이는지 봅니다."),
it("cloak","b4_2_sia","별빛 망토의 시아 — 삼각형 하나로 끝낸다","머리부터 바닥까지 하나의 삼각형입니다.",("02_silhouette.html","2부"),z4,
 [("밑단 너비 ÷ 어깨 너비",f"{(579-21)/(382-222):.1f}배",""),("검은색의 비율","74%","머리카락까지 넣은 값입니다."),("강조","보석 하나","목 아래에 있습니다.")],
 [("큰 덩어리","망토와 치마를 한 삼각형으로 묶습니다.",CW+"a floor-length black hooded cloak over a long black dress, together forming one tall triangle from the shoulders to the floor."),("안쪽 색","망토 안감에만 별을 넣습니다.","Lining: the inside of the cloak is pale gray-violet with small stars, visible as two long stripes."),("강조","목 아래 보석 하나만 둡니다.","Accent: a single violet gem at the collar; both arms hang straight down.")],
 ("손이 망토 안에 있어 작게 보면 팔이 사라집니다.","Both hands are visible in front of the pale lining, clearly separated from the cloak."),
 "작화선생으로 옮기기",TEA+"; the clothes are the cloak costume described below","ref_teacher_sheet.png","머리가 짧은 인물에게서도 삼각형이 유지되는지 봅니다."),
it("brush","b4_2_teacher","붓을 멘 작화선생 — 대각선 하나가 몸을 가른다","곧게 선 몸을 붓 하나가 비스듬히 지나갑니다.",("03_shape.html","3부"),z5,
 [("붓의 기울기",f"{math.degrees(math.atan2(438-160,585-10)):.0f}°","세로선에서 잰 값입니다."),("붓의 길이 ÷ 키",f"{math.hypot(438-160,585-10)/(883-20):.2f}배",""),("짙은 회색 : 남색","63 : 11","강조인 노란색은 붓끝뿐입니다.")],
 [("큰 덩어리","아래로 넓어지는 어깨 망토와 긴 바지입니다.",CW+"a short navy cape with paint splashes over a gray shirt, long straight charcoal trousers, black loafers."),("튀어나온 곳","커다란 붓을 등에 비스듬히 멥니다.","Silhouette: a giant paintbrush as long as two thirds of the body, slung diagonally across the back from the upper left to the lower right of the picture."),("강조","붓끝만 노랗습니다.","Accent: only the tip of the brush is bright yellow.")],
 ("망토의 물감 자국이 많아 붓끝의 노랑이 덜 튑니다.","The cape has only two or three small paint marks and no yellow."),
 "박사로 옮기기",DOC+"; the clothes are the painter costume described below","doctor_sheet.png","물감 자국을 줄이면 붓끝으로 먼저 눈이 가는지 봅니다."),
it("flow","b5_3_teacher","물감을 휘두르는 작화선생 — S자가 몸을 감싼다","물감의 흐름이 붓끝에서 나와 몸을 한 바퀴 돕니다.",("05_turn_pose.html","5부"),z6,
 [("몸의 기울기",f"{math.degrees(math.atan2(340-270,820-165)):.0f}°","두 발의 가운데에서 머리까지입니다."),("두 발의 거리 ÷ 키",f"{(355-170)/(880-110):.2f}배",""),("그림의 너비 ÷ 몸의 너비",f"{593/(550-110):.1f}배","물감이 자리를 넓힙니다.")],
 [("자세","다리를 벌리고 붓을 높이 듭니다.","Pose: legs in a wide stance, right arm raised to the viewer's left holding a giant paintbrush, left arm extended to the viewer's right with open palm."),("흐름","물감이 S자로 몸을 돕니다.","Movement: one continuous S-shaped ribbon of golden paint starts at the brush tip, arcs above the head and wraps around in front of the hips."),("옷","망토가 흐름을 따라 날립니다.",CW+"short navy cape flying behind, gray shirt, charcoal trousers, black loafers.")],
 ("물감이 여러 갈래로 흩어져 한 줄기로 읽히지 않습니다.","The paint ribbon has clean edges and almost no scattered drops."),
 "시아로 옮기기",SIA+"; the clothes are described below","sia_anime_base.png","흐름을 한 줄기로 줄이면 S자가 더 또렷한지 봅니다."),
]

_arm={"scarf":[[(165,185),(110,300),(70,360)],[(345,190),(385,370),(355,470)]],"shield":[[(222,220),(190,360),(160,440)]],"cloak":[[(235,200),(205,340),(190,430)],[(368,200),(400,340),(420,430)]]}
for _i in ITEMS:
    if _i["id"] in _arm: _i["s"]=_i["s"]+L("out",*_arm[_i["id"]],w=5)
ITEMS[1]["g"]=[x for x in ITEMS[1]["s"] if not (x[0]=="path" and x[2]=="con" and x[3]==5)]  # 하루의 번은 모아에게 옮기지 않는다
ITEMS[4]["g"]=[x for x in z5 if not (x[0]=="line" and x[3]==11)]+L("con",[(205,85),(243,162)],[(352,392),(438,585)],w=11)  # 붓은 등 뒤로 지나간다

# 결과
_F={'scarf': ('B', '가는 체형의 시아에게 입혀도 목도리와 지팡이만으로 여행자로 보입니다. 신발도 바지보다 밝아져 발이 또렷합니다. B는 목도리와 지팡이의 자리가 구조도와 거의 겹치고, A는 지팡이가 머리보다 높아졌습니다.'), 'shield': ('B', '둥근 머리띠를 한 모아에게서도 방패의 원이 가장 먼저 보입니다. B는 방패의 자리와 크기가 구조도와 거의 겹칩니다. 방패를 옷보다 진하게 하라는 문장은 A에서 더 잘 지켜졌습니다.'), 'garden': ('=', '날개가 어깨 위로 크게 올라와 검게 칠해도 날개로 보일 만합니다. 물뿌리개의 주황색도 하나뿐이라 눈에 띕니다. B는 펼친 왼손까지 구조도를 따랐고, 대신 소매가 짧아졌습니다.'), 'cloak': ('B', '머리가 짧은 작화선생에게서도 삼각형이 유지됩니다. B는 밑단의 너비까지 구조도와 겹쳐 삼각형이 넓고 안정적입니다. A는 삼각형이 좁고, 두 그림 모두 손이 안감 앞에서 또렷하게 보입니다.'), 'brush': ('B', '물감 자국을 두세 개로 줄이자 노란 붓끝으로 먼저 눈이 갑니다. B는 붓이 등 뒤로 비스듬히 지나가는 자리가 구조도와 같습니다. A는 적지 않은 팔짱을 껴서 허리의 모양이 가려졌습니다.'), 'flow': ('B', '물감이 한 줄기 띠가 되어 S자가 또렷합니다. B는 띠가 머리 위에서 다리까지 이어져 S자가 온전합니다. A는 허리에서 끝나 S자의 아래쪽이 없습니다.')}
for _i in ITEMS: _i["res"]=_F[_i["id"]]
META["found"]=['여섯 벌을 견주어 보니', '의상의 큰 덩어리와 튀어나온 곳은 구조도로 잘 옮겨졌습니다. 다른 인물에게 입혀도 목도리, 방패, 망토 같은 표지가 그대로 살아남았습니다.', 'S자 띠처럼 화면 전체를 도는 모양은 문장만으로는 끝까지 나오지 않았습니다. 길게 이어지는 흐름은 선으로 그려 주는 편이 확실합니다.', '색을 하나만 튀게 하라는 말은 문장만으로도 잘 지켜졌습니다. 모양은 구조도로, 색의 비율은 문장으로 맡기면 됩니다.', '한 문장에 한 번씩만 만들어 본 결과입니다. 다시 만들면 달라질 수 있습니다.']
