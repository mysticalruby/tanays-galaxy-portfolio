"""Render with manim -qh animations/himcm.py BuildingSweep (Manim Community 0.19)."""
from manim import *
import numpy as np

INK, PAPER, GRAY = "#070A12", "#F1F5FA", "#AAB9D3"
GOLD, ICE, RED = "#F4BB61", "#65DCE7", "#FF7466"


def label(s, x, y, size=26, color=PAPER, limit=12.5):
    m = Text(s, font="DejaVu Sans", font_size=size, color=color)
    if m.width > limit:
        m.scale_to_fit_width(limit)
    return m.move_to([x, y, 0])


class BuildingSweep(Scene):
    def construct(self):
        self.camera.background_color = INK
        self.add(label("HiMCM 2025    /    TEAM 17289", -4.8, 3.55, 18, GOLD),
                 label("TANAY MANGAL", 5.45, 3.55, 18, GRAY))
        title = label("Six rooms. Two firefighters.", 0, 2.75, 38)
        sub = label("I built a model that requires two different people to check every room.", 0, -3.25)
        self.play(Write(title), run_time=1.4)
        halls, rooms, badges = VGroup(), VGroup(), {}
        halls.add(Line(5*LEFT, 5*RIGHT, color=GRAY, stroke_width=5))
        for i, x in enumerate([-3, 0, 3]):
            halls.add(Line([x,-1.48,0], [x,1.48,0], color=GRAY),
                      Dot([x,0,0], color=GRAY))
            for j, y in enumerate([1.48, -1.48]):
                n = i + 1 + j*3
                box = RoundedRectangle(width=2, height=1.16, corner_radius=.14,
                    color="#566883", fill_color="#131E31", fill_opacity=1).move_to([x,y,0])
                rooms.add(box, label(f"Room {n}", x, y+.23, 21))
                for who, dx in enumerate([-.32,.32]):
                    badges[n,who] = label("AB"[who], x+dx, y-.24, 23, "#66738A")
                    rooms.add(badges[n,who])
        agents = [VGroup(Circle(radius=.27, color=c, fill_opacity=1),
                         label(k,0,0,20,INK)).move_to([x,0,0])
                  for x,c,k in [(-5,GOLD,"A"),(5,ICE,"B")]]
        self.play(Create(halls), FadeIn(rooms), FadeIn(sub), run_time=1.5)
        self.play(*[FadeIn(a) for a in agents])
        self.wait(2)
        def change(t, s):
            self.play(Transform(title,label(t,0,2.75,36)),
                      Transform(sub,label(s,0,-3.25)),run_time=.7)
        change("One visit per room", "A checks the upper rooms. B checks the lower rooms.")
        for step, pair in enumerate([(1,6),(2,5),(3,4),(6,1),(5,2),(4,3)]):
            if step == 3:
                self.wait(1.5)
                change("Six visits still leave six checks", "A and B switch sides. Each room needs the other person’s initials.")
            points = [np.array([3*((n-1)%3-1),.29 if n<4 else -.29,0.]) for n in pair]
            self.play(*[a.animate.move_to(p) for a,p in zip(agents,points)],run_time=.75)
            self.play(*[a.animate.shift((UP if n<4 else DOWN)*.42)
                        for a,n in zip(agents,pair)],run_time=.4)
            self.play(*[badges[n,k].animate.set_color([GOLD,ICE][k])
                        for k,n in enumerate(pair)],run_time=.45)
            self.play(*[a.animate.move_to(p) for a,p in zip(agents,points)],run_time=.38)
        change("12 checks across 6 rooms", "This example assumes travel times stay fixed. What if smoke spreads?")
        self.wait(3)
        self.play(FadeOut(halls), FadeOut(rooms), *[FadeOut(a) for a in agents])
        change("Which room comes next?", "Illustrative times in seconds. Each room takes 3 seconds to search.")
        key = label("TRAVEL   +   SEARCH   =   TOTAL",0,1.84,19,GRAY)
        self.play(FadeIn(key))
        def row(name,y,travel,color):
            start = np.array([-3.15,y,0])
            cut = start+RIGHT*travel*.51
            return VGroup(label(name,-4.65,y,23),
                Line(start,cut,color=color,stroke_width=25),
                Line(cut,cut+RIGHT*1.53,color=GRAY,stroke_width=25),
                label(f"{travel} + 3 = {travel+3}",4.72,y,25,color))
        r1,r2 = row("Room 2",.65,4,GOLD),row("Room 5",-.65,6,ICE)
        choice = label("Room 2 takes less time.",0,-1.95,27,GOLD)
        self.play(FadeIn(r1),FadeIn(r2))
        self.play(FadeIn(choice))
        self.wait(3)
        change("Smoke slows one hallway", "The floor plan stays the same. The travel time to Room 2 doubles.")
        self.play(Transform(r1,row("Room 2",.65,8,RED)),
                  Transform(choice,label("Room 5 now takes less time.",0,-1.95,27,ICE)),run_time=1.6)
        self.wait(3.5)
        self.play(*[FadeOut(m) for m in (r1,r2,choice,key)])
        change("From a floor plan to a changing graph", "I evaluated these plans in simulation using synthetic hazards.")
        for i,(a,b) in enumerate([("01   Map","Find shortest paths with fixed travel times."),
                                  ("02   Update","Change travel costs as hazards spread."),
                                  ("03   Reassign","Track who checked each room and revise the plan.")]):
            y=1.35-i*1.45
            self.play(FadeIn(label(a,-4.72,y,24,GOLD,3.2)),
                      FadeIn(label(b,1.55,y,24,PAPER,8.7),shift=UP*.15))
        self.wait(4)
        self.play(*[FadeOut(m) for m in list(self.mobjects)])
