"""Century: offline OpenGL milestone film. Run from the repository root."""
import sys, subprocess
from pathlib import Path
import numpy as np
import moderngl as gl
from PIL import Image, ImageDraw, ImageFont
from fontTools.ttLib import TTFont
from io import BytesIO

font = TTFont(Path(__file__).resolve().parents[1]/"hello-short/node_modules/@fontsource/barlow-condensed/files/barlow-condensed-latin-800-normal.woff")
font.flavor=None
stream=BytesIO()
font.save(stream)

def lettering(text,size):
    face=ImageFont.truetype(BytesIO(stream.getvalue()),size)
    l,t,r,b=face.getbbox(text)
    image=Image.new("L",(r-l+8,b-t+8))
    ImageDraw.Draw(image).text((4-l,4-t),text,font=face,fill=255)
    return image

def smooth(x):
    x=min(1,max(0,x))
    return x*x*(3-2*x)

def renderer(w,h):
    ctx=gl.create_standalone_context(require=330)
    target=ctx.simple_framebuffer((w,h),components=3)
    target.use()
    quad="""#version 330
    out vec2 uv;
    void main(){vec2 p=vec2(gl_VertexID==1?2.:0.,gl_VertexID==2?2.:0.);uv=p;gl_Position=vec4(p*2.-1.,0.,1.);}"""
    bg=ctx.program(vertex_shader=quad,fragment_shader="""#version 330
    in vec2 uv;out vec4 col;
    uniform float time,travel,rush,warm;
    void main(){
      vec2 p=(uv-.5)*vec2(1.,1.77778);
      p-=vec2(.105*sin(time*2.),.12*cos(time*1.5))*rush;
      float r=max(length(p),.001),a=atan(p.y,p.x)+.19*sin(time*1.5)+rush*1.45;
      vec3 ray=normalize(vec3(p,.72));
      vec2 eye=rush*vec2(.31*sin(time*2.),.24*cos(time*2.6));
      float A=max(dot(ray.xy,ray.xy),.00001), B=dot(eye,ray.xy);
      float hit=(sqrt(B*B+A*(1.-dot(eye,eye)))-B)/A;
      vec3 wall=vec3(eye,0.)+hit*ray;
      a=atan(wall.y,wall.x)+.18*sin(time*2.)+rush*1.45;
      float z=wall.z;
      float depth=z+travel;
      float lane=abs(fract(a*5.092958+sin(depth*.31)*.23)-.5);
      float ring=abs(fract(depth*.85)-.5);
      float edge=exp(-ring*58.);
      float rib=exp(-lane*24.);
      float fog=exp(-z*.39);
      vec3 ice=vec3(.12,.61,1.),fire=vec3(1.,.29,.055);
      vec3 light=mix(ice,fire,warm);
      vec3 tint=mix(light,vec3(.67,.83,1.),smoothstep(.1,.97,cos(a*3.+time)));
      float pulse=pow(.5+.5*cos(depth*1.06814-time*2.),8.);
      float panel=(.04+.10*lane+.11*ring)*(.5+.5*cos(a*12.));
      panel+=.65*smoothstep(.28,.32,lane)*smoothstep(.11,.13,ring)*pow(abs(sin(a*4.+.3*depth)),12.);
      vec3 c=vec3(.006,.009,.026)+light*.095*exp(-r*4.);
      c+=fog*(.20+1.8*rush)*(vec3(.35,.43,.55)*panel+tint*(edge*(.18+3.*pulse)+rib*(.12+pulse*2.)+pulse*.16));
      c+=tint*exp(-r*13.)*rush*.65;
      c+=light*exp(-abs(r-.44)*24.)*.035;
      col=vec4(c/(1.+c),1.);
    }""")
    tunnel=ctx.vertex_array(bg,[])
    rng=np.random.default_rng(100)
    mask=np.array(lettering("100+",555))
    y,x=np.where(mask>128)
    sel=rng.choice(len(y),43000,replace=False)
    points=np.column_stack([(x[sel]-mask.shape[1]/2)*.86/mask.shape[1],
                            (mask.shape[0]/2-y[sel])*.86/mask.shape[1],
                            rng.random((len(sel),3))]).astype("f4")
    particles=ctx.program(vertex_shader="""#version 330
    in vec2 pos;in vec3 seed;out vec3 color;
    uniform float time,burst,scale,px,warm;
    void main(){
      float a=seed.x*6.283185+time*(.42+seed.y*.43);
      float d=fract(seed.z+time*.23);
      float radius=(.09+seed.y*.9)/(.23+2.4*d);
      vec2 orbit=vec2(cos(a),sin(a))*radius;
      float u=smoothstep(0.,1.,burst*1.42-seed.y*.42);
      if(gl_VertexID<1700)u=1.;
      vec2 q=mix(pos*scale,orbit,u);
      q.y+=.028*sin(time*2.);
      gl_Position=vec4(q*vec2(2.,1.125),0.,1.);
      gl_PointSize=px*mix(5.,2.0+8.*pow(1.-d,8.),u);
      float shine=exp(-abs(pos.x-.43*sin(time*3.))*12.);
      vec3 tint=mix(vec3(.26,.76,1.),vec3(1.,.42,.12),warm);
      color=mix(tint,vec3(1.),seed.x*.78+shine*.22)*(.48+seed.z+shine)*mix(1.,.2+.55*pow(seed.y,5.),u);
    }""",fragment_shader="""#version 330
    in vec3 color;out vec4 col;
    void main(){vec2 d=gl_PointCoord-.5;col=vec4(color*exp(-dot(d,d)*16.),1.);}""")
    mesh=ctx.vertex_array(particles,[(ctx.buffer(points.tobytes()),"2f 3f","pos","seed")])
    title=ctx.program(vertex_shader=quad,fragment_shader="""#version 330
    in vec2 uv;out vec4 col;uniform sampler2D mask;uniform vec2 size,center;uniform float opacity;
    void main(){vec2 q=(uv-center)/size+.5;if(any(lessThan(q,vec2(0)))||any(greaterThan(q,vec2(1)))) discard;
    col=vec4(.96,.98,1.,opacity*texture(mask,vec2(q.x,1.-q.y)).r);}""")
    card=ctx.vertex_array(title,[])
    textures={}
    def label(text,width,y,opacity):
        if opacity<=0:return
        if text not in textures:
            im=lettering(text,172)
            textures[text]=ctx.texture(im.size,1,im.tobytes(),alignment=1)
        tex=textures[text]
        tex.use()
        title["size"].value=(width,width*tex.height/tex.width*w/h)
        title["center"].value=(.5,y)
        title["opacity"].value=opacity
        card.render(vertices=3)
    ctx.enable(gl.PROGRAM_POINT_SIZE)
    def draw(f):
        time=f/60
        burst=smooth((f-63)/49)-smooth((f-292)/60)
        warm=smooth((f-153)/36)-smooth((f-295)/55)
        rush=smooth((f-60)/52)-smooth((f-290)/66)
        ctx.disable(gl.BLEND)
        bg['time'].value=time
        bg['travel'].value=.48*time+7*smooth((f-63)/73)+12*smooth((f-148)/52)+18*smooth((f-222)/112)
        bg['rush'].value=rush
        bg['warm'].value=warm
        tunnel.render(vertices=3)
        ctx.enable(gl.BLEND)
        ctx.blend_func=gl.ONE,gl.ONE
        for k,v in dict(time=time,burst=burst,scale=1+.042*np.cos(time*2)+.32*burst,px=w/1080,warm=warm).items():
            particles[k].value=v
        mesh.render(mode=gl.POINTS)
        ctx.blend_func=gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA
        fade=1-rush
        label("FOLLOWERS ON X",.39,.345+.009*np.sin(time*2),fade)
        label("NJ STUDIO",.235,.835+.006*np.cos(time*2),.92)
        for text,first,last,width in [("ONE STUDIO",94,170,.82),("BUILT IN PUBLIC",165,241,.83),("WITH YOU",236,314,.78)]:
            p=smooth((f-first)/14)
            q=smooth((f-last+14)/14)
            label(text,width*(.87+.13*p+.07*q+.023*np.sin(time*4)),.5+.08*(p-1+q),p*(1-q))
        label("THANK YOU",.57,.68+.012*np.cos(time*2),smooth((f-330)/34))
        label("@JangidJohny",.29,.202+.007*np.sin(time*2),smooth((f-355)/22))
        return target.read(components=3,alignment=1)
    return draw

if __name__=="__main__":
    if sys.argv[1]=="preview":
        draw=renderer(216,384)
        sheet=Image.new("RGB",(1296,384))
        for j,i in enumerate([0,84,130,195,270,408]):
            sheet.paste(Image.frombytes("RGB",(216,384),draw(i)).transpose(Image.Transpose.FLIP_TOP_BOTTOM),(216*j,0))
        sheet.save(sys.argv[2])
    else:
        draw=renderer(1080,1920)
        with subprocess.Popen(["ffmpeg","-v","error","-y","-f","rawvideo","-pix_fmt","rgb24","-s","1080x1920","-r","60","-i","-","-vf","vflip,scale=out_color_matrix=bt709,format=yuv420p","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-c:v","libx264","-preset","veryfast","-crf","16",sys.argv[1]],stdin=subprocess.PIPE) as proc:
            for i in range(480):
                proc.stdin.write(draw(i))
        sys.exit(proc.returncode)
