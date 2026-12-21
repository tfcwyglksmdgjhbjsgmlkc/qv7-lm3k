# One episode: the soldier who kept fighting a war that had ended. Scenes: K the jungle, 1974 (the hook) | F a beach, 1945 (his orders)
# | L a jungle clearing, 1945 (leaflets from a plane) | Y his camp, the years after | N a backpacker's campfire, 1974 | C the clearing, 1974 (his commander)
import os, sys; sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from tl import load; from tlhelp import seg
T, SPOKEN, DOC = load(1)
END = round(SPOKEN + 2.6, 2)
SCENES = [('K', 0.0, 6.7), ('F', 6.7, 14.0), ('L', 14.0, 19.45), ('Y', 19.45, 27.85), ('N', 27.85, 40.95), ('C', 40.95, END)]
SEG = seg(SCENES)
HL = r'1945|TWENTY-NINE|NEVER SURRENDER|COME BACK|THE WAR IS OVER|TRICK|FAKE|ALONE|FIGHTS ON|1974|PANDA|ABOMINABLE SNOWMAN|FIRST|COMMANDER|BOOKSELLER|RELIEVED|STILL LOADED'
FILM = None
DARK = [(END - 0.45, END + 1, 0.45, 0.0)]          # one continuous take: no dips to black between scenes, only the fade at the end
WHITE = []
TITLE = (SPOKEN + 0.25, END)
TITLE_LINES = [('THE WAR ENDED IN 1945', 58, 0.40, (255, 214, 90)), ('HE FOUGHT UNTIL 1974', 58, 0.455, (255, 255, 255)), ('A TRUE STORY', 46, 0.53, (230, 230, 230))]
