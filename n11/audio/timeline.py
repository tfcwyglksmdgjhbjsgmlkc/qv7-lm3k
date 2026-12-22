import json, os
CJ = os.environ.get('CJ', '/home/user/cj12')
T = json.load(open(CJ + '/audio/T.json'))
FPS = int(os.environ.get('FPS', 20)); F = lambda s: round(s * FPS) + 1
END = 68.2
SEG = [("S", 1, F(10.8)), ("D", F(10.85), F(30.2)), ("T", F(30.25), F(END))]
