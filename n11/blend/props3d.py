"""Reusable props for the 3D-body scenes. Each builder takes where it stands and which way it faces, builds at the origin first
(see lib.box) and returns the parts, so a scene can add collisions (a chair seat for the coat's cloth) or move them."""
import math
from mathutils import Vector, Matrix
from lib import box, tex_mat

R = math.radians


def _place(o, at, yaw, local):
    m = Matrix.Rotation(yaw, 4, "Z"); o.location = Vector((at[0], at[1], 0)) + m @ Vector(local); o.rotation_euler = (0, 0, yaw); return o


def chair(at, yaw, seat_h=0.45, seat_x=-0.17, name="chair"):
    """a plain wooden chair. at/yaw: where the sitter stands and faces; the seat sits seat_x behind (local x) at seat_h.
    Returns dict(seat=..., back=..., legs=[...])"""
    wood = tex_mat(name + "wood", "wave", (0.42, 0.27, 0.14), (0.52, 0.35, 0.2), scale=12, rough=0.8, bump=0.2)
    seat = _place(box(name + "_seat", (0, 0, 0), (0.44, 0.44, 0.05), wood), at, yaw, (seat_x, 0, seat_h - 0.025))
    back = _place(box(name + "_back", (0, 0, 0), (0.04, 0.44, 0.6), wood), at, yaw, (seat_x - 0.2, 0, seat_h + 0.32))
    legs = []
    for dx in (-0.19, 0.19):
        for dy in (-0.19, 0.19):
            legs.append(_place(box(f"{name}_leg{dx}{dy}", (0, 0, 0), (0.04, 0.04, seat_h - 0.05), wood), at, yaw, (seat_x + dx, dy, (seat_h - 0.05) / 2)))
    return dict(seat=seat, back=back, legs=legs)


def table(at, yaw, h=0.75, w=1.0, d=0.6, name="table"):
    """a plain wooden table centred at `at`"""
    wood = tex_mat(name + "wood", "wave", (0.4, 0.26, 0.14), (0.5, 0.34, 0.2), scale=10, rough=0.8, bump=0.2)
    top = _place(box(name + "_top", (0, 0, 0), (w, d, 0.05), wood), at, yaw, (0, 0, h - 0.025))
    legs = [_place(box(f"{name}_leg{i}", (0, 0, 0), (0.05, 0.05, h - 0.05), wood), at, yaw, (sx * (w / 2 - 0.06), sy * (d / 2 - 0.06), (h - 0.05) / 2))
            for i, (sx, sy) in enumerate(((-1, -1), (-1, 1), (1, -1), (1, 1)))]
    return dict(top=top, legs=legs)
