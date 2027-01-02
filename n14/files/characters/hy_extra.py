"""A watch on his left wrist."""


def arm(k, c, side):
    if side < 0: k.cyl(.56, .22, (0, 0, -.50), c.trim, rough=.4, bevel=.04); k.cyl(.27, .12, (-.56, 0, -.50), "#10131f", rot=(0, 90, 0), rough=.2); k.cyl(.20, .14, (-.57, 0, -.50), c.glow, rot=(0, 90, 0), rough=.2, emit=1.6)
