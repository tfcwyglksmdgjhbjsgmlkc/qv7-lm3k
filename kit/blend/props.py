"""Shared materials and props for both scenes."""
import bpy, math
from lib import *
R = math.radians

def plank(name, c1, c2, w=0.14, rot=0.0, rough=0.45, length=1.6):
    m, n, l = new_mat(name); b = n["Principled BSDF"]
    tc = n.new("ShaderNodeTexCoord"); mp = n.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, rot)
    mp.inputs["Scale"].default_value = (1 / length, 1 / w, 1); l.new(tc.outputs["Object"], mp.inputs[0])
    br = n.new("ShaderNodeTexBrick"); br.inputs["Scale"].default_value = 1; br.inputs["Brick Width"].default_value = 1.0; br.inputs["Row Height"].default_value = 1.0
    br.inputs["Mortar Size"].default_value = 0.008; br.offset = 0.37; br.inputs["Color1"].default_value = (*c1, 1); br.inputs["Color2"].default_value = (*c2, 1)
    br.inputs["Mortar"].default_value = (c2[0] * 0.45, c2[1] * 0.45, c2[2] * 0.45, 1); l.new(mp.outputs[0], br.inputs[0])
    wv = n.new("ShaderNodeTexWave"); wv.inputs["Scale"].default_value = 3; wv.inputs["Distortion"].default_value = 6; wv.inputs["Detail"].default_value = 3
    mp2 = n.new("ShaderNodeMapping"); mp2.inputs["Scale"].default_value = (0.4, 6, 1); mp2.inputs["Rotation"].default_value = (0, 0, rot); l.new(tc.outputs["Object"], mp2.inputs[0]); l.new(mp2.outputs[0], wv.inputs[0])
    mx = n.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = 0.35
    l.new(br.outputs["Color"], mx.inputs[6]); l.new(wv.outputs["Color"], mx.inputs[7]); l.new(mx.outputs[2], b.inputs["Base Color"])
    bp = n.new("ShaderNodeBump"); bp.inputs["Strength"].default_value = 0.25; l.new(br.outputs["Fac"], bp.inputs["Height"]); l.new(bp.outputs[0], b.inputs["Normal"])
    b.inputs["Roughness"].default_value = rough; return m

def stripes(name, c1, c2, period=0.09, rough=0.7, damask=False):
    m, n, l = new_mat(name); b = n["Principled BSDF"]; tc = n.new("ShaderNodeTexCoord")
    wv = n.new("ShaderNodeTexWave"); wv.wave_type = "BANDS"; wv.bands_direction = "X"; wv.inputs["Scale"].default_value = 6.283 / (10 * period)
    wv.inputs["Distortion"].default_value = 0; mp = n.new("ShaderNodeMapping"); mp.inputs["Scale"].default_value = (1, 1, 1)
    l.new(tc.outputs["Object"], mp.inputs[0]); l.new(mp.outputs[0], wv.inputs[0])
    # walls run along x or y: combine both so stripes show on either
    cr = n.new("ShaderNodeValToRGB"); cr.color_ramp.interpolation = "CONSTANT"; cr.color_ramp.elements[0].color = (*c1, 1); cr.color_ramp.elements[1].position = 0.55; cr.color_ramp.elements[1].color = (*c2, 1)
    l.new(wv.outputs["Fac"], cr.inputs[0]); col = cr.outputs[0]
    if damask:
        vo = n.new("ShaderNodeTexVoronoi"); vo.inputs["Scale"].default_value = 14; l.new(tc.outputs["Object"], vo.inputs[0])
        cr2 = n.new("ShaderNodeValToRGB"); cr2.color_ramp.elements[0].color = (1.25, 1.15, 0.9, 1); cr2.color_ramp.elements[1].position = 0.25; cr2.color_ramp.elements[1].color = (1, 1, 1, 1)
        l.new(vo.outputs["Distance"], cr2.inputs[0]); mx = n.new("ShaderNodeMix"); mx.data_type = "RGBA"; mx.blend_type = "MULTIPLY"; mx.inputs[0].default_value = 1
        l.new(col, mx.inputs[6]); l.new(cr2.outputs[0], mx.inputs[7]); col = mx.outputs[2]
    nz = n.new("ShaderNodeTexNoise"); nz.inputs["Scale"].default_value = 3; l.new(tc.outputs["Object"], nz.inputs[0])
    mx3 = n.new("ShaderNodeMix"); mx3.data_type = "RGBA"; mx3.blend_type = "MULTIPLY"; mx3.inputs[0].default_value = 0.25
    l.new(col, mx3.inputs[6]); l.new(nz.outputs["Color"], mx3.inputs[7]); l.new(mx3.outputs[2], b.inputs["Base Color"]); b.inputs["Roughness"].default_value = rough
    return m

_china = {}
def china(r, band=(0.08, 0.2, 0.62)):
    key = round(r, 3)
    if key in _china: return _china[key]
    m, n, l = new_mat(f"china{key}"); b = n["Principled BSDF"]; b.inputs["Roughness"].default_value = 0.12; b.inputs["Coat Weight"].default_value = 0.6
    tc = n.new("ShaderNodeTexCoord"); vl = n.new("ShaderNodeVectorMath"); vl.operation = "LENGTH"; l.new(tc.outputs["Object"], vl.inputs[0])
    dv = n.new("ShaderNodeMath"); dv.operation = "DIVIDE"; dv.inputs[1].default_value = r; l.new(vl.outputs["Value"], dv.inputs[0])
    cr = n.new("ShaderNodeValToRGB"); cr.color_ramp.interpolation = "CONSTANT"; E = cr.color_ramp.elements
    W = (0.93, 0.93, 0.9, 1); B = (*band, 1)
    E[0].position = 0; E[0].color = W; E[1].position = 0.18; E[1].color = B
    for p, c in ((0.24, W), (0.6, B), (0.64, W), (0.74, B), (0.86, W), (0.9, B), (0.95, W)):
        e = E.new(p); e.color = c
    l.new(dv.outputs[0], cr.inputs[0]); l.new(cr.outputs[0], b.inputs["Base Color"]); _china[key] = m; return m

def plate(loc, r=0.11, rot=(0, 0, 0), name="plate"):
    o = cyl(name, loc, r, 0.012, china(r), rot=rot, v=40); md = o.modifiers.new("b", "BEVEL"); md.width = 0.004; md.segments = 2
    o.modifiers.new("s", "SUBSURF").levels = 1; return o

def cup(loc, m=None):
    c = cyl("cup", loc, 0.04, 0.065, m or china(0.04)); tor = bpy.ops.mesh.primitive_torus_add(location=(loc[0] + 0.045, loc[1], loc[2]), major_radius=0.022, minor_radius=0.006, rotation=(R(90), 0, 0))
    bpy.context.active_object.data.materials.append(m or china(0.04)); return c

