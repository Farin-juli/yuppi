
let HSL = function(χ)
{
	let r = χ[0]/255, g = χ[1]/255, b = χ[2]/255;
	let [max,min,rnd] = [Math.max,Math.min,Math.round];
	let [m,n,l,h,s] = [max(r,g,b),min(r,g,b)];
	l = 0.5*(m+n); if (m == n) h = s = 0; else
	{
		let d = m-n; s = l>0.5?d/(2-m-n):d/(m+n);
		switch(m)
		{
			case g: h = (b-r)/d+2; break;
			case b: h = (r-g)/d+4; break;
			case r: h = (g-b)/d+(g < b?6:0); break;
		};
		h /= 6;
	};
	return [rnd(h*360),rnd(s*100)+'%',rnd(l*100)+'%'].join(',');
};
let Color = (function()
{
	let dpr = window.devicePixelRatio || 1;
	let Up = function(χ){return χ.toUpperCase()};
	let [queue,locked,NoOfColors,minWidth] = [[],{},4,64];
	let cmp = function(χ,y,z){return !z?χ != y:!χ.startsWith(y)};
	let removeLayer = function(χ)
	{
		let p = χ.querySelector('layer');
		if (p) χ.removeChild(p); delete p;
	};
	let remove = function(root,z)
	{
		let i = queue.length; locked[root] = true;
		let χ; while (--i>=0 && (χ = queue.shift()))
		{
			if (cmp(χ.root,root,z)) queue.push(χ); else
			{
				let p = χ.object, clasz = p.classList;
				removeLayer(p); if (!χ.position);
				else clasz.remove('pos-relative'); delete χ;
			};
		};
	};
	let intArray = function(χ,opts)
	{
		let map = yasm({tagName:'canvas'});
		let ctx = map.getContext('2d',
		{
			alpha: false, willReadFrequently: true
		});
		map.width = opts.w*dpr; map.height = opts.h*dpr;
		ctx.setTransform(dpr,0,0,dpr,0,0);
		ctx.drawImage(χ,0,0,opts.w,opts.h);
		let data = ctx.getImageData(0,0,opts.w,opts.h).data;
		delete map; map = null; return data;
	};
	let quant = function(χ,z)
	{
		let img = χ.querySelector('img');
		let w = img.naturalWidth||img.width;
		let h = img.naturalHeight||img.height;
		return Quantizer(intArray(img,{w,h}),w*h,z-1);
	};
	let pinit = function(χ,c,root)
	{
		if (locked[root]) return;
		let style = window.getComputedStyle(χ)
		let p = style.position != 'relative';
		if (p) χ.classList.add('pos-relative');
		queue.push({root,object:χ,position:p});
		removeLayer(χ); χ.prepend(yasm(
		{
			tagName: 'layer', attributes: (
			{
				draggable: false, ondrop: 'event.preventDefault();',
				class: 'pos-absolute pos-bottom-right', style: (
				{
					'z-index': 9, width: 'auto', 'max-width': '100%'
				})
			}),
			children: Array.from(c).map(function(e)
			{
				let c = HSL(e), hsl = 'hsl('+c+')'; return (
				{
					tagName: 'div', attributes: (
					{
						class: 'middle-XY square',
						title: ʧ.get('copy'), style: (
						{
							'outline-offset': '-1px',
							outline: '.06125rem solid white',
							width: '2.5rem', 'max-width': '25%',
							cursor: 'pointer', background: hsl
						})
					}),
					addEventListener: {click: function(e)
					{
						e.stopPropagation();
						navigator.clipboard.writeText(c);
						Dialog.open('showModal',Button(ʧ.TN('close')));
						Dialog.log(['color','copied'],'«'+c+'»');
						setTimeout(()=>{Dialog.close()},1999);
					}}
				})
			})
		}));
	};
	let quantAndPin = function(χ,root)
	{
		if (locked[root]) return;
		let img = χ.querySelector('img');
		let style = window.getComputedStyle(img);
		if (parseInt(style.width) <= minWidth) return;
		let colors = Color.quant(χ,NoOfColors);
		Color.pinit(χ,colors,root);
	};
	let quantize = function(χ,root)
	{
		locked[root] = false; A.from(χ||[]).forEach(function(p)
		{
			let img = p.querySelector('img');
			try {img.complete && quantAndPin(p,root)} catch(e)
			{
				img.addEventListener('load',function()
				{
					try {quantAndPin(p,root)} catch(e){};
				},
				{once:true});
			};
		});
	};
	return {quantize,quant,pinit,remove};
})();
let Quantizer = function(pχ,s,z)
{
	let piχs = []; for (let i = 0; i < s; ++i)
	{
		let bχ = i*4; piχs.push([pχ[bχ],pχ[bχ+1],pχ[bχ+2]]);
	};
	return Quantize.quantize(piχs,z).palette();
};
if (!Quantize) var Quantize = (function()
{
	let [pow,sqrt,bits] = [Math.pow,Math.sqrt,5];
	let rshift = 8-bits, maxIvs = 999, pv =
	{
		order: function(a,b){return (a<b)?-1:((a>b)?1:0)},
		map: function(a,f)
		{
			let o = {}; return f?a.map(function(d,i)
			{
				o.idx = i; return f.call(o,d);
			}):a.slice();
		},
		sum: function(a,f)
		{
			let o = {}; return a.reduce(f?function(p,d,i)
			{
				o.idx = i; return p+f.call(o,d);
			}
			:function(p,d){return p+d;},0);
		},
		max: function(a,f)
		{
			return Math.max.apply(null,f?pv.map(a,f):a);
		}
	}
	let getColIdx = function(r,g,b){return (r<<(2*bits))+(g<<bits)+b};
	let PQ = function(fχ)
	{
		let sort = (χ)=>{if(χ)return;queue.sort(fχ);done = 1};
		let queue = [], done = 0; return (
		{
			size: () => queue.length,
			map: (χ) => queue.map(χ),
			push: (χ) => {queue.push(χ);done = 0},
			pop: () => {sort(done);return queue.pop()},
			peek: (χ) => {sort(done);return queue[χ==null?queue.length-1:χ]}
		});
	};
	let VB = function(r1,r2,g1,g2,b1,b2,hist)
	{
		let vb = this; vb.r1 = r1; vb.r2 = r2; vb.g1 = g1;
		vb.g2 = g2; vb.b1 = b1; vb.b2 = b2; vb.hist = hist;
	};
	VB.prototype =
	{
		vol: function(force)
		{
			let vb = this; if (!vb._vol||force)
			{
				vb._vol = ((vb.r2-vb.r1+1)*(vb.g2-vb.g1+1)*(vb.b2-vb.b1+1));
			}
			return vb._vol;
		},
		count: function(force)
		{
			let vb = this, hist = vb.hist; if (!vb._count_set||force)
			{
				let npix = 0,i,j,k; for (i = vb.r1; i <= vb.r2; i++)
				{
					for (j = vb.g1; j <= vb.g2; j++)
					{
						for (k = vb.b1; k <= vb.b2; k++)
						{
							 idx = getColIdx(i,j,k);
							 npix += (hist[idx]||0);
						}
					};
				};
				vb._count = npix; vb._count_set = true;
			}
			return vb._count;
		},
		copy: function()
		{
			return new VB(this.r1,this.r2,this.g1,this.g2,this.b1,this.b2,this.hist);
		},
		avg: function(force)
		{
			let vb = this, hist = vb.hist; if (!vb._avg||force)
			{
				let ntot = 0,m = 1 << (8-bits),rsum = 0,gsum = 0,bsum = 0,hval,i,j,k,histidx;
				for (i = vb.r1; i <= vb.r2; i++) for (j = vb.g1; j <= vb.g2; j++)
				{
					for (k = vb.b1; k <= vb.b2; k++)
					{
						 histidx = getColIdx(i,j,k); hval = hist[histidx]||0;
						 ntot += hval; rsum += (m*hval*(i+0.5));
						 gsum += (m*hval*(j+0.5)); bsum += (m*hval*(k+0.5));
					};
				};
				vb._avg = ntot?[~~(rsum/ntot),~~(gsum/ntot),~~(bsum/ntot)]:(
				[
					~~(m*(vb.r1+vb.r2+1)/2), ~~(m*(vb.g1+vb.g2+1)/2), ~~(m*(vb.b1+vb.b2+1)/2)
				]);
			}
			return vb._avg;
		},
		include: function(px)
		{
			let vb = this, rval = px[0]>>rshift; gval = px[1]>>rshift; bval = px[2]>>rshift;
			return (rval >= vb.r1 && rval <= vb.r2 && gval >= vb.g1 && rval <= vb.g2 && bval >= vb.b1 && rval <= vb.b2);
		}
	};
	let CM = function()
	{
		this.vbs = new PQ(function(a,b)
		{ 
			return pv.order(a.vb.count()*a.vb.vol(),b.vb.count()*b.vb.vol()) 
		});
	};
	CM.prototype =
	{
		size: function() {return this.vbs.size()},
		push: function(vb){this.vbs.push({vb,color:vb.avg()})},
		palette: function()
		{
			return this.vbs.map(function(vb){return vb.color});
		},
		map: function(color)
		{
			let b = this.vbs; for (let i=0; i<b.size(); i++)
			{
				if (b.peek(i).vb.include(color)) return b.peek(i).color;
			};
			return this.nearest(color);
		},
		nearest: function(c)
		{
			let b = this.vbs,d1,color; for (let i=0; i<b.size(); i++)
			{
				let p = b.peek(i), d2 = sqrt
				(
					pow(c[0]-p.color[0],2)+pow(c[1]-p.color[1],2)+pow(c[1]-p.color[1],2)
				);
				if (d2 < d1|| d1 == null){d1 = d2; color = p.color};
			}
			return color;
		},
		forcebw: function()
		{
			let b = this.vbs; b.sort(function(a,b)
			{
				return pv.order(pv.sum(a.color),pv.sum(b.color))
			});
			let mst = b[0].color;
			if (mst[0] < 5 && mst[1] < 5 && mst[2] < 5) b[0].color = [0,0,0];
			let idx = b.length-1, hst = b[idx].color;
			if (hst[0] > 251 && hst[1] > 251 && hst[2] > 251) b[idx].color = [255,255,255];
		}
	};
	let getHist = function(pxs)
	{
		let h = new Array(1 << (3*bits)); pxs.forEach(function(px)
		{
			let [rv,gv,bv] = [px[0]>>rshift,px[1]>>rshift,px[2]>>rshift];
			let idx = getColIdx(rv,gv,bv); h[idx] = (h[idx]||0)+1;
		});
		return h;
	};
	let vbFromPxs = function(pxs,hist)
	{
		let rmin=999999,rmax=0,gmin=999999,gmax=0,bmin=999999,bmax=0,rval,gval,bval;
		pxs.forEach(function(px)
		{
			rval = px[0]>>rshift; gval = px[1]>>rshift; bval = px[2]>>rshift;
			if (rval < rmin) rmin = rval; else if (rval > rmax) rmax = rval;
			if (gval < gmin) gmin = gval; else if (gval > gmax) gmax = gval;
			if (bval < bmin) bmin = bval; else if (bval > bmax) bmax = bval;
		});
		return new VB(rmin,rmax,gmin,gmax,bmin,bmax,hist);
	};
	let medianCutApply = function(hist,vb)
	{
		if (!vb.count()) return; if (vb.count() == 1) return [vb.copy()];
		let [rw,gw,bw] = [vb.r2-vb.r1+1,vb.g2-vb.g1+1,vb.b2-vb.b1+1];
		let [total,partsum,awaitsum,maxw,i,j,k,sum,idx] = [0,[],[],pv.max([rw,gw,bw])];
		if (maxw == rw)
		{
			for (i = vb.r1; i <= vb.r2; i++)
			{
				sum = 0; for (j = vb.g1; j <= vb.g2; j++)
				{
					for (k = vb.b1; k <= vb.b2; k++)
					{
						idx = getColIdx(i,j,k);
						sum += (hist[idx]||0);
					};
				};
				total += sum; partsum[i] = total;
			};
		}
		else if (maxw == gw)
		{
			for (i = vb.g1; i <= vb.g2; i++)
			{
				sum = 0; for (j = vb.r1; j <= vb.r2; j++)
				{
					for (k = vb.b1; k <= vb.b2; k++)
					{
						idx = getColIdx(j,i,k);
						sum += (hist[idx]||0);
					};
				};
				total += sum; partsum[i] = total;
			};
		}
		else for (i = vb.b1; i <= vb.b2; i++)
		{
			sum = 0; for (j = vb.r1; j <= vb.r2; j++)
			{
				for (k = vb.g1; k <= vb.g2; k++)
				{
					idx = getColIdx(j,k,i); sum += (hist[idx]||0);
				};
			};
			total += sum; partsum[i] = total;
		};
		partsum.forEach(function(d,i){awaitsum[i] = total-d});
		function doCut(color)
		{
			let dim1 = color+'1', dim2 = color+'2',left,right,vb1,vb2,d2,count2=0;
			for (i = vb[dim1]; i <= vb[dim2]; i++)
			{
				if (partsum[i] > total/2)
				{
					vb1 = vb.copy(); vb2 = vb.copy();
					left = i-vb[dim1]; right = vb[dim2]-i;
					if (left <= right) d2 = Math.min(vb[dim2]-1,~~(i+right/2));
					else d2 = Math.max(vb[dim1],~~(i-1-left/2));
					while (!partsum[d2]) d2++; count2 = awaitsum[d2];
					while (!count2 && partsum[d2-1]) count2 = awaitsum[--d2];
					vb1[dim2] = d2; vb2[dim1] = vb1[dim2]+1;
					return [vb1,vb2];
				};
			};
		};
		return maxw == rw?doCut('r'):maxw == gw?doCut('g'):doCut('b');
	};
	let quantize = function(pxs,maxcolors)
	{
		if (!pxs.length||maxcolors < 2||maxcolors > 256)
		{
			return false;
		};
		let hist = getHist(pxs), histsize = 1 << (3*bits);
		let nColors = 0; hist.forEach(function(){nColors++});
		if (nColors <= maxcolors)
		{
			// XXX: generate the new colors from the hist and return
		};
		let vb = vbFromPxs(pxs,hist), pq = new PQ(function(a,b)
		{
			return pv.order(a.count(),b.count())
		});
		pq.push(vb);
		function iter(lh,target)
		{
			let colors = 1, ivs = 0, vb; while (ivs < maxIvs)
			{
				vb = lh.pop(); if (!vb.count())
				{
					lh.push(vb); ivs++; continue;
				};
				let b = medianCutApply(hist,vb),vb1 = b[0],vb2 = b[1];
				if (!vb1) return; lh.push(vb1); if (vb2)
				{
					lh.push(vb2); colors++;
				};
				if (colors >= target) return;
				if (ivs++ > maxIvs) return;
			};
		};
		iter(pq,maxcolors); let cm = new CM(), pq2 = new PQ(function(a,b)
		{ 
			return pv.order(a.count()*a.vol(),b.count()*b.vol()) 
		});
		while (pq.size()) pq2.push(pq.pop()); iter(pq2,maxcolors-pq2.size());
		while (pq2.size()) cm.push(pq2.pop()); return cm;
	};
	return {quantize};
})();
