"""n15
Cut on the user's music: first hit 4.2, second wave 11.35, silence 25.5, the drop 29.95, BOOM 34.98, end 40.25."""
from base import *
import camera as C
from hills import hill
g_ = lambda x, y, z: (x, y, hill(x, y) + z)
WORLD = "war"; HERO, VILLAIN = "hz", "vz"; BEAT = [b if b > .5 else 0 for b in json.load(open(H + "/films/n15_beat.json"))]
LINES = [("narrator", "Nobody has ever seen Ivo | open his eyes."),
         ("vz", "LOOK at your king!"),
         ("hz", "No."),
         ("vz", "I said... LOOK!"),
         ("narrator", "Because if he looks..."),
         ("narrator", "they look too."),
         ("vz", "Close them... please!"),
         ("hz", "Too late.")]
V = lengths(__file__, LINES)
CUT = dict(fly=0, king=4.2, no=7.9, stomp=11.35, look=13.7, over=15.9, hand=18.5, low=22.3, eye=25.5, out=29.95, boom=34.96, beg=36.3, late=38.2, end=40.25)
K_ = list(CUT); D = {a: (round(CUT[b] * 24) - round(CUT[a] * 24)) / 24 for a, b in zip(K_, K_[1:])}
NEAR = (0, -11, 0); RISE_ = 29.98; BOOM = 34.98
i = lambda **k: one("hz", **{**dict(face="hz_closed", pow=P(rim=.12)), **k}); v = lambda **k: one("vz", **{**dict(face="vz_angry", pow=P(rim=.06, eyes=1)), **k})
I, G, GN = i(), v(), v(at=NEAR)
air = lambda **k: {**dict(rain=2, dust=.8, embers=1, beams=.8, kkey=.9, nkey=.30), **k}
LOOM = {"Torso": (-9, 0, 0), "Head": (7, 0, 0), "Right Arm": (20, 0, -26), "Left Arm": (20, 0, 26)}
GRAB = {"Torso": (-24, 0, 0), "Head": (-6, 0, 0), "Right Arm": (78, 0, 14), "Right Elbow": 16, "Left Arm": (10, 0, 30)}
RAISE = {"Torso": (4, 0, 0), "Head": (-4, 0, 0), "Right Arm": (150, 0, 0), "Right Elbow": 20, "Left Arm": (14, 0, 30)}
FULLP = P(rim=.9, eyes=1, flame=.55, rise=.7, crack=.8, bolt=.3); BLUE = dict(shades=RISE_, sun=.16, nkey=.45, kkey=.7, embers=.5, dust=0, stomp=BOOM)
SAYN = ("hz_talk_b", "hz_closed")          # he talks with his eyes shut
SHOTS = [
    dict(name="fly", dur=D["fly"], who=dict(hz=i(), vz=v(pose=LOOM)), aura=air(), still=.3, ease="io", hand=.35, rolls=[-5, 7, -6, 5, -3, 0], path=[(g_(30, -250, 34), g_(6, -120, 6), 58), (g_(20, -185, 24), g_(8, -75, 6), 60), (g_(13, -122, 17), g_(6, -30, 8), 62), ((13, -62, 19), (2, -4, 8), 60), ((12, -24, 17), (0, 6, 4), 54), ((2.4, -2.4, 5.2), (0, 6, 4.0), 42)]),
    dict(name="king", dur=D["king"], who=dict(hz=I, vz=v(say=("vz_shout", "vz_angry"), face="vz_shout", pose=LOOM, to=dict(pose=POINT))), aura=air(kkey=1.1), **C.low(G, "body", 4.4, az=6, hand=.4, punch=[(.03, 2.0)], roll=-5, roll2=3)),
    dict(name="no", dur=D["no"], who=dict(hz=i(say=SAYN)), aura=air(dust=.5, nkey=.10, sun=.55), cam=((1.9, .6, 4.5), (0, 6, 4.35), 34), cam2=((1.1, 1.9, 4.6), (0, 6, 4.45), 32), ease="io", hand=.15),
    dict(name="stomp", dur=D["stomp"], who=dict(hz=I, vz=v(to=dict(at=NEAR), walk=.62, pow=P(rim=.1, eyes=1, crack=.5))), aura=air(), cam=((3.6, 14.5, 1.6), (-.4, -17, 10), 58), cam2=((3.1, 12.5, 1.9), (-.3, -12, 10.5), 60), ease="lin", hand=.5, shake=.03, shake2=.08, punch=[(.5, 1.0), (1.3, 1.3)]),
    dict(name="look", dur=D["look"], who=dict(vz=v(at=NEAR, say=("vz_shout", "vz_angry"), face="vz_shout", pose=LOOM, to=dict(pose=ROAR), pow=P(rim=.2, eyes=1, flame=.5, rise=.5))), aura=air(kkey=1.2), **C.crash(GN, "body", 4.0, az=8, punch=[(.85, 1.8)], shake=.05)),
    dict(name="over", dur=D["over"], who=dict(hz=I, vz=v(at=NEAR, pose=ROAR, to=dict(pose=RAISE), when=.5, pow=P(rim=.2, eyes=1, flame=.3))), aura=air(dust=1), ease="io", hand=.3, rolls=[6, 0, -8], path=[((-3.0, 13.5, 2.0), (0, -8, 9), 58), ((-4.5, 17, 12), (0, -12, 9), 60), ((-4.0, 25, 22), (0, -9, 6), 62)]),
    dict(name="hand", dur=D["hand"], who=dict(hz=I, vz=v(at=NEAR, pose=RAISE, to=dict(pose=GRAB), when=.5, feel="slow", pow=P(rim=.2, eyes=1, flame=.25))), aura=air(dim=.1), cam=((-8.5, 15.5, 2.4), (1.2, -3, 8.0), 62), cam2=((-7.2, 14.5, 1.6), (1.2, -3, 8.2), 64), ease="lin", hand=.3),
    dict(name="low", dur=D["low"], who=dict(hz=i(), vz=v(at=NEAR, pose=GRAB, face="vz_shout", pow=P(rim=.25, eyes=1, flame=.4))), aura=air(dim=.15), aura2=air(dim=.35), path=[((2.5, -31, 33), (0, 4, 2), 52), ((1.6, -14, 29), (0, 6, 3), 50), ((.6, -2.0, 16), (0, 6, 4), 44), ((-1.2, -.6, 4.3), (0, 6, 4.4), 38)], ease="io", hand=.3, shake2=.03),
    dict(name="eye", dur=D["eye"], who=dict(hz=i(still=1, keys=[(3.72, dict(face="hz_bored")), (3.86, dict(face="hz_power", pow=P(rim=.5, eyes=1), feel="snap"))])), aura=air(dim=.35, dust=.1, embers=.3, nkey=.28, beams=0), aura2=air(dim=.6, dust=0, embers=.2, nkey=.25, beams=0), still=.97, ease="io", hand=.04, cam=((-1.2, -.6, 4.3), (0, 6, 4.4), 38), cam2=((.34, 3.3, 4.80), (.27, 6, 4.72), 25)),
    dict(name="out", dur=D["out"], who=dict(hz=i(face="hz_power", still=1, pow=FULLP, to=dict(pose=WIDE), when=.1, feel="heavy"), vz=v(at=NEAR, pose=LOOM, face="vz_scared", to=dict(at=(0, -19, 0), pose=BACKOFF), when=.05, feel="hit", pow=P(rim=.06, eyes=.6))), aura=air(**BLUE), still=.5, ease="io", hand=.25, shake=.06, shake2=.02, rolls=[0, 3, -5, 4, -2, 0], path=[((.34, 3.3, 4.80), (.27, 6, 4.72), 25), ((.8, -2.5, 4.4), (0, 8, 4.6), 46), ((8.5, -9, 8.5), (0, 16, 5), 56), ((9, -32, 23), (0, 24, 5), 60), ((3, -58, 40), (0, 32, 6), 62), ((0, -76, 54), (0, 42, 8), 62)]),
    dict(name="boom", dur=D["boom"], who=dict(hz=i(face="hz_power", still=1, pose=WIDE, pow=dict(FULLP, ring=0), to=dict(pow=dict(FULLP, flame=1, ring=1)), when=.02, feel="soft"), vz=v(at=(0, -19, 0), pose=BACKOFF, face="vz_scared", to=dict(at=(0, -25, 0)), when=.02, feel="hit", shiver=1)), aura=air(**BLUE), still=.5, cam=((0, -76, 54), (0, 42, 8), 62), cam2=((0, -84, 60), (0, 46, 8), 63), ease="out", hand=.3, shake=.9, shake2=.0, punch=[(.02, 3.0)]),
    dict(name="beg", dur=D["beg"], who=dict(hz=i(face="hz_power", pow=P(rim=.8, eyes=1)), vz=v(at=(0, -22, 0), pose=BACKOFF, face="vz_scared", say=("vz_scared", "vz_beg"), shiver=1.4, pow=P(rim=.1, eyes=.5))), aura=air(**BLUE), cam=((1.6, -4, 9.2), (0, -22, 14.0), 50), cam2=((.8, -7, 11.0), (0, -22, 14.6), 44), ease="io", hand=.4, roll=4, roll2=-2),
    dict(name="late", dur=D["late"], who=dict(hz=i(face="hz_power", still=1, say=("hz_power_talk", "hz_power"), pose=REST, pow=P(rim=.9, eyes=1, flame=.3, rise=.4))), aura=air(**BLUE), still=.6, cam=((.3, -6.5, 2.4), (0, 14, 7.0), 54), cam2=((.1, -1.6, 3.9), (0, 9, 5.0), 42), ease="io", hand=.2),
]
T, DUR = starts(SHOTS); X = CUT["out"]
AURA = dict(duration=DUR, bright=1.12, music_db=4,
    lines=[line(LINES, 0, .25, until=4.2), line(LINES, 1, 4.5, fx="roar", gain=1.6, until=7.9), line(LINES, 2, 8.9), line(LINES, 3, 13.8, fx="roar", gain=1.7, until=15.9), line(LINES, 4, 19.2, gain=1.2), line(LINES, 5, 22.9, gain=1.2, until=25.5), line(LINES, 6, 36.35, fx="small", style="friend", gain=1.6, until=38.2, top=True), line(LINES, 7, 38.7, fx="dark", gain=1.3)],
    sound=[S("suck", 4.2, .6), S("boom", 4.22, 1.0), S("thunder_short", 4.25, .6), S("stomp", 11.85, 1.1), S("stomp", 12.65, 1.2), S("stones", 12.65, .5), S("stomp", 13.45, 1.0), S("boom", 14.5, .7), S("metal_heavy", 16.5, .5, pitch=.6), S("hum", 18.5, .5, len=7, fade=1.5), S("cloth", 19.1, .6), S("metal_heavy", 20.2, .5, pitch=.5),
           S("heart", 25.9, .9), S("heart", 27.0, 1.0), S("heart", 28.0, 1.1), S("heart", 28.9, 1.2), S("glint", 29.38, .7), S("boom", X, 1.2, wet=.4), S("tear", X + .05, .7, wet=.4), S("stones", 30.2, .6), S("army", 31.0, .7), S("riser", BOOM, .6), S("boom", BOOM, 1.8, wet=.5), S("stomp", BOOM, 1.4), S("thunder_long", BOOM + .05, .9), S("metal_heavy", BOOM, .9, pitch=.5, wet=.4)],
    fx=[dict(kind="flash", at=4.2, dur=.12), dict(kind="speed", at=14.45, dur=.5), dict(kind="ink", at=X - .125, dur=.125, center=[.5, .45]), dict(kind="flash", at=X, dur=.18), dict(kind="ring", at=X, dur=.8, center=[.5, .6], size=.9, color="#35d6ff"), dict(kind="ink", at=BOOM - .09, dur=.085, center=[.5, .6]), dict(kind="flash", at=BOOM, dur=.3), dict(kind="ring", at=BOOM, dur=1.1, center=[.5, .62], size=1.3, color="#35d6ff"), dict(kind="shake", at=BOOM, dur=.7, size=.03)])
