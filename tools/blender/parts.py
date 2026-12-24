"""Models the pieces that are quicker to shape than to code, and exports small glTF files. No renders, no bakes.
Run:  blender -b --factory-startup -P tools/blender/parts.py -- models
Game space is y up; this file works in Blender's z up and lets the exporter turn it."""
import bpy, math, sys, os
from mathutils import Vector, Matrix
OUT = os.path.abspath(sys.argv[sys.argv.index("--") + 1])
D = bpy.data

def clear():
    for o in list(D.objects): D.objects.remove(o, do_unlink=True)
    for m in list(D.meshes): D.meshes.remove(m)

def ball(c, r, s=(1, 1, 1), rot=(0, 0, 0), n=3):
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=n, radius=r, location=c, rotation=rot)
    o = bpy.context.object; o.scale = s; bpy.ops.object.transform_apply(location=False, rotation=True, scale=True); return o

def join(objs):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs: o.select_set(True)
    bpy.context.view_layer.objects.active = objs[0]; bpy.ops.object.join(); bpy.ops.object.transform_apply(location=True, rotation=True, scale=True); return bpy.context.object

def mod(o, kind, **kw):
    m = o.modifiers.new(kind, kind)
    for k, v in kw.items(): setattr(m, k, v)
    bpy.context.view_layer.objects.active = o; bpy.ops.object.modifier_apply(modifier=m.name)

def melt(o, voxel=.018, smooth=6):
    mod(o, "REMESH", mode="VOXEL", voxel_size=voxel); mod(o, "SMOOTH", factor=.5, iterations=smooth)

def cut(o, tool):
    mod(o, "BOOLEAN", object=tool, operation="DIFFERENCE", solver="EXACT"); D.objects.remove(tool, do_unlink=True)

def slim(o, tris):
    o.data.calc_loop_triangles(); n = len(o.data.loop_triangles)
    if n > tris: mod(o, "DECIMATE", ratio=tris / n)
    for p in o.data.polygons: p.use_smooth = True

def export(name, *objs):
    bpy.ops.object.select_all(action="DESELECT")
    for o in objs: o.select_set(True)
    p = os.path.join(OUT, name + ".glb")
    bpy.ops.export_scene.gltf(filepath=p, export_format="GLB", use_selection=True, export_yup=True, export_materials="NONE", export_animations=False, export_texcoords=False, export_normals=True)
    print("MADE", name, os.path.getsize(p), "bytes", [len(o.data.polygons) for o in objs])

def hair():
    """A side-swept school haircut around the game's head (radius .38 across, .43 tall, face towards -y)."""
    clear(); b = []
    b.append(ball((0, .035, .055), .405, (1.0, 1.02, 1.08), n=4))
    for i in range(11):                                   # the quiff: fat locks laid from the parting across the brow
        t = i / 10; x = -.24 + .50 * t; lift = .070 * math.sin(math.pi * (.2 + .75 * t))
        b.append(ball((x, -.235 + .10 * t - .02 * (i % 2), .345 + lift), .115, (1.35, .95, .62 + .12 * (i % 2)), (.35, -.45 + .5 * t, -.45)))
    for i in range(7):
        t = i / 6; b.append(ball((-.20 + .42 * t, -.07 + .03 * math.sin(i * 2), .435 + .02 * math.sin(i * 1.7)), .12, (1.25, 1.1, .5), (0, -.3 + .5 * t, -.3)))
    for s in (-1, 1): b.append(ball((s * .362, -.075, .055), .075, (.42, .85, 1.5)))   # sideburns
    o = join(b); melt(o, .016, 5)
    face = ball((0, -.30, -.13), .40, (.93, .92, 1.0), n=4); cut(o, face)               # opens the face
    below = ball((0, .06, -.62), .62, (1.2, 1.2, 1.0), n=4); cut(o, below)              # trims the nape
    for v in o.data.vertices:                                                          # combed grooves, following the sweep
        p = v.co; g = math.sin((p.y * 1.0 + p.x * .55 + p.z * .35) * 74 + math.sin(p.x * 9) * 1.2)
        n = v.normal; k = max(0, min(1, (p.z - .05) / .2)); v.co = p + n * (.0062 * g * k)
    mod(o, "SMOOTH", factor=.35, iterations=1); slim(o, 3600); o.name = "hair"; export("hair", o)

def skull():
    """A bench mascot. Bone and goggles are separate parts so the game can give each its own material."""
    clear(); b = [ball((0, .05, .33), .30, (.86, 1.06, .92), n=4), ball((0, -.10, .17), .20, (.92, .85, .8)), ball((0, -.17, .05), .13, (1.0, .75, .8))]
    for s in (-1, 1): b += [ball((s * .185, -.13, .20), .075, (1.0, 1.35, .6), (0, 0, s * .5)), ball((s * .11, -.235, .315), .085, (1.25, .6, .5)), ball((s * .165, .0, .02), .055, (.6, 1.3, 1.2))]
    b.append(ball((0, -.165, -.055), .125, (1.12, .82, .55)))
    o = join(b); melt(o, .014, 7)
    for s in (-1, 1): cut(o, ball((s * .108, -.275, .235), .083, (1.0, 1.35, .95), (0, s * .15, 0)))
    cut(o, ball((0, -.32, .135), .042, (.75, 1.4, 1.35)))
    cut(o, ball((0, -.30, .005), .10, (1.0, 1.0, .085)))
    mod(o, "SMOOTH", factor=.5, iterations=2)
    teeth = []
    for row, z in ((0, .034), (1, -.024)):
        for i in range(8):
            a = (i - 3.5) * .235; bpy.ops.mesh.primitive_cube_add(size=1, location=(math.sin(a) * .118, -.155 - math.cos(a) * .118, z), rotation=(0, 0, a)); q = bpy.context.object; q.scale = (.0245, .020, .045); bpy.ops.object.transform_apply(location=False, rotation=True, scale=True); mod(q, "BEVEL", width=.006, segments=2); teeth.append(q)
    slim(o, 3400); t = join(teeth); o = join([o, t]); lo = min(v.co.z for v in o.data.vertices)
    g = []
    for s in (-1, 1):
        bpy.ops.mesh.primitive_torus_add(major_radius=.105, minor_radius=.024, major_segments=28, minor_segments=8, location=(s * .118, -.315, .245), rotation=(math.pi / 2, 0, s * .18)); g.append(bpy.context.object)
    bpy.ops.mesh.primitive_torus_add(major_radius=.302, minor_radius=.021, major_segments=44, minor_segments=6, location=(0, .015, .262)); st = bpy.context.object; st.scale = (.93, 1.10, 1.7); bpy.ops.object.transform_apply(location=False, rotation=True, scale=True); g.append(st)
    gg = join(g)
    for x in (o, gg): x.location.z -= lo
    bpy.ops.object.select_all(action="SELECT"); bpy.ops.object.transform_apply(location=True, rotation=False, scale=False)
    for p in gg.data.polygons: p.use_smooth = True
    o.name = "bone"; gg.name = "goggles"; export("skull", o, gg)

hair(); skull()
