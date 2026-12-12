export function prepare(canvas) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const {width, height} = canvas;
  const frame = ctx.createImageData(width, height);
  const palette = ['030804', '071709', '0b2b0e', '104312', '156017',
    '1e811b', '24a61c', '2dcb1b', '39ef19', '48ff26', '7cff6b'];
  const colors = palette.map(hex => hex.match(/../g).map(pair => parseInt(pair,16)));
  const order = [0,8,2,10, 12,4,14,6, 3,11,1,9, 15,7,13,5];
  function dot(x,y,shade) {
    x = Math.round(x); y = Math.round(y);
    if (x < 0 || x >= width || y < 0 || y >= height) return;
    const index = 4 * (x + y * width);
    const threshold = order[(x & 3) + (y & 3) * 4] / 16;
    const ink = colors[Math.min(10,Math.max(0,Math.floor(shade + threshold)))];
    frame.data[index] = ink[0];
    frame.data[index+1] = ink[1];
    frame.data[index+2] = ink[2];
    frame.data[index+3] = 255;
  }
  function line(shade, ...points) {
    for (let i = 2; i < points.length; i+=2) {
      const x = points[i-2], y = points[i-1];
      const dx = points[i]-x, dy = points[i+1]-y;
      const steps = Math.ceil(Math.max(Math.abs(dx), Math.abs(dy), 1));
      for (let j=0; j<=steps; j++) dot(x+dx*j/steps, y+dy*j/steps, shade);
    }
  }
  function face(fill, edge, ...p) {
    const ys = p.filter((_,i) => i%2);
    p.push(p[0],p[1]);
    for (let y=Math.min(...ys); y<=Math.max(...ys); y++) {
      const ends=[];
      for (let i=2; i<p.length; i+=2) {
        const a=p[i-1], b=p[i+1];
        if ((y>=a && y<b) || (y>=b && y<a))
          ends.push(p[i-2]+(p[i]-p[i-2])*(y-a)/(b-a));
      }
      ends.sort((a,b) => a-b);
      for(let i=0;i<ends.length;i+=2)
        for(let x=Math.round(ends[i]);x<=ends[i+1];x++)
          dot(x,y,typeof fill==='function' ? fill(x,y) : fill);
    }
    line(edge,...p);
  }
  function spark(x, y, size, shade) {
    for (let i=-size;i<=size;i++) {
      const d=Math.abs(i);
      const half = d===0 ? size : Math.max(0,Math.floor(.46*size/d-.5));
      line(shade,x-half,y+i,x+half,y+i);
    }
  }
  function cable(...points) {
    for (const [offset, c] of [[3,1],[2,0],[1,0],[0,6]])
      line(c,...points.map((v,i)=>i%2 ? v+offset : v));
  }

  // Contact shadow
  const stars = [[72,54,6,8],[98,82,2,5],[97,26,2,5],[54,109,3,5],
   [290,32,5,8],[317,78,3,6],[285,95,2,5],[323,128,5,7],
   [57,132,1,6],[304,152,1,5],[271,56,1,6],[103,57,1,8],
   [57,71,1,4],[79,100,1,7],[121,8,1,4],[326,46,1,4]];
  for (let y=119;y<191;y++) {
    for(let x=53;x<337;x++) {
      const d=((x-195)/140)**2 + ((y-150-.055*(x-195))/38)**2;
      if (d<1 && (x+y*3)%4===0) dot(x,y,.6+2.4*(1-d));
    }
  }
  line(3,66,152,105,157); line(2,101,167,180,179);
  line(3,208,175,236,179); line(2,259,174,276,166);

  // A pair of cables routed behind the case.
  cable(139,114, 110,111, 96,111, 85,113, 78,117, 75,121, 75,126,
    78,130, 84,133, 99,135, 112,135, 121,138, 123,142, 120,147);
  cable(246,107, 268,106, 282,108, 291,112, 293,116, 291,120,
    286,123, 274,126, 249,129, 237,132, 233,136, 234,140, 245,150);

  // Disk drive and system unit.
  face(0,1,107,132,221,151,264,127,264,110,107,112);
  face(1.4,5,221,123,267,101,267,124,221,148);
  for (let x=235;x<=262;x+=3) {
    const y=121-Math.floor((x-235)*.5);
    line(4,x,y,x,y+10); line(0,x+1,y,x+1,y+10);
  }
  face(3.4,7,109,105,156,86,267,99,221,122);
  face(2.6,7,109,105,221,121,221,147,109,131);
  line(9,109,130,109,105,221,121,266,99);
  line(1,110,129,220,145,220,123);
  line(4,110,130,220,146,266,123);
  const front = (x,y) => y+Math.round((x-109)/7);
  function panel(x,y,w,h,shade,border) {
    face(shade,border,x,front(x,y),x+w,front(x+w,y),
      x+w,front(x+w,y)+h,x,front(x,y)+h);
  }
  panel(114,110,21,14,1,4);
  for(let x=117;x<135;x+=3) {
    line(6,x,front(x,113),x,front(x,121));
    line(0,x+1,front(x,113),x+1,front(x,121));
  }
  panel(142,112,7,6,1,6); panel(143,113,4,3,5,8);
  panel(154,113,3,1,9,9);
  panel(165,108,51,16,0,4);
  panel(167,109,47,13,1.8,1);
  panel(171,112,38,3,0,0);
  panel(200,118,9,2,5,5);
  line(8,173,front(173,119),176,front(176,119));
  line(1,221,126,266,104); line(4,221,127,266,105);

  // Monitor foot, tilt collar, tapered enclosure and side vents.
  face(1.6,4,126,99,216,110,244,96,244,102,215,116,126,103);
  face(.5,3,133,99,213,113,239,101,239,89,133,91);
  face((x,y)=>1.3+(254-x)*.032+(90-y)*.005,6,
    215,26,227,22,240,22,255,14,258,16,260,23,260,80,
    257,89,231,103,229,107,217,113,212,111);
  line(2,251,18,254,28,254,82,252,89,229,101);
  for (let x=235;x<258;x+=3) {
    const y=36-Math.round(.55*(x-235));
    line(5,x,y,x,y+21); line(0,x+1,y,x+1,y+20);
    line(4,x,y+40,x,y+48); line(0,x+1,y+40,x+1,y+48);
  }
  face(2.5,6,212,27,225,20,230,24,230,104,228,109,218,114,212,111);
  line(0,226,25,226,104,225,108,216,113);
  line(4,228,24,228,105,226,109);
  line(2,220,32,220,108);
  face((x,y)=>5.7-(x-115)*.011-(y%2)*.42,8,
    118,21,158,7,166,6,252,13,257,15,227,28,217,32);
  for(let i=0;i<15;i++) {
    const x=167+i*5, y=9+Math.round(i*.41);
    line(1,x,y,x-13,y+5);
    line(2,x+1,y,x-12,y+5);
  }
  line(2,128,19,223,28,230,24);
  line(8,128,18,223,27);

  // Bevels around the front panel.
  face((x,y)=>2.5+.015*(213-x)+.016*(109-y),8,
    116,23,119,20,124,20,215,29,219,32,219,109,216,114,211,114,
    119,102,115,98,115,27);
  line(10,116,64,116,25,119,21,125,21,215,30,218,33);
  line(6,117,26,120,23,214,32);
  line(2,118,97,121,100,213,112,217,109,217,35);
  face(1,6,122,32,126,28,205,36,211,40,212,92,209,98,203,99,
    127,90,122,86);
  line(2,122,84,122,32,126,28,205,36,210,39);
  line(8,123,86,127,90,205,99,209,98,212,94);
  line(5,124,85,129,89,205,97,210,93,210,42);
  line(1,129,92,206,101);
  line(6,122,93,133,94); line(1,122,95,133,96);
  line(8,122,97,128,98);
  panel(183,90,12,3,1,3);
  panel(198,90,11,4,1,2);
  line(9,201,105,206,106);
  line(5,201,106,206,107);
  for(let x=166;x<181;x+=3) line(0,x,front(x,90),x,front(x,93));

  // Low-profile keyboard with individually stepped keycaps.
  face(1,5,76,157,190,174,220,154,220,160,190,181,76,163);
  line(4,190,175,190,180); line(2,78,161,189,178);
  face(3.3,8,76,156,107,136,220,153,190,175);
  line(9,77,157,190,175,219,154);
  face(.55,1,84,155,108,138,214,154,190,171);
  const key = (x,y,w) => {
    const z = Math.round(y+(x-108)*.15);
    const rise = Math.floor(w*.15);
    line(2,x-2,z+2,x+w-3,z+2+rise);
    line(5,x-1,z+1,x+w-2,z+1+rise);
    line(8,x,z,x+w-1,z+rise);
    dot(x-2,z+2,4);
  };
  for (let r=0;r<5;r++) {
    let x=109-5*r;
    const pattern = [[5,5,5,5,5,5,5,5,5,5,5,5],[8,5,5,5,5,5,5,5,5,5,9],
      [10,5,5,5,5,5,5,5,5,5,7],[12,5,5,5,5,5,5,5,5,12],[7,7,6,36,6,6,2]][r];
    for (const length of pattern) { key(x,138+4*r,length); x+=length+2 }
    for(let i=0;i<3;i++) key(196+6*i-r*5,138+4*r,4);
  }
  // Mouse shell and two buttons.
  face(1,5,228,161,229,156,239,149,252,150,259,155,259,161,
    249,168,237,168,230,165);
  face((x,y)=>3.3+(254-x)*.08,7,228,159,230,155,240,148,250,148,
    257,151,259,155,257,159,248,165,237,165,230,162);
  line(9,229,160,230,156,239,149,249,149,255,151);
  line(1,234,153,249,155,255,160);
  line(1,244,154,250,149); line(7,246,154,252,150);
  line(2,258,156,256,159,249,163,241,164);
  const plate = frame.data.slice();
  return function paint(t,mode,transition,active) {
    frame.data.set(plate);
    // Curved tube, raster lines, and a block prompt under the glass.
    for (let v=-29;v<=29;v++) for(let u=-43;u<=43;u++) {
      const a=u/41, b=v/28;
      const radius = Math.abs(a)**5 + Math.abs(b)**5;
      if (radius>1) continue;
      const x=166+u, y=63+v+Math.round(u*.105);
      const glow = Math.exp(-(a*a+b*b)*2.6);
      let level = .25 + 2.8*glow + (v%2===0 ? .9 : 0);
      if (radius>.86) level=(v<0 || u<0) ? 4.3 : 3.2;
      if (radius>.68 && radius<.8 && v < -16 && u < -17) level=6;
      if (radius>.54 && radius<.62 && v < -17 && u < -24) level=4;
      const tip = -2 - Math.abs(v+1);
      const chevron = Math.max(Math.abs(v+1)-12, -18-u, tip-7-u, u-tip);
      const bar = Math.max(1-u, u-20, 7-v, v-11);
      let dist = Math.min(chevron,(!active || t%1.24 < .78) ? bar : 99);
      if (mode===1) {
        const X=Math.floor((u+1)/3), Y=Math.floor((v+1)/3)
        dist=(Math.abs(X)===3 && Y>=-3 && Y<=-1) || (Math.abs(X)===5 && Y===1) ||
          (Math.abs(X)===4 && Y===2) || (Math.abs(X)<4 && Y===3) ? 0 : 99;
      }
      if (mode===2) {
        const beat=active ? 1+Math.max(0,Math.sin(t*5))*.09 : 1
        const X=Math.floor(Math.abs(u)/3/beat), Y=Math.floor(v/3/beat+5)
        dist= Y>=0 && Y<11 && X < [0,4,6,7,7,6,5,4,3,2,1][Y] && !(Y===1 && X<2) ? 0 : 99;
      }
      if (mode===3) {
        const wave=Math.sin(.32*u-5*t)*Math.cos(.09*u+2*t)*16;
        dist=Math.abs(u)>33 ? 99 : Math.max(0,Math.abs(v-wave)-1.4)
      }
      if(active) level+=Math.max(0,1-Math.abs(v+30-(t*28%80))/5)*1.6;
      if(transition>0) {
        if(Math.abs(v)>29*(1-transition)) {level*=.4;dist=99}
        if(Math.abs(v)<1+transition) level+=transition*8
      }
      level = dist<=0 ? 10 : level+3.7*Math.exp(-dist/3);
      dot(x,y,level);
    }
  
    stars.forEach(([x,y,size,c],i)=>{
      const p=active ? Math.sin(2.1*t+i*13.68) : 0
      spark(x,y,Math.max(1,Math.round(size*(1+.28*p))),c+2*p)
    })
    if(active) {
      const led = t%3.3 < .13 || (t%3.3 > .25 && t%3.3 < .34)
      panel(154,113,3,1,led?4:10,led?5:9)
      if(transition>0) line(10,112,157,146,162)
    }
    ctx.putImageData(frame,0,0)
  }
}
