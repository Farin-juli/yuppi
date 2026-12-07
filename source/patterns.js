let Patterns = (function(χ)
{
	let UTF = (
	{
		atob: function(χ){return decodeURIComponent(escape(atob(χ)))},
		btoa: function(χ){return btoa(unescape(encodeURIComponent(χ)))}
	});
	let baseUrl = 'https://github.com/Farin-juli/yuppi/tree/main', Text0 = χ, Text = χ+' '+χ;
	let viewBox = '0 0 32 32', xmlns = 'http://www.w3.org/2000/svg';
	let Icons = {list:null,option:{fill:'white'}};
	let Headline = 'A Nice Headline', svg = (
	{
		gplay: 'M7 27V5l20 11z',
		hstar: 'M16 22l0 0L16 4 6 28Zl0-9H3Z',
		star: 'M16 22l10 6L16 4 6 28Zl13-9H3Z',
		copy: 'M23 6H9V24H5V3H23Zm3 3V28H12V9',
		folder: 'M4 13H29ZM4 5h8l5 4H29V27H4Z',
		lshift: 'M13 20v8L5 16 13 4v8H27V20z',
		rshift: 'M19 12v-8L27 16 19 28v-8H5V12z',
		male: 'M15 15a6 6 0 112 0M4 28V22c8-6 17-6 25 0v6z',
		redo: 'M21 18S8 15 5 26c0 0-1-16 16-16V6l7 8-7 8V18z',
		undo: 'M11 18s13-3 16 8c0 0 1-16-16-16V6L4 14l7 8V18Z',
		trash: 'M6 11H24V26l-3 2H9L6 26ZM25 9H5V6H10l1-2h8l1 2h5Z',
		cross: 'M19 16l8 8-3 3-8-8-8 8-3-3 8-8L5 8 8 5l8 8 8-8 3 3Z',
		female: 'M22 9v6H10V9a6 6 0 1112 0M4 28V22c7-6 17-6 25 0v6Z',
		note: 'M26 3 9 9V22c-11 0-2 13 3 3V11L23 7V20c-11 0-3 13 3 3Z',
		flag: 'M5 29H7C7 2 8 3 5 3Zm3-8c8 0 18 0 18-5L27 6C22 8 19 8 8 4Z',
		image: 'M17 16c7-9 10-9 11 12H5c6-8 0-11 12-12ZM13 9a4 4 0 110-1Z',
		edit: 'M16 19ZL9 21l2-7L24 3l5 5ZM6 6V26H23V20l3-2V29H3V3H13L10 6Z',
		pencil: 'M6 21v5h5L22 16l-5-5L6 21ZM27 11c0-4-1-5-5-5L19 9l5 5 3-3Z',
		search: 'M19 13A1 1 0 009 14a1 1 0 0010-1Zm6 13-3 2-5-7a8 8 0 113-2Z',
		ex: 'M22 6h3l-6 9 9 12H21l-6-8-6 8H6l7-10L5 6h7l5 6zM22 25h2L11 8H9z',
		heart: 'M3 12c0 6 4 10 13 14 9-4 13-8 13-14S22 1 16 7C10 1 3 6 3 12z',
		key: 'M6 28h6l8-9-6-6-2 2v3H9v3H6Zm8-15a8 8 0 116 6Zm8-1a2 2 0 10-1-1Z',
		chart: 'M16 4V18H29c0 6-6 11-13 11C-1 29-1 4 16 4m2-1A12 12 0 0130 16H18Z',
		phone: 'M5 6c0 8 6 19 16 23l4-2 1-4-2-1-3-3-3 2c-3 0-7-6-7-9l3-3-3-6-4 1z',
		bank: 'M16 3 4 9v2H28V9m-6 5v9h4V14M4 29H28V25H4M14 14v9h4V14M7 14v9h4V14Z',
		facebook: 'M20 8h3V4h-4c-5 0-7 2-7 7v2H8v5h4v10h6V18h4l1-5H18V10a2 2 0 012-2z',
		home: 'M16 4A1 1 0 0015 4L2 15a1 1 0 001 1H7V28h6V20h6v8h6V16h4a1 1 0 001-1Z',
		audio: 'M25 11c3 3 3 7 0 11H23c2-4 2-7 0-11ZM13 22H7V11h6l7-6v8a4 4 0 010 7v8Z',
		tiktok: 'M21 11a12 12 0 007 2v-4a7 7 0 01-7-6h-5v18a3 3 0 11-4-2v-5a8 8 0 109 8z',
		protect: 'M15 3 27 7v8A16 16 0 0116 29 16 16 0 015 15V7ZM9 17l7 5 8-10-3-2-6 8-4-3Z',
		bulb: 'M16 21A4 4 0 1016 3ZM16 3a4 4 0 100 18ZM12 20v3c1 1 7 1 8 0V20Zm0 5 1 3h6l1-3Z',
		ok: 'M3 16C3 9 9 3 16 3S29 9 29 16 23 29 16 29 3 23 3 16Zm6 1 5 5L24 12l-2-2-8 8-3-3Z',
		mpin: 'M17 10a4 4 0 11-2 0Zm9 3A10 10 0 006 13c0 6 6 13 10 15a1 1 0 001 0c3-2 9-9 9-15Z',
		cart: 'M4 6H9l1 2H28L24 18H12l-1 3H26v2H9l1-5L7 8H4ZM9 28a2 2 0 111 0Zm15 0a2 2 0 111 0Z',
		eye: 'M14 8a6 6 0 104 0ZM5 16c4-9 18-9 22 0-5 8-16 8-22 0ZM3 16c6 12 21 12 26 0C26 3 7 3 3 16Z',
		chat: 'M4 14 3 13V5L4 4H16l1 1v8l-1 1H11v4L7 14Zm24 8 1-1V11l-1-1H19v4l-2 2H14v5l1 1h3v4l4-4Z',
		linkedin: 'M11 26H7V10h4zm15 0h-4v-9c0-3-5-2-5 0v9h-4V10h4v3c-1-3 8-5 9 1zM11 7a2 2 0 110-1z',
		mobile: 'M9 28c-2 0-3 0-3-3V4A1 1 0 017 3H25a1 1 0 011 1V25c0 3-1 3-3 3ZM23 6H9V25h4V23h6v2h4Z',
		like: 'm21 27-11-3v-9l6-5c3-2 3-4 6-5 5 1-2 8-2 8 0 1 7 0 6 3 0-1-2 11-5 11zM9 14l-3 0 0 11 3 0z',
		share: 'M13 15a4 4 0 100 1Zm-2-3 2 2 8-5-1-2ZM21 23l-1 2-9-6 2-2Za4 4 0 11-1 2ZM20 7a4 4 0 111 2Z',
		edu: 'M27 11 16 6 5 11l11 5Zm3-2v8H27V13L16 19 3 13V9L16 3Zm-8 9 3-1v7l-9 5-9-5V17l3 1v5l6 3 6-3Z',
		telegram: 'M12 25V19l10-7c1-1 0-3-2-2L9 17 4 16c-1 0-2-2 1-3L23 5c4-1 4-1 4 3L26 26s0 2.5-3 1l-7-5-4 3Z',
		email: 'M6 12l10 6 10-6L16 7Zm22 1V25a2 2 0 01-2 2H6A2 2 0 014 25V13c0-2 0-2 1-3L16 4l11 6c1 1 1 1 1 3z',
		apple: 'M26 20c1 4-4 11-9 8H15C7 32 4 18 6 12a6 6 0 019-3h2a6 6 0 019 2c-6 0-6 9 0 9ZM20 2 15 7h3l3-5z',
		whatsapp: 'M10 27A13 13 0 105 22L3 28Zm15-6v1l-4 3c-8-2-10-5-11-7-2-4-3-6 0-9h1l3 3-1 3c1 3 3 4 6 5l2-2h1Z',
		doc: 'M9 11V9h7v2Zm0 4V13H22v2Zm13 8V21H9v2ZM9 19V17H22v2Zm18 9H5V3H22l5 5ZM21 9h4L21 5Zm4 2H19V5H7V26H25Z',
		info: 'M8 25l-4 4V7C4 5 6 3 8 3h16c2 0 4 2 4 4v14c0 2-2 4-4 4zM17 7a1 1 0 00-2 3 1 1 0 002-3zm-3 5v9l4 0v-9z',
		baggage: 'M8 27V8h3c0-3 0-3 5-3s5 0 5 3h3V27ZM3 9 7 8V27c-4 0-4-1-4-3ZM25 8V27c4 0 4 0 4-3V9ZM12 8h8V6H12Z',
		print: 'M23 10H9V3H23Zm1 6 1-1-1-1-1 1 1 1ZM22 27V20H10v6H20Zm2-15c2 0 4 2 4 4v7H24v5H8V23H4V16c0-2 2-4 4-4H24Z',
		service: 'M4 20H15v2H12v3h3v2H7V25h3V22H2V7H15V9H4Zm26 7-2 2H19l-2-2V5a2 2 0 012-2h9a2 2 0 012 2ZM28 6H19V25h9Z',
		devices: 'M25 3H3V21h8v3H9L8 26h7V19H6V5H22V9h3Zm-7 8-1 1V26a2 2 0 002 2h8a2 2 0 001-2V12l-1-1Zm8 2V26H19V13Z',
		opnew: 'M25 25H7V7h9V5H7A2 2 0 005 7V25c0 1 0 2 1.5 2h19C27 27 27 26 27 25V16H25ZM19 5V7h4L12 18l2 2L25 9v4h2V5Z',
		headphone: 'M26 19C28 6 22 4 16 4S4 6 6 19L4 20l1 6H8l4 2-1-11-3 2C5 8 12 6 16 6s10 2 8 13l-3-2-1 11 4-2h3l1-6Z',
		clock: 'M22 14l2-2C19 3 6 7 6 16s13 14 18 4l3 2C19 35 3 28 3 16S19-1 26 10l2-2v6Zm-8 1c0-8 2-8 2 1 6 3 5 5-2 1Z',
		microphone: 'M7 12c0 4 2 12 8 12v2H11v2H21V26H17V24c6 0 8-8 8-12H23C23 26 9 26 9 12m2 3c0 8 10 8 10 0V5c0-3-10-3-10 0Z',
		dancer: 'M10 6l3-2-2-2L8 3Zm5 5a3 3 0 111-1Zm-2 2 1 6c-6 4-6 4-2 11l3-1-2-6c5-3 4-1 7 4 1 2 7 2-1-8V14l5-2c2-1 1-3-2-3Z',
		couple: 'M20 7A2 2 0 1019 7ZM9 7A2 2 0 108 7ZM6 28V19H4V10c2-2 7-2 9 0v9H11v9Zm11 0V12c-4 0-4-3 2-3 4 0 5 0 7 10H22v9Z',
		van: 'M6 7C3 7 3 8 3 10V24H6c0 5 7 5 7 0h6c0 5 7 5 7 0h3V15l-4-2-3-6ZM17 9h4l2 4H17ZM9 26a2 2 0 111 0m12 0a2 2 0 111 0z',
		hand: 'M24 25v3H10V25h2L6 11c2-2 3-2 6 5L9 6l3-1 3 9-2-9 3-1 2 9c0-9 1-9 4-9V17c-4 0-6 2-5 4 0-3 3-3 5-3 3-4 4-4 5-2l-5 9Z',
		server: 'M8 27h4V25H8ZM6 23H26v5H6Zm0-6H26v5H6ZM11 4H21l5 6H6Zm1 9H8v2h4Zm14-2v5H6V11ZM19 21a1 1 0 10-1 0Zm3 0a1 1 0 10-1 0Z',
		team: 'M22 27V18c2-1 6-1 6 9ZM9 27H3c0-10 4-10 6-9ZM21 17c-3-3-8-3-11 0V27H21m3-11a3 3 0 10-1 0M7 16a3 3 0 111 0m7-3a4 4 0 111 0Z',
		link: 'M8 15c-10 9 1 16 6 11 8-8 8-8 4-13l-2 2c3 3 2 3-4 9-3 3-9-1-2-7Zm16 2C34 8 23 1 18 6c-8 8-8 8-4 13l2-2c-3-3-2-3 4-9 3-3 9 1 2 7Z',
		watch: 'M14 18c5 3 8 2 2-1 0-7-2-7-2 0Zm9-8H8V23H23Zm0-2 4 2V23l-4 2c-1 4 0 4-3 4H11c-3 0-2 0-3-4L4 23V10L8 8c1-5 0-5 3-5h9c3 0 2 0 3 5Z',
		steps: 'M22 16h2V13h2v3h2l-3 3Zm-6-6V8H13V6h3V4l3 3Zm-6 6H8v3H6V16H4l3-3Zm14 5a4 4 0 102 0ZM8 11A4 4 0 106 11ZM3 29h8V21H3ZM25 3l5 8H20Z',
		shake: 'M25 21c1 1-2 3-4 2 1 2-2 3-4 2 0 2-2 3-7-4H3V9h8l3-2h2l-4 3c-6 4 1 10 6 4ZM16 8c5-3 6 1 9 3h4V21H27l-8-8c1-2-1-2-4 1-2 2-6 0-3-3z',
		clip: 'M18 7 7 19c-3 3 4 10 8 6L25 14l2 1L17 26c-6 7-16-3-12-8L16 6c5-6 13 1 9 6L15 23c-3 4-9-1-6-4L19 8l2 1L11 20c-1 1 1 3 2 2L23 11c2-3-2-7-5-4z'
	});
	let [sources,map,frame,asrcs,SVG,IMG,img16x9,imageb64] = (
	[
		[], new Map(),
		/* frame */ function(c,χ,y,z)
		{
			let clasz = ['yr-frame'].concat(!y?[]:[y]); 
			return (
			{
				tagName: 'layer', children: z, attributes: (
				{
					type: c, 'data-tag': χ, class: clasz.join(' ')
				}),
				addEventListener: {click: function(e)
				{
					e.stopPropagation();
					let tag = this.getAttribute('data-tag');
					if (tag != 'Pattern') return /* not clipboard */;
					this.parentNode.removeChild(this);
				}}
			});
		},
		/* asrcs */ function(χ)
		{
			let y = grid(null); return [
			{
				tagName: 'source', attributes:(
				{
					media:'(max-width:'+y[2].w+'px)'
				})
			},
			{
				tagName: 'source', attributes: (
				{
					media:'(max-width:'+y[1].w+'px)'
				})
			},
			Object.assign({tagName: 'source'},!χ?null:({attributes:
			{
				type: 'image/svg+xml', srcset: χ, 'data-src': χ
			}})),
			{
				tagName:'img', attributes: (
				{
					alt:'', onload: "((e)=>{let w=e.naturalWidth,h=e.naturalHeight,r=w/(h+1);e.setAttribute('w',w);e.setAttribute('h',h);e.setAttribute('class',r<.75?'tall':r>1.25?'wide':'square')})(this)"
				})
			}];
		},
		/* SVG */ function(χ,z)
		{
			let attributes = Object.assign({d:χ},!z?null:z);
			return (
			{
				tagName: 'svg', attributes: {viewBox,xmlns},
				children: [{tagName: 'path', attributes}]
			});
		},
		/* IMG */ function(χ,z)
		{
			return asrcs(imageb64(SVG(χ,z)));
		},
		/* img16x9 */ function(χ)
		{
			return (
			{
				tagName: 'svg', attributes: (
				{
					width: '100%', height: '100%',
					x: 0, y: 0, xmlns, viewBox: '0 0 160 90'
				}),
				children: [
				{
					tagName: 'g', children: [
					{
						tagName: 'rect', attributes: (
						{
							rx: 0, ry: 0, width: '100%', height: '100%', style: (
							{
								fill: '#abc', stroke: '#89b','stroke-width': 0
							})
						})
					},
					{
						tagName: 'line', attributes: (
						{
							x1:'1%',y1:'1%',x2:'99%',y2:'99%', style: (
							{
								stroke: '#bcde', 'stroke-width': 0.5
							})
						})
					},
					{
						tagName: 'line', attributes: (
						{
							x1:'1%',y1:'99%',x2:'99%',y2:'1%', style: (
							{
								stroke: '#bcde', 'stroke-width': 0.5
							})
						})
					},
					{
						tagName: 'text', attributes: (
						{
							class: 'text', x: '80', y: '45', 'text-anchor': 'middle',
							'alignment-baseline': 'middle', style: (
							{
								fill: '#67a', 'font-size': '1rem',
								'font-family': 'system-ui',
								'font-variant': 'small-caps'
							})
						}),
						children: [TN(χ)]
					}]
				}]
			});
		},
		/* imageb64 */ function(χ)
		{
			let pre = 'data:image/svg+xml;base64,';
			return pre+UTF.btoa(yasm(χ).outerHTML);
		}
	]);
	let accordion = (
	{
		tagName: 'accordion', attributes: (
		{
			id: 'acc', class: 'grid-12 left padding-p125X'
		}),
		children: [
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('clipboard')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'clipboard', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y pos-relative padding-2X'
				}),
				children: [
				{
					tagName: 'input', attributes: (
					{
						class: 'pos-absolute pos-right',
						type: 'color', value: '#ffffff', style:(
						{
							border:0, width:'1.5rem', height:'1.25rem'
						})
					}),
					addEventListener:
					{
						click: function(e){e.stopPropagation()},
						change: function(e)
						{
							let child,icons; e.stopPropagation();
							Icons.option.fill = e.target.value;
							icons = body.getElementById('icons');
							(child = icons.firstChild).innerHTML = '';
							Icons.list.forEach(function($,i)
							{
								let x; if (i == 0); else 
								{
									$.setAttribute('draggable',true);
									let [name,_] = (x=$.getAttribute('name')).split('.');
									$.setAttribute('src',imageb64(SVG(svg[name],Icons.option)));
									child.appendChild(yasm($));
								};
							});
						}
					}
				},
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [TN('Icons')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'icons', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('headline')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'headline', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('texts')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'text', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('anchors')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'anchor', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [TN('Navigation')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'nav', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('images'),TN(' & Videos')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'image', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [TN('Teasers')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'teaser', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [TN('Teaser-Layers'),TN(' '),ʧ.TN('fullwidth')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'teaser-layer', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [TN('Teaser-Layers-2'),TN(' '),ʧ.TN('fullwidth')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'teaser-layer2', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('other'),TN(' Layers '),ʧ.TN('fullwidth')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'layer', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('masonry'),TN(' ('),ʧ.TN('galleries'),TN(')')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'masonry', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('fees'),TN(' '),ʧ.TN('fullwidth')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'fee-layer', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('mcolumn')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'mcolumn', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('enum')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'enum', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('specials')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'special', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [TN('Sliders')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'slider', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [TN('Footers')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'footer', class: 'grid-12 sheet'
				})
			}]
		},
		{
			tagName: 'squeeze', attributes: (
			{
				class: 'grid-12 before'
			}),
			children: [
			{
				tagName: 'input', attributes: (
				{
					type: 'radio'
				})
			},
			{
				tagName: 'label', attributes: (
				{
					class: 'grid-12 left middle-Y padding-2X'
				}),
				children: [
				{
					tagName: 'h4', attributes: (
					{
						class: 'grid-12'
					}),
					children: [ʧ.TN('forms')]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					id: 'form', class: 'grid-12 sheet'
				})
			}]
		}]
	});
	Icons.list = [
	{
		tagName: 'var' /* Firefox workaround */
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'chat.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'like.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'hand.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'shake.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'eye.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'key.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'male.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'female.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'couple.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'team.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'dancer.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'bulb.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'heart.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'image.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'doc.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'share.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'clip.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'link.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'note.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'flag.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'protect.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'info.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'edu.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'ok.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'edit.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'trash.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'print.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'cross.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'chart.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'search.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'clock.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'phone.svg',
			src: imageb64(SVG(svg.phone,Icons.option))
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'pencil.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'headphone.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'microphone.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'audio.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'mobile.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'copy.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'steps.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'lshift.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'rshift.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'undo.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'redo.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'opnew.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'star.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'hstar.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'folder.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'mpin.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'cart.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'baggage.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'van.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'email.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'home.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'service.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'devices.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'watch.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'server.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'bank.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'gplay.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'apple.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'facebook.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'ex.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'linkedin.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'telegram.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'whatsapp.svg'
		})
	},
	{
		tagName: 'img', attributes: (
		{
			name: 'tiktok.svg'
		})
	}];
	let patterns = (
	[
/*
oooo Formulare
		frame('form','Form (Jotform)', 'grid-12', [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12'
			}),
			children: [
			{
				tagName: 'iframe', attributes: (
				{
					class: 'grid-12',
					id: 'jf-211512901451039',
					onload: 'jfinstall(this)',
					frameborder: 0, scrolling: 'no',
					src: 'https://eu.jotform.com/form/211512901451039',
	//				src: 'https://form.jotform.com/231833647765365',
					allowtransparency: true, style: (
					{
						border: 'none', height: '100px',
						'min-width': '100%', 'max-width': '100%'
					})
				})
			}]
		}]),
*/
		frame('icons','Icons', 'grid-12 icons', Icons.list.map(function($,i)
		{
			let x; if (i == 0); else 
			{
				$.setAttribute('draggable',true);
				let [name,_] = (x=$.getAttribute('name')).split('.');
				$.setAttribute('src',imageb64(SVG(svg[name],Icons.option)));
			}
			return $;
		})),
		frame('image','Icon', 'grid-06 middle-XY use-icon-96px', [
		{
			tagName: 'picture', attributes: (
			{
				class: 'grid-12 icon'
			}),
			children: IMG(svg.like,{fill:'black'})
		}]),
		frame('image','Icon','grid-06 middle-XY use-icon-96px', [
		{
			tagName: 'picture', attributes: (
			{
				class: 'grid-12 icon overflow-hide circle bc-secondary'
			}),
			children: IMG(svg.like,{fill:'black'})
		}]),
/*
		frame('image','Audio','grid-06', [
		{
			tagName: 'video', attributes: (
			{
				loop: false, controls: true, preload: 'metadata',
				class: 'grid-06', style: {height:'5rem'}
			}),
			children: [
			{
				tagName:'source', attributes: (
				{
					type: 'audio/mp3', media: 'all',
					src: [baseUrl,'medias/Coldplay-Dont-Panic.mp3'].join('/')
				})
			}]
		}]),
*/
		frame('image','Picture', 'grid-06', [
		{
			tagName: 'picture', attributes: (
			{
				class: 'grid-12'
			}),
			children: asrcs()
		}]),
		frame('image','Picture','grid-06', [
		{
			tagName: 'picture', attributes: (
			{
				class: 'grid-12 overflow-hide ellipse'
			}),
			children: asrcs()
		}]),
		frame('image','Video','grid-12', [
		{
			tagName: 'video', attributes: (
			{
				loop: true,
				controls: true,
				preload: 'metadata',
				poster: [baseUrl,'medias/video.svg'].join('/'),
				class: 'grid-12'
			}),
			children: [
			{
				tagName:'source', attributes: (
				{
					type: 'video/mp4', media: 'all',
					src: [baseUrl,'medias/video.mp4'].join('/')
				})
			}]
		}]),
		frame('headline','H1','padding-X middle-Y', [
		{
			tagName: 'h1', attributes: (
			{
				class: 'grid-12'
			}),
			children: [
			{
				nodeType: 3, content: Headline
			}]
		}]),
		frame('headline','H2','padding-X middle-Y', [
		{
			tagName: 'h2', attributes: (
			{
				class: 'grid-12'
			}),
			children: [
			{
				nodeType: 3, content: Headline
			}]
		}]),
		frame('headline','H3','padding-X middle-Y', [
		{
			tagName: 'h3', attributes: (
			{
				class: 'grid-12'
			}),
			children: [
			{
				nodeType: 3, content: Headline
			}]
		}]),
		frame('headline','H4','padding-X middle-Y', [
		{
			tagName: 'h4', attributes: (
			{
				class: 'grid-12'
			}),
			children: [
			{
				nodeType: 3, content: Headline
			}]
		}]),
		frame('headline','H5','padding-X middle-Y', [
		{
			tagName: 'h5', attributes: (
			{
				class: 'grid-12'
			}),
			children: [
			{
				nodeType: 3, content: Headline
			}]
		}]),
		frame('headline','H6','padding-X middle-Y', [
		{
			tagName: 'h6', attributes: (
			{
				class: 'grid-12'
			}),
			children: [
			{
				nodeType: 3, content: Headline
			}]
		}]),
		frame('text','Text',null, [
		{
			tagName: 'text', attributes: (
			{
				class: 'grid-12 padding-XY'
			}),
			children: [
			{
				nodeType: 3, content: Text
			}]
		}]),
		frame('text','Text','padding-X', [
		{
			tagName: 'text', attributes: (
			{
				class: 'grid-12 left display-flex middle-Y use-icon-32px icon before checkmark padding-p125Y'
			}),
			children: [
			{
				nodeType: 3, content: Text
			}]
		}]),
		frame('text','Text','padding-X', [
		{
			tagName: 'text', attributes: (
			{
				class: 'grid-12 left display-flex middle-Y use-icon-32px icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
			}),
			children: [
			{
				nodeType: 3, content: Text
			}]
		}]),
		frame('text','Cite','padding-X', [
		{
			tagName: 'cite', attributes: (
			{
				class: 'grid-12 left padding-XY'
			}),
			children: [
			{
				nodeType: 3, content: Text
			}]
		}]),
		frame('text','Cite','padding-X', [
		{
			tagName: 'cite', attributes: (
			{
				class: 'grid-12 shape b left padding-XY'
			}),
			children: [
			{
				nodeType: 3, content: Text
			}]
		}]),
		frame('anchor','Anchor (+utf-icon)', 'grid-06 middle-XY', [
		{
			tagName: 'a', attributes: (
			{
				href: '#',
				tabindex: 0,
				target: '_self',
				rel: 'noopener',
				class: 'grid-04 c-secondary middle-Y'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 middle-Y utf-icon before u27a7'
				}),
				children: [
				{
					nodeType: 3, content: 'Get more details'
				}]
			}]
		}]),
		frame('anchor','Anchor (+utf-icon)','grid-06 middle-XY', [
		{
			tagName: 'a', attributes: (
			{
				href: '#',
				tabindex: 0,
				target: '_self',
				rel: 'noopener',
				class: 'grid-04 c-secondary middle-Y'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 middle-Y utf-icon after u27a7'
				}),
				children: [
				{
					nodeType: 3, content: 'Get more details'
				}]
			}]
		}]),
		frame('anchor','Anchor', 'grid-06 middle-XY', [
		{
			tagName: 'a', attributes: (
			{
				href: '#',
				tabindex: 0,
				target: '_self',
				rel: 'noopener',
				class: 'grid-04 as-button shape middle-XY'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 middle-Y utf-icon padding-X'
				}),
				children: [
				{
					nodeType: 3, content: 'Read more'
				}]
			}]
		}]),
		frame('anchor','Anchor (+utf-icon)','grid-06 middle-XY', [
		{
			tagName: 'a', attributes: (
			{
				href: '#', tabindex: 0, target: '_self', rel: 'noopener',
				class: 'grid-04 as-button shape middle-XY'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 middle-Y utf-icon before u2706'
				}),
				children: [
				{
					nodeType: 3, content: 'Read more'
				}]
			}]
		}]),
		frame('anchor','Anchor (+utf-icon)','grid-06 middle-XY', [
		{
			tagName: 'a', attributes: (
			{
				href: '#', tabindex: 0, target: '_self', rel: 'noopener',
				class: 'grid-04 as-button shape middle-XY'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 middle-Y utf-icon before u27a7'
				}),
				children: [
				{
					nodeType: 3, content: 'Read more'
				}]
			}]
		}]),
		frame('anchor','Anchor (+utf-icon)','grid-06 middle-XY', [
		{
			tagName: 'a', attributes: (
			{
				href: '#', tabindex: 0, target: '_self', rel: 'noopener',
				class: 'grid-04 as-button shape middle-XY'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
				}),
				children: [
				{
					nodeType: 3, content: 'Read more'
				}]
			}]
		}]),
		frame('anchor','Anchor (+icon)','grid-06 middle-XY', [
		{
			tagName: 'a', attributes:
			{
				href: '#', tabindex: 0, target: '_self', rel: 'noopener',
				class: 'grid-03 as-button shape middle-XY'
			},
			children: [
			{
				tagName: 'picture', attributes: (
				{
					class: 'grid-12 icon use-icon-32px'
				}),
				children: IMG(svg.like,{fill:'white'})
			},
			{
				tagName: 'text', attributes:
				{
					class: 'grid-12 middle-Y utf-icon after u27a7 padding-p75X'
				},
				children: [
				{
					nodeType: 3, content: 'Read more'
				}]
			}]
		}]),
		frame('anchor','Anchor (+image)','grid-06 middle-XY', [
		{
			tagName: 'a', attributes: (
			{
				href: '#', tabindex: 0, target: '_self', rel: 'noopener',
				class: 'grid-04 middle-Y padding-p25Y'
			}),
			children: [
			{
				tagName: 'picture', attributes: (
				{
					class: 'grid-12'
				}),
				children: asrcs()
			}]
		}]),
		frame('anchor','Anchor', 'grid-06 middle-XY', [
		{
			tagName: 'a', attributes: (
			{
				href: '#', tabindex: 0, target: '_self', rel: 'noopener',
				class: 'grid-04 middle-Y padding-p5Y'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 middle-Y'
				}),
				children: [
				{
					nodeType: 3, content: 'Simple Link To Anywhere'
				}]
			}]
		}]),
		frame('anchor','Anchor', 'grid-06 middle-XY', [
		{
			tagName: 'a', attributes: (
			{
				type: 'fixed', href: '#', tabindex: 0,
				target: '_self', rel: 'noopener', target: '_self',
				style: {right:'0.5rem',bottom:'0.5rem'},
				class: 'grid-03 pos-fixed use-icon-40px icon circle overflow-hide middle-XY bc-secondary glass overlap-9'
			}),
			children: [
			{
				tagName: 'svg', attributes: (
				{
					viewBox, xmlns, style: {width:'100%',height:'100%'}
				}),
				children: [
				{
					tagName: 'path', attributes: (
					{
						d: 'M9 20l7-5 7 5 2-3-9-6-9 6z'
					})
				}]
			}]
		}]),
		frame('nav','Navigation (heterogen)', 'grid-12 middle-X hetero', [
		{
			tagName: 'layer', attributes:
			{
				class: 'grid-12 nav-height pos-sticky pos-top-left middle-Y flow-row overlap-9 padding-p5X bc-secondary'
			},
			children: [
			{
				tagName: 'layer', attributes:
				{
					class: 'grid-02 left middle-Y flow-row',
					style: 'min-width: 19rem'
				},
				children: [
				{
					tagName: 'picture', attributes: (
					{
						class: 'grid-01 middle-Y icon use-icon-32px'
					}),
					children: IMG(svg.dancer,{fill:'white'})
				},
				{
					tagName: 'text', attributes:
					{
						class: 'grid-01 left fw-600 c-light',
						style: '--fs-text: 1.25rem'
					},
					children: [
					{
						nodeType: 3, content: 'My Company'
					}]
				}]
			},
			{
				tagName: 'nav', attributes:
				{
					id: 'nav-handle', type: 'hetero',
					class: 'group-10 pos-absolute pos-top-right middle-X overlap-10'
				},
				children: [
				{
					tagName: 'label', attributes:
					{
						class: 'group-01 nav-label pos-absolute middle-XY use-icon-32px'
					},
					children: [
					{
						tagName: 'a', attributes:
						{
							href: '#dummy', class: 'nav-icon-close',
							onclick: '(function(e){if(e=e.parentNode)e.classList.remove(\"target\");return false})(this)'
						},
						children: [
						{
							tagName: 'svg', attributes:
							{
								viewBox, class: 'icon'
							},
							children: [
							{
								tagName: 'path', attributes:
								{
									d: 'M25 7l-18 18M7 7l18 18'
								}
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#nav-handle', class: 'nav-icon-open',
							onclick: '(function(e){if(e=e.parentNode)e.classList.add(\"target\");return false})(this)'
						},
						children: [
						{
							tagName: 'svg', attributes:
							{
								viewBox, class: 'icon'
							},
							children: [
							{
								tagName: 'path', attributes:
								{
									d: 'M5 10h22M5 16h22M5 22h22'
								}
							}]
						}]
					}]
				},
				{
					tagName: 'layer', attributes:
					{
						class: 'group-12 nav-grid middle-Y'
					},
					children: [
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-12 shape-nav left middle-Y padding-2X padding-Y'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: 'Home'
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-12 shape-nav left middle-Y padding-2X padding-Y'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: 'Prodcuts'
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-12 shape-nav left middle-Y padding-2X padding-Y'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: 'Pricing'
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-12 shape-nav left middle-Y padding-2X padding-Y'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: 'Privacy policies'
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-12 shape-nav left middle-Y padding-2X padding-Y'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: 'Imprint'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('nav','Navigation (hamburger)', 'grid-12 hamburger2 middle-X', [
		{
			tagName: 'layer', attributes:
			{
				class: 'grid-12 nav-height pos-sticky pos-top-left flow-row middle-Y overlap-9 padding-p5X bc-primary'
			},
			children: [
			{
				tagName: 'layer', attributes:
				{
					class: 'grid-02 left middle-Y flow-row',
					style: 'min-width: 19rem'
				},
				children: [
				{
					tagName: 'picture', attributes: (
					{
						class: 'grid-01 middle-Y icon use-icon-32px'
					}),
					children: IMG(svg.dancer,{fill:'white'})
				},
				{
					tagName: 'text', attributes:
					{
						class: 'grid-01 left fw-600 c-light',
						style: '--fs-text: 1.25rem'
					},
					children: [
					{
						nodeType: 3, content: '{My Company}'
					}]
				}]
			},
			{
				tagName: 'nav', attributes:
				{
					class: 'group-04 pos-absolute right overlap-10 pos-top-right',
					id: 'nav-handle'
				},
				children: [
				{
					tagName: 'label', attributes:
					{
						class: 'goup-01 nav-label pos-absolute middle-XY use-icon-32px'
					},
					children: [
					{
						tagName: 'a', attributes:
						{
							href: '#dummy', class: 'nav-icon-close',
							onclick: '(function(e){if(e=e.parentNode)e.classList.remove(\"target\");return false})(this)'
						},
						children: [
						{
							tagName: 'svg', attributes:
							{
								viewBox, class: 'icon'
							},
							children: [
							{
								tagName: 'path', attributes:
								{
									d: 'M25 7l-18 18M7 7l18 18'
								}
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#nav-handle', class: 'nav-icon-open',
							onclick: '(function(e){if(e=e.parentNode)e.classList.add(\"target\");return false})(this)'
						},
						children: [
						{
							tagName: 'svg', attributes:
							{
								viewBox, class: 'icon'
							},
							children: [
							{
								tagName: 'path', attributes:
								{
									d: 'M3 8h26M3 16h26M3 24h26'
								}
							}]
						}]
					}]
				},
				{
					tagName: 'layer', attributes:
					{
						class: 'grid-12 left nav-grid max-width-24'
					},
					children: [
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0, target: '_self', rel: 'noopener',
							class: 'grid-12 shape-nav middle-Y padding-2X padding-Y'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: 'Home'
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							class: 'grid-12 shape-nav middle-Y padding-2X padding-Y',
							href: '#', tabindex: 0, target: '_self', rel: 'noopener'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: 'Products'
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0, target: '_self', rel: 'noopener',
							class: 'grid-12 shape-nav middle-Y padding-2X padding-Y'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: 'Privacy policy'
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0, target: '_self', rel: 'noopener',
							class: 'grid-12 shape-nav middle-Y padding-2X padding-Y'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: 'Imprint'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('nav','Navigation (hamburger)', 'grid-12 hamburger1 middle-X', [
		{
			tagName: 'layer', attributes:
			{
				class: 'grid-12 nav-height pos-sticky pos-top-left flow-row middle-Y overlap-9 padding-p5X bc-primary'
			},
			children: [
			{
				tagName: 'layer', attributes:
				{
					class: 'grid-02 left middle-Y flow-row',
					style: 'min-width: 19rem'
				},
				children: [
				{
					tagName: 'picture', attributes: (
					{
						class: 'grid-01 middle-Y icon use-icon-32px'
					}),
					children: IMG(svg.dancer,{fill:'white'})
				},
				{
					tagName: 'text', attributes:
					{
						class: 'grid-01 left fw-600 c-light',
						style: '--fs-text: 1.25rem'
					},
					children: [
					{
						nodeType: 3, content: '{My Company}'
					}]
				}]
			},
			{
				tagName: 'nav', attributes:
				{
					class: 'group-04 pos-absolute right overlap-10 pos-top-right',
					id: 'nav-handle'
				},
				children: [
				{
					tagName: 'label', attributes:
					{
						class: 'group-01 nav-label pos-absolute middle-XY use-icon-32px'
					},
					children: [
					{
						tagName: 'a', attributes:
						{
							href: '#dummy', class: 'nav-icon-close',
							onclick: '(function(e){if(e=e.parentNode)e.classList.remove(\"target\");return false})(this)'
						},
						children: [
						{
							tagName: 'svg', attributes:
							{
								viewBox, class: 'icon'
							},
							children: [
							{
								tagName: 'path', attributes:
								{
									d: 'M25 7l-18 18M7 7l18 18'
								}
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#nav-handle', class: 'nav-icon-open',
							onclick: '(function(e){if(e=e.parentNode)e.classList.add(\"target\");return false})(this)'
						},
						children: [
						{
							tagName: 'svg', attributes:
							{
								viewBox, class: 'icon'
							},
							children: [
							{
								tagName: 'path', attributes:
								{
									d: 'M3 8h26M3 16h26M3 24h26'
								}
							}]
						}]
					}]
				},
				{
					tagName: 'layer', attributes:
					{
						class: 'grid-12 left nav-grid use-icon-64px'
					},
					children: [
					{
						tagName: 'layer', attributes:
						{
							class: 'grid-12', style: 'color: white'
						},
						children: [
						{
							tagName: 'a', attributes:
							{
								class: 'grid-02 shape-nav padding-2X padding-2Y',
								href: '#',
								tabindex: 0,
								target: '_self',
								rel: 'noopener'
							},
							children: [
							{
								tagName: 'layer', attributes:
								{
									class: 'grid-12 middle-X'
								},
								children: [
								{
									tagName: 'picture', attributes: (
									{
										class: 'grid-01 middle-Y icon'
									}),
									children: IMG(svg.home,{fill:'white'})
								},
								{
									tagName: 'text', attributes:
									{
										class: 'grid-12'
									},
									children: [
									{
										nodeType: 3, content: 'Home'
									}]
								}]
							}]
						},
						{
							tagName: 'a', attributes:
							{
								class: 'grid-02 shape-nav padding-2X padding-2Y',
								href: '#', tabindex: 0, target: '_self', rel: 'noopener'
							},
							children: [
							{
								tagName: 'layer', attributes:
								{
									class: 'grid-12 middle-X'
								},
								children: [
								{
									tagName: 'picture', attributes: (
									{
										class: 'grid-01 middle-Y icon'
									}),
									children: IMG(svg.service,{fill:'white'})
								},
								{
									tagName: 'text', attributes:
									{
										class: 'grid-12'
									},
									children: [
									{
										nodeType: 3, content: 'Services'
									}]
								}]
							}]
						}]
					},
					{
						tagName: 'layer', attributes:
						{
							class: 'grid-12'
						},
						children: [
						{
							tagName: 'a', attributes:
							{
								class: 'grid-02 shape-nav padding-2X padding-2Y',
								href: '#', tabindex: 0, target: '_self', rel: 'noopener'
							},
							children: [
							{
								tagName: 'layer', attributes:
								{
									class: 'grid-12 middle-X'
								},
								children: [
								{
									tagName: 'picture', attributes: (
									{
										class: 'grid-01 middle-Y icon'
									}),
									children: IMG(svg.protect,{fill:'white'})
								},
								{
									tagName: 'text', attributes:
									{
										class: 'grid-12'
									},
									children: [
									{
										nodeType: 3, content: 'Datenschutz'
									}]
								}]
							}]
						},
						{
							tagName: 'a', attributes:
							{
								class: 'grid-02 shape-nav padding-2X padding-2Y',
								href: '#', tabindex: 0, target: '_self', rel: 'noopener'
							},
							children: [
							{
								tagName: 'layer', attributes:
								{
									class: 'grid-12 middle-X'
								},
								children: [
								{
									tagName: 'picture', attributes: (
									{
										class: 'grid-01 middle-Y icon'
									}),
									children: IMG(svg.info,{fill:'white'})
								},
								{
									tagName: 'text', attributes:
									{
										class: 'grid-12'
									},
									children: [
									{
										nodeType: 3, content: 'Impressum'
									}]
								}]
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('teaser','Teaser (grid-03)', 'grid-04', [
		{
			tagName: 'teaser', attributes: (
			{
				class: 'grid-03 left padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 padding-Y'
				}),
				children: [
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-12'
					}),
					children: [
					{
						tagName: 'picture', attributes: (
						{
							class: 'grid-12'
						}),
						children: asrcs()
					}]
				},
				{
					tagName: 'emphasis', attributes: (
					{
						class: 'grid-12 underline'
					}),
					children: [
					{
						nodeType: 3, content: 'Emphasis'
					}]
				},
				{
					tagName: 'h3', attributes: (
					{
						class: 'grid-12 padding-Y'
					}),
					children: [
					{
						nodeType: 3, content: 'Headline'
					}]
				},
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12'
					}),
					children: [
					{
						nodeType: 3, content: Text
					}]
				}]
			},
			{
				tagName: 'a', attributes: (
				{
					href: '#',
					tabindex: 0,
					target: '_self',
					rel: 'noopener',
					class: 'grid-04 as-button shape middle-XY'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 middle-Y utf-icon padding-X'
					}),
					children: [
					{
						nodeType: 3, content: 'Read more'
					}]
				}]
			}]
		}]),
		frame('teaser','Teaser (grid-04)', 'grid-04', [
		{
			tagName: 'teaser', attributes: (
			{
				class: 'grid-04 left padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 padding-Y'
				}),
				children: [
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-12'
					}),
					children: [
					{
						tagName: 'picture', attributes: (
						{
							class: 'grid-12'
						}),
						children: asrcs()
					}]
				},
				{
					tagName: 'emphasis', attributes: (
					{
						class: 'grid-12 underline'
					}),
					children: [
					{
						nodeType: 3, content: 'Emphasis'
					}]
				},
				{
					tagName: 'h3', attributes: (
					{
						class: 'grid-12 padding-Y'
					}),
					children: [
					{
						nodeType: 3, content: 'Headline'
					}]
				},
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12'
					}),
					children: [
					{
						nodeType: 3, content: Text
					}]
				}]
			},
			{
				tagName: 'a', attributes: (
				{
					href: '#',
					tabindex: 0,
					target: '_self',
					rel: 'noopener',
					class: 'grid-04 as-button shape middle-XY'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 middle-Y utf-icon padding-X'
					}),
					children: [
					{
						nodeType: 3, content: 'Read more'
					}]
				}]
			}]
		}]),
		frame('teaser','Teaser (grid-03)', 'grid-04', [
		{
			tagName: 'teaser', attributes: (
			{
				class: 'grid-03 middle-X padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-X padding-Y'
				}),
				children: [
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-12 middle-X'
					}),
					children: [
					{
						tagName: 'picture', attributes: (
						{
							class: 'grid-12 overflow-hide ellipse bc-white'
						}),
						children: asrcs()
					}]
				},
				{
					tagName: 'h3', attributes: (
					{
						class: 'grid-12 padding-Y'
					}),
					children: [
					{
						nodeType: 3, content: 'Headline'
					}]
				},
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12'
					}),
					children: [
					{
						nodeType: 3, content: Text
					}]
				}]
			},
			{
				tagName: 'a', attributes: (
				{
					href: '#',
					tabindex: 0,
					target: '_self',
					rel: 'noopener',
					class: 'grid-12 c-secondary middle-Y'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 middle-Y utf-icon after u27a7'
					}),
					children: [
					{
						nodeType: 3, content: 'Get more details'
					}]
				}]
			}]
		}]),
		frame('teaser','Teaser (grid-04)', 'grid-04', [
		{
			tagName: 'teaser', attributes: (
			{
				class: 'grid-04 middle-X padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-X padding-Y'
				}),
				children: [
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-12 middle-X'
					}),
					children: [
					{
						tagName: 'picture', attributes: (
						{
							class: 'grid-12 overflow-hide ellipse'
						}),
						children: asrcs()
					}]
				},
				{
					tagName: 'h3', attributes: (
					{
						class: 'grid-12 padding-Y'
					}),
					children: [
					{
						nodeType: 3, content: 'Headline'
					}]
				},
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12'
					}),
					children: [
					{
						nodeType: 3, content: Text
					}]
				}]
			},
			{
				tagName: 'a', attributes: (
				{
					href: '#',
					tabindex: 0,
					target: '_self',
					rel: 'noopener',
					class: 'grid-12 c-secondary middle-Y'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 middle-Y utf-icon after u27a7'
					}),
					children: [
					{
						nodeType: 3, content: 'Get more details'
					}]
				}]
			}]
		}]),
		frame('teaser','Teaser (grid-04)', 'grid-04', [
		{
			tagName: 'teaser', attributes: (
			{
				class: 'grid-04 middle-X padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-X'
				}),
				children: [
				{
					tagName: 'donut', attributes: (
					{
						class: 'grid-12 max-width-14 bc-light c-secondary play props-1 visible'
					}),
					children: [{tagName:'var'}]
				},
				{
					tagName: 'h3', attributes: (
					{
						class: 'grid-12 padding-p5Y'
					}),
					children: [
					{
						nodeType: 3, content: 'Headline'
					}]
				},
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'a', attributes: (
				{
					class: 'grid-04 c-secondary-dark middle-Y padding-p5Y',
					tabindex: 0,
					href: '#',
					rel: 'noopener',
					target: '_self'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 middle-Y utf-icon after u27a7'
					}),
					children: [
					{
						nodeType: 3, content: 'Read more'
					}]
				}]
			}]
		}]),
		frame('teaser','Teaser (grid-04)', 'grid-04 padding-p75Y', [
		{
			tagName: 'teaser', attributes: (
			{
				class: 'grid-04 use-icon-64px left pos-relative padding-X padding-2Y'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 adapt left bc-primary border-radius-1 padding-XY'
				}),
				children: [
				{
					tagName: 'picture', attributes: (
					{
						class: 'grid-12 icon pos-absolute pos-top left-2 border-radius-p25 bc-secondary'
					}),
					children: IMG(svg.info,{fill:'white'})
				},
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-12'
					}),
					children: [
					{
						tagName: 'h3', attributes: (
						{
							class: 'grid-12 padding-2T'
						}),
						children: [
						{
							nodeType: 3, content: 'Headline'
						}]
					},
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							nodeType: 3, content: Text+' '+Text
						}]
					}]
				},
				{
					tagName: 'a', attributes: (
					{
						href: '#',
						tabindex: 0,
						target: '_self',
						rel: 'noopener',
						class: 'grid-04 as-button shape middle-XY'
					}),
					children: [
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
						}),
						children: [
						{
							nodeType: 3, content: 'Read more'
						}]
					}]
				}]
			}]
		}]),
		frame('special','Social Networks (grid-06)', 'grid-06 max-width-100p', [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-06 middle-X padding-XY', style: (
				{
					'justify-content': 'unset!important'
				})
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 fw-600 padding-p5T'
				}),
				children: [
				{
					'nodeType': 3,
					'content': 'Social Networks'
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					name: 'Social-Networks', class: 'grid-12 use-icon-32px'
				}),
				children: [
				{
					tagName: 'a', attributes: (
					{
						class: 'grid-01 middle-X padding-p25XY',
						tabindex: 0,
						href: 'https://',
						rel: 'noopener',
						target: '_blank'
					}),
					children: [
					{
						tagName: 'picture', attributes: (
						{
							class: 'group-12 icon facebook'
						}),
						children: IMG(svg.facebook,{fill:'#fff'})
					}]
				},
				{
					tagName: 'a', attributes: (
					{
						class: 'grid-01 middle-X padding-p25XY',
						tabindex: 0,
						href: 'https://',
						rel: 'noopener',
						target: '_blank'
					}),
					children: [
					{
						tagName: 'picture', attributes: (
						{
							class: 'group-12 icon X'
						}),
						children: IMG(svg.ex,{fill:'#fff'})
					}]
				},
				{
					tagName: 'a', attributes: (
					{
						class: 'grid-01 middle-X padding-p25XY',
						tabindex: 0,
						href: 'https://',
						rel: 'noopener',
						target: '_blank'
					}),
					children: [
					{
						tagName: 'picture', attributes: (
						{
							class: 'group-12 icon whatsapp'
						}),
						children: IMG(svg.whatsapp,{fill:'#0cc143'})
					}]
				},
				{
					tagName: 'a', attributes: (
					{
						class: 'grid-01 middle-X padding-p25XY',
						tabindex: 0,
						href: 'https://',
						rel: 'noopener',
						target: '_blank'
					}),
					children: [
					{
						tagName: 'picture', attributes: (
						{
							class: 'group-12 icon tiktok'
						}),
						children: IMG(svg.tiktok,{fill:'white'})
					}]
				},
				{
					tagName: 'a', attributes: (
					{
						class: 'grid-01 middle-X padding-p25XY',
						tabindex: 0,
						href: 'https://',
						rel: 'noopener',
						target: '_blank'
					}),
					children: [
					{
						tagName: 'picture', attributes: (
						{
							class: 'group-12 icon linkedin'
						}),
						children: IMG(svg.linkedin,{fill:'white'})
					}]
				}]
			}]
		}]),
		frame('special','Layer (grid-06)', 'grid-06 max-width-100p', [
		{
			tagName: 'teaser', attributes: (
			{
				class: 'grid-12 middle-X padding-XY'
			}),
			children: [
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: 'Our App on stores'
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 padding-XY'
				}),
				children: [
				{
					nodeType: 3, content: 'Download our {app-name]-App from the following stores'
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 padding-Y'
				}),
				children: [
				{
					tagName: 'a', attributes:
					{
						href: 'https://',
						tabindex: 0, target: '_self', rel: 'noopener',
						class: 'grid-03 as-button shape middle-XY',
						style: 'margin:  0 .5rem .5rem 0'
					},
					children: [
					{
						tagName: 'picture', attributes: (
						{
							class: 'grid-12 icon use-icon-32px'
						}),
						children: IMG(svg.apple,{fill:'white'})
					},
					{
						tagName: 'text', attributes:
						{
							class: 'grid-12 left middle-Y padding-p75X'
						},
						children: [
						{
							nodeType: 3,
							content: '<span style=\"scrollbar-color: rgb(170, 187, 204) rgba(0, 0, 0, 0); font-size: 0.625rem;\"><span style=\"scrollbar-color: rgb(170, 187, 204) rgba(0, 0, 0, 0); font-size: 0.625rem; text-wrap-mode: nowrap; display: block !important;\">Download on</span></span>App Store'
						}]
					}]
				},
				{
					tagName: 'a', attributes:
					{
						href: 'https://',
						tabindex: 0, target: '_self', rel: 'noopener',
						class: 'grid-03 as-button shape middle-XY',
						style: 'margin:  0 .5rem .5rem 0'
					},
					children: [
					{
						tagName: 'picture', attributes: (
						{
							class: 'grid-12 icon use-icon-32px'
						}),
						children: IMG(svg.gplay,{fill:'white'})
					},
					{
						tagName: 'text', attributes:
						{
							class: 'grid-12 left middle-Y padding-p75X'
						},
						children: [
						{
							nodeType: 3,
							content: '<span style=\"scrollbar-color: rgb(170, 187, 204) rgba(0, 0, 0, 0); font-size: 0.625rem;\"><span style=\"scrollbar-color: rgb(170, 187, 204) rgba(0, 0, 0, 0); font-size: 0.625rem; text-wrap-mode: nowrap; display: block !important;\">GET IT ON</span></span>Google Play'
						}]
					}]
				}]
			}]
		}]),
		frame('special','Accordion (grid-08)','padding-p5X', [
		{
			tagName: 'accordion', attributes: (
			{
				class: 'grid-08 left padding-XY'
			}),
			children: [
			{
				tagName: 'squeeze', attributes: (
				{
					class: 'grid-12 before padding-p25Y'
				}),
				children: [
				{
					tagName: 'input', attributes: (
					{
						type: 'radio'
					})
				},
				{
					tagName: 'label', attributes: (
					{
						class: 'grid-12 left middle-Y padding-2X'
					}),
					children: [
					{
						tagName: 'h3', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							nodeType: 3, content: Headline
						}]
					}]
				},
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-12 sheet'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-p5Y padding-2X'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text
							}]
						}]
					}]
				}]
			},
			{
				tagName: 'squeeze', attributes: (
				{
					class: 'grid-12 before padding-p25Y'
				}),
				children: [
				{
					tagName: 'input', attributes: (
					{
						type: 'radio'
					})
				},
				{
					tagName: 'label', attributes: (
					{
						class: 'grid-12 left middle-Y padding-2X'
					}),
					children: [
					{
						tagName: 'h3', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							nodeType: 3, content: Headline
						}]
					}]
				},
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-12 sheet'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-p5Y padding-2X'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text
							}]
						}]
					}]
				}]
			},
			{
				tagName: 'squeeze', attributes: (
				{
					class: 'grid-12 before padding-p25Y'
				}),
				children: [
				{
					tagName: 'input', attributes: (
					{
						type: 'radio'
					})
				},
				{
					tagName: 'label', attributes: (
					{
						class: 'grid-12 left middle-Y padding-2X'
					}),
					children: [
					{
						tagName: 'h3', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							nodeType: 3, content: Headline
						}]
					}]
				},
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-12 sheet'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-p5Y padding-2X'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('special','Layer (grid-06)','grid-06 max-width-100p padding-p5X', [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 ff-wrap padding-XY'
			}),
			children: [
			{
				tagName: 'h3', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: Headline
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 use-icon-32px ff-wrap padding-Y'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p5Y'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				},
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p5Y'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				},
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p5Y'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			}]
		}]),
		frame('special','Layer (grid-06)','grid-06 max-width-100p padding-p5X', [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 ff-wrap padding-XY'
			}),
			children: [
			{
				tagName: 'h3', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: Headline
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 use-icon-32px ff-wrap padding-Y'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p5Y'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				},
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p5Y'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				},
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p5Y'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			}]
		}]),
		frame('layer','Layer (Empty)','', [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 padding-XY'
			})
		}]),
		frame('layer','Image Head-Layer (grid-12)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 pos-relative middle-XY bc-primary'
			}),
			children: [
			{
				tagName: 'picture', attributes: (
				{
					class: 'grid-12 max-height-36 overflow-hide overlay'
				}),
				children: asrcs()
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 pos-absolute mobile-pos-unset'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-06 padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							tagName: 'h1', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Headline
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: Text
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							class: 'grid-04 as-button shape middle-XY milky',
							tabindex: 0,
							href: '#',
							rel: 'noopener',
							target: '_self'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 utf-icon before u27a7 middle-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Join Us Now'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('layer','Video Head-Layer (grid-12)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 pos-relative middle-XY bc-primary'
			}),
			children: [
			{
				tagName: 'video', attributes: (
				{
					class: 'grid-12 max-height-36',
					loop: 'true', preload: 'metadata',
					muted: 'true', autoplay: 'true', controls: 'true',
					poster: [baseUrl,'medias/video.svg'].join('/')
				}),
				children: [
				{
					tagName: 'source', attributes: (
					{
						type: 'video/mp4', media: 'all',
						src: [baseUrl,'medias/video.mp4'].join('/')
					})
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 pos-absolute mobile-pos-unset padding-XY'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-06'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 c-white'
						}),
						children: [
						{
							tagName: 'h1', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Headline
							}]
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								class: 'grid-04 as-button shape middle-XY milky',
								tabindex: 0,
								href: '#JoinUsNow',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 utf-icon before u27a7 middle-Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Join Us Now'
								}]
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('layer','Head-/Section-Layer (grid-12)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-Y pos-relative'
			}),
			children: [
			{
				tagName: 'picture', attributes: (
				{
					class: 'grid-12 max-height-36 overflow-hide overlay'
				}),
				children: asrcs()
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 left max-width-64 pos-absolute pos-bottom-left mobile-pos-unset padding-X'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-06 left'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 left padding-XY'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'h1', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: Headline
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-Y'
								}),
								children: [
								{
									nodeType: 3, content: Text0
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								class: 'grid-04 as-button shape middle-XY',
								tabindex: 0,
								href: '#',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon before u27a7'
								}),
								children: [
								{
									nodeType: 3, content: 'Join Us Now'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'slider', attributes: (
					{
						class: 'grid-08'
					}),
					children: [
					{
						tagName: 'label', attributes: (
						{
							tabindex: '0',
							class: 'l-ctrl pos-left middle-XY circle overflow-hide bc-dark-light c-light-dark'
						}),
						addEventListener:
						{},
						children: [
						{
							tagName: 'svg', attributes: (
							{
								class: 'use-icon-24px', xmlns, viewBox
							}),
							children: [
							{
								tagName: 'path', attributes: (
								{
									d: 'M7 18 16 15l9 3 2-2-11-4-11 4z'
								})
							}]
						}]
					},
					{
						tagName: 'label', attributes: (
						{
							tabindex: '0',
							class: 'r-ctrl pos-right middle-XY circle overflow-hide bc-dark-light c-light-dark'
						}),
						addEventListener:
						{},
						children: [
						{
							tagName: 'svg', attributes: (
							{
								class: 'use-icon-24px', xmlns, viewBox
							}),
							children: [
							{
								tagName: 'path', attributes: (
								{
									d: 'M7 18 16 15l9 3 2-2-11-4-11 4z'
								})
							}]
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 overflow-hide'
						}),
						children: [
						{
							tagName: 'teaser', attributes: (
							{
								class: 'grid-04 padding-X'
							}),
							children: [
							{
								tagName: 'layer', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									tagName: 'layer', attributes: (
									{
										class: 'grid-12'
									}),
									children: [
									{
										tagName: 'picture', attributes: (
										{
											class: 'grid-12'
										}),
										children: asrcs()
									}]
								},
								{
									tagName: 'layer', attributes: (
									{
										class: 'grid-12 left'
									}),
									children: [
									{
										tagName: 'layer', attributes: (
										{
											class: 'grid-12'
										}),
										children: [
										{
											tagName: 'emphasis', attributes: (
											{
												class: 'grid-12 underline'
											}),
											children: [
											{
												nodeType: 3, content: 'Emphasis'
											}]
										}]
									}]
								}]
							}]
						},
						{
							tagName: 'teaser', attributes: (
							{
								class: 'grid-04 padding-X'
							}),
							children: [
							{
								tagName: 'layer', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									tagName: 'layer', attributes: (
									{
										class: 'grid-12'
									}),
									children: [
									{
										tagName: 'picture', attributes: (
										{
											class: 'grid-12'
										}),
										children: asrcs()
									}]
								},
								{
									tagName: 'layer', attributes: (
									{
										class: 'grid-12 left'
									}),
									children: [
									{
										tagName: 'layer', attributes: (
										{
											class: 'grid-12'
										}),
										children: [
										{
											tagName: 'emphasis', attributes: (
											{
												class: 'grid-12 underline'
											}),
											children: [
											{
												nodeType: 3, content: 'Emphasis'
											}]
										}]
									}]
								}]
							}]
						},
						{
							tagName: 'teaser', attributes: (
							{
								class: 'grid-04 padding-X'
							}),
							children: [
							{
								tagName: 'layer', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									tagName: 'layer', attributes: (
									{
										class: 'grid-12'
									}),
									children: [
									{
										tagName: 'picture', attributes: (
										{
											class: 'grid-12'
										}),
										children: asrcs()
									}]
								},
								{
									tagName: 'layer', attributes: (
									{
										class: 'grid-12 left'
									}),
									children: [
									{
										tagName: 'layer', attributes: (
										{
											class: 'grid-12'
										}),
										children: [
										{
											tagName: 'emphasis', attributes: (
											{
												class: 'grid-12 underline'
											}),
											children: [
											{
												nodeType: 3, content: 'Emphasis'
											}]
										}]
									}]
								}]
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('layer','Head-/Section-Layer (grid-12)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 pos-relative middle-Y c-light-dark'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					tagName: 'picture', attributes: (
					{
						class: 'grid-12'
					}),
					children: asrcs()
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-06 max-width-30 middle-X left-2 pos-absolute mobile-pos-unset'
				}),
				children: [
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-12 left cp-polygon-5-90 bc-secondary padding-2XY'
					}),
					children: [
					{
						tagName: 'emphasis', attributes: (
						{
							class: 'grid-12 underline'
						}),
						children: [
						{
							nodeType: 3, content: 'Emphasis'
						}]
					},
					{
						tagName: 'h3', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							nodeType: 3, content: Headline
						}]
					},
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 padding-p5Y'
						}),
						children: [
						{
							nodeType: 3, content: Text
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							class: 'grid-04 as-button shape middle-XY padding-X',
							tabindex: 0,
							href: '#',
							rel: 'noopener',
							target: '_self'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon before u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Join Us Now'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('layer','Section-Layer (grid-12)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 bc-primary-dark'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y pos-relative'
				}),
				children: [
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-06 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 left max-width-32 padding-X bracket-left'
						}),
						children: [
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 use-icon-24px padding-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Item number one'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Item number two'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Item number three'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Item number four'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 middle-Y c-secondary',
								href: '#',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Read more'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'picture', attributes: (
					{
						class: 'grid-06 max-height-32 overflow-hide'
					}),
					children: asrcs()
				}]
			}]
		}]),
		frame('layer','Section-Layer (grid-12)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X middle-Y bc-primary-dark'
			}),
			children: [
			{
				tagName: 'picture', attributes: (
				{
					class: 'grid-06 max-height-32 overflow-hide'
				}),
				children: asrcs()
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-06 middle-X padding-2XY'
				}),
				children: [
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-12 left max-width-32'
					}),
					children: [
					{
						tagName: 'h2', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							nodeType: 3, content: Headline
						}]
					},
					{
						tagName: 'enum', attributes: (
						{
							class: 'grid-12 chain left padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-Y before-bc-secondary before-c-light'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left'
								}),
								children: [
								{
									nodeType: 3, content: Text0
								}]
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-Y before-bc-secondary before-c-light'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left'
								}),
								children: [
								{
									nodeType: 3, content: Text0
								}]
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-Y before-bc-secondary before-c-light'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left'
								}),
								children: [
								{
									nodeType: 3, content: Text0
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 as-button shape middle-XY',
								href: '#',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 utf-icon before u27a7 middle-Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Join Us Now'
								}]
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('layer','Section-Layer (grid-12)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X middle-Y bc-primary mobile-flow-reverse'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-06 middle-X padding-XY'
				}),
				children: [
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-12 left max-width-32 padding-XY bracket-left'
					}),
					children: [
					{
						tagName: 'h2', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							nodeType: 3, content: Headline
						}]
					},
					{
						tagName: 'enum', attributes: (
						{
							class: 'grid-12 decimal-p outside padding-Y'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 left'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 left'
							}),
							children: [
							{
								nodeType: 3, content: Text
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 left'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							class: 'grid-04 as-button shape middle-XY',
							tabindex: 0, href: 'tel:+49-0',
							rel: 'noopener', target: '_self'
						}),
						children: [
						{
							tagName: 'picture', attributes: (
							{
								class: 'grid-12 icon'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 icon use-icon-32px'
								}),
								children: IMG(svg.phone,{fill:'white'})
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 c-white middle-Y padding-p25X'
							}),
							children: [
							{
								nodeType: 3, content: 'Call Us Now'
							}]
						}]
					}]
				}]
			},
			{
				tagName: 'picture', attributes: (
				{
					class: 'grid-06 max-height-32 overflow-hide'
				}),
				children: [
				{
					tagName: 'source', attributes: (
					{
						type: 'image/jpeg',
						media: '(max-width:480px)'
					})
				},
				{
					tagName: 'source', attributes: (
					{
						type: 'image/jpeg',
						media: '(max-width:959px)'
					})
				},
				{
					tagName: 'source', attributes: (
					{
						type: 'image/jpeg',
						'data-src': 'img/pexels-yan-krukov-5216381-500x480.jpg'
					})
				},
				{
					tagName: 'img',attributes: {alt: ''}
				}]
			}]
		}]),
		frame('layer','Section-Layer (grid-12)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-XY bc-primary-dark'
			}),
			children: [
			{
				tagName: 'picture', attributes: (
				{
					class: 'grid-06 max-height-36 overflow-hide'
				}),
				children: asrcs()
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-06 padding-XY'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-12 middle-X padding-Y'
					}),
					children: [
					{
						tagName: 'h2', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							nodeType: 3, content: 'Our App on stores'
						}]
					},
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 padding-XY'
						}),
						children: [
						{
							nodeType: 3, content: 'Download our {app-name]-App from the following stores'
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							tagName: 'a', attributes:
							{
								href: 'https://',
								tabindex: 0, target: '_self', rel: 'noopener',
								class: 'grid-03 as-button shape middle-XY',
								style: 'margin:  0 .5rem .5rem 0'
							},
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 icon use-icon-32px'
								}),
								children: IMG(svg.apple,{fill:'white'})
							},
							{
								tagName: 'text', attributes:
								{
									class: 'grid-12 left middle-Y padding-p75X'
								},
								children: [
								{
									nodeType: 3,
									content: '<span style=\"scrollbar-color: rgb(170, 187, 204) rgba(0, 0, 0, 0); font-size: 0.625rem;\"><span style=\"scrollbar-color: rgb(170, 187, 204) rgba(0, 0, 0, 0); font-size: 0.625rem; text-wrap-mode: nowrap; display: block !important;\">Download on</span></span>App Store'
								}]
							}]
						},
						{
							tagName: 'a', attributes:
							{
								href: 'https://',
								tabindex: 0, target: '_self', rel: 'noopener',
								class: 'grid-03 as-button shape middle-XY',
								style: 'margin:  0 .5rem .5rem 0'
							},
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 icon use-icon-32px'
								}),
								children: IMG(svg.gplay,{fill:'white'})
							},
							{
								tagName: 'text', attributes:
								{
									class: 'grid-12 left middle-Y padding-p75X'
								},
								children: [
								{
									nodeType: 3,
									content: '<span style=\"scrollbar-color: rgb(170, 187, 204) rgba(0, 0, 0, 0); font-size: 0.625rem;\"><span style=\"scrollbar-color: rgb(170, 187, 204) rgba(0, 0, 0, 0); font-size: 0.625rem; text-wrap-mode: nowrap; display: block !important;\">GET IT ON</span></span>Google Play'
								}]
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('masonry','Masonry (Images)','', [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 padding-XY middle-X'
			}),
			children: [
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12 padding-Y'
				}),
				children: [
				{
					nodeType: 3, content: Headline
				}]
			},
			{
				tagName: 'masonry', attributes: (
				{
					class: 'grid-12 props-both max-width-64'
				}),
				children: [0,0,0,0,0,0,0].map(function(χ,i)
				{
					return (
					{
						tagName: 'picture', attributes: (
						{
							class: 'grid-03'
						}),
						children: asrcs([baseUrl,'medias/bild'+i+'.jpg'].join('/'))
					});
				})
			}]
		}]),
		frame('masonry','Masonry (Hyperlinks)','', [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 padding-XY middle-X'
			}),
			children: [
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12 padding-Y'
				}),
				children: [
				{
					nodeType: 3, content: Headline
				}]
			},
			{
				tagName: 'masonry', attributes: (
				{
					class: 'grid-12 props-both max-width-64'
				}),
				children: [0,0,0,0,0,0,0].map(function(χ,i)
				{
					return (
					{
						tagName: 'a', attributes: (
						{
							href: '#',
							tabindex: 0,
							target: '_self',
							rel: 'noopener',
							class: 'grid-04 pos-relative'
						}),
						children: [
						{
							tagName: 'emphasis', attributes: (
							{
								class: 'grid-12 left pos-absolute pos-top-right overlap-1 bc-light padding-p5X'
							}),
							children: [
							{
								nodeType: 3, content: 'Emphasis'
							}]
						},
						{
							tagName: 'picture', attributes: (
							{
								class: 'grid-12'
							}),
							children: asrcs([baseUrl,'medias/bild'+i+'.jpg'].join('/'))
						}]
					});
				})
			}]
		}]),
		frame('teaser-layer','Teaser-Layer (4*grid-03)','padding-p75Y', [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X padding-Y'
			}),
			children: [
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12 padding-XY'
				}),
				children: [
				{
					nodeType: 3, content: Headline
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 use-icon-64px adapt-X adapt-Y middle-X max-width-78'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left pos-relative padding-X padding-2Y'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 adapt left bc-primary border-radius-1 padding-XY'
						}),
						children: [
						{
							tagName: 'picture', attributes: (
							{
								class: 'grid-12 icon pos-absolute pos-top left-2 border-radius-p25 bc-secondary'
							}),
							children: IMG(svg.chat,{fill:'white'})
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'h3', attributes: (
								{
									class: 'grid-12 padding-2T'
								}),
								children: [
								{
									nodeType: 3, content: 'Headline'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-Y'
								}),
								children: [
								{
									nodeType: 3, content: Text
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#',
								tabindex: 0,
								target: '_self',
								rel: 'noopener',
								class: 'grid-04 as-button shape middle-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Read more'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left pos-relative padding-X padding-2Y'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 adapt left bc-primary border-radius-1 padding-XY'
						}),
						children: [
						{
							tagName: 'picture', attributes: (
							{
								class: 'grid-12 icon pos-absolute pos-top left-2 border-radius-p25 bc-secondary'
							}),
							children: IMG(svg.shake,{fill:'white'})
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'h3', attributes: (
								{
									class: 'grid-12 padding-2T'
								}),
								children: [
								{
									nodeType: 3, content: 'Headline'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-Y'
								}),
								children: [
								{
									nodeType: 3, content: Text
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#',
								tabindex: 0,
								target: '_self',
								rel: 'noopener',
								class: 'grid-04 as-button shape middle-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Read more'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left pos-relative padding-X padding-2Y'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 adapt left bc-primary border-radius-1 padding-XY'
						}),
						children: [
						{
							tagName: 'picture', attributes: (
							{
								class: 'grid-12 icon pos-absolute pos-top left-2 border-radius-p25 bc-secondary'
							}),
							children: IMG(svg.like,{fill:'white'})
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'h3', attributes: (
								{
									class: 'grid-12 padding-2T'
								}),
								children: [
								{
									nodeType: 3, content: 'Headline'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-Y'
								}),
								children: [
								{
									nodeType: 3, content: Text
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#',
								tabindex: 0,
								target: '_self',
								rel: 'noopener',
								class: 'grid-04 as-button shape middle-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Read more'
								}]
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('teaser-layer','Teaser-Layer (3*grid-04)','', [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X padding-Y'
			}),
			children: [
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12 padding-XY'
				}),
				children: [
				{
					nodeType: 3, content: 'Our Team Members'
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 use-icon-64px adapt-X adapt-Y middle-X max-width-72 c-light'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 adapt right border-radius-1 bc-secondary padding-XY'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'layer', attributes: (
								{
									class: 'grid-12 left middle-Y flow-row sep-bottom'
								}),
								children: [
								{
									tagName: 'picture', attributes: (
									{
										class: 'grid-01 icon'
									}),
									children: IMG(svg.female,{fill:'white'})
								},
								{
									tagName: 'layer', attributes: (
									{
										class: 'grid-12 left padding-X'
									}),
									children: [
									{
										tagName: 'text', attributes: (
										{
											class: 'grid-03'
										}),
										children: [
										{
											nodeType: 3,content: 'Ana Vitoscy'
										}]
									},
									{
										tagName: 'emphasis', attributes: (
										{
											class: 'grid-12 underline'
										}),
										children: [
										{
											nodeType: 3,
											content: '<span style=\"font-weight: bold;\">Chief Financial Officer</span>'
										}]
									}]
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-Y left'
								}),
								children: [
								{
									nodeType: 3,
									content: '<span style=\"white-space: initial;\">Key performance indicators such as sales, earning power, profitability and net profit show a company that its products are in demand on the market.</span>'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#', tabindex: 0,
								target: '_self', rel: 'noopener',
								class: 'grid-04 as-button shape middle-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Follow me'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 adapt right border-radius-1 bc-secondary padding-XY'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'layer', attributes: (
								{
									class: 'grid-12 left middle-Y flow-row sep-bottom'
								}),
								children: [
								{
									tagName: 'picture', attributes: (
									{
										class: 'grid-01 icon'
									}),
									children: IMG(svg.male,{fill:'white'})
								},
								{
									tagName: 'layer', attributes: (
									{
										class: 'grid-12 left padding-X'
									}),
									children: [
									{
										tagName: 'text', attributes: (
										{
											class: 'grid-03'
										}),
										children: [
										{
											nodeType: 3, content: 'Brad Coburg'
										}]
									},
									{
										tagName: 'emphasis', attributes: (
										{
											class: 'grid-12 underline'
										}),
										children: [
										{
											nodeType: 3,
											content: '<span style=\"font-weight: bold;\">Chief Execute Officer</span>'
										}]
									}]
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-Y left'
								}),
								children: [
								{
									nodeType: 3,
									content: "It is a pleasure to lead a good team strategically and to continuously develop the company's mission in the interests of success for all."
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#', tabindex: 0,
								target: '_self', rel: 'noopener',
								class: 'grid-04 as-button shape middle-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Follow me'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 adapt right border-radius-1 bc-secondary padding-XY'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'layer', attributes: (
								{
									class: 'grid-12 left middle-Y flow-row sep-bottom'
								}),
								children: [
								{
									tagName: 'picture', attributes: (
									{
										class: 'grid-01 icon'
									}),
									children: IMG(svg.male,{fill:'white'})
								},
								{
									tagName: 'layer', attributes: (
									{
										class: 'grid-12 left padding-X'
									}),
									children: [
									{
										tagName: 'text', attributes: (
										{
											class: 'grid-03'
										}),
										children: [
										{
											nodeType: 3, content: 'Jon Cambell'
										}]
									},
									{
										tagName: 'emphasis', attributes: (
										{
											class: 'grid-12 underline'
										}),
										children: [
										{
											nodeType: 3,
											content: '<span style=\"font-weight: bold;\">Chief Technology Officer</span>'
										}]
									}]
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-Y left'
								}),
								children: [
								{
									nodeType: 3,
									content: 'It is easy to delegate tasks to well-trained employees. Everyone knows what needs to be done.'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#', tabindex: 0,
								target: '_self', rel: 'noopener',
								class: 'grid-04 as-button shape middle-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Follow me'
								}]
							}]
						}]
					}]
				}]
			}]
		}
		]),
		frame('teaser-layer','Teaser-Layer (3*grid-04)','', [
		{
			tagName: 'layer', attributes:
			{
				class: 'grid-12 middle-X padding-2Y'
			},
			children: [
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12 padding-XY'
				}),
				children: [
				{
					nodeType: 3, content: Headline
				}]
			},
			{
				tagName: 'layer', attributes:
				{
					class: 'grid-12 adapt-X adapt-Y middle-X max-width-80 use-icon-96px'
				},
				children: [
				{
					tagName: 'teaser', attributes:
					{
						class: 'grid-03 middle-XY padding-XY'
					},
					children: [
					{
						tagName: 'layer', attributes:
						{
							class: 'grid-12 middle-X padding-B'
						},
						children: [
						{
							tagName: 'picture', attributes: (
							{
								class: 'grid-12 icon'
							}),
							children: IMG(svg.bank,{fill:'black'})
						},
						{
							tagName: 'h3', attributes:
							{
								class: 'grid-12 padding-B'
							},
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							},
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes:
					{
						class: 'grid-03 middle-XY padding-XY'
					},
					children: [
					{
						tagName: 'layer', attributes:
						{
							class: 'grid-12 middle-X padding-B'
						},
						children: [
						{
							tagName: 'picture', attributes: (
							{
								class: 'grid-12 icon'
							}),
							children: IMG(svg.chat,{fill:'black'})
						},
						{
							tagName: 'h3', attributes:
							{
								class: 'grid-12 padding-B'
							},
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							},
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes:
					{
						class: 'grid-03 middle-XY padding-XY'
					},
					children: [
					{
						tagName: 'layer', attributes:
						{
							class: 'grid-12 middle-X padding-B'
						},
						children: [
						{
							tagName: 'picture', attributes: (
							{
								class: 'grid-12 icon'
							}),
							children: IMG(svg.phone,{fill:'black'})
						},
						{
							tagName: 'h3', attributes:
							{
								class: 'grid-12 padding-B'
							},
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							},
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes:
					{
						class: 'grid-03 middle-XY padding-XY'
					},
					children: [
					{
						tagName: 'layer', attributes:
						{
							class: 'grid-12 middle-X padding-B'
						},
						children: [
						{
							tagName: 'picture', attributes: (
							{
								class: 'grid-12 icon'
							}),
							children: IMG(svg.like,{fill:'black'})
						},
						{
							tagName: 'h3', attributes:
							{
								class: 'grid-12 padding-B'
							},
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12'
							},
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes:
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						},
						children: [
						{
							tagName: 'text', attributes:
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							},
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('teaser-layer','Teaser-Layer (3*grid-04)','padding-p75Y', [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X padding-Y'
			}),
			children: [
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12 padding-XY'
				}),
				children: [
				{
					nodeType: 3, content: Headline
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 use-icon-64px adapt-X adapt-Y middle-X max-width-78'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left pos-relative padding-X padding-2Y'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 adapt left bc-primary border-radius-1 padding-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 pos-absolute pos-top left-2 middle-XY text-icon use-icon-64px circle c-light bc-secondary'
							}),
							children: [
							{
								nodeType: 3, content: '1'
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'h3', attributes: (
								{
									class: 'grid-12 padding-2T'
								}),
								children: [
								{
									nodeType: 3, content: 'Headline'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-Y'
								}),
								children: [
								{
									nodeType: 3, content: Text
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#',
								tabindex: 0,
								target: '_self',
								rel: 'noopener',
								class: 'grid-04 as-button shape middle-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Read more'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left pos-relative padding-X padding-2Y'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 adapt left bc-primary border-radius-1 padding-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 pos-absolute pos-top left-2 middle-XY text-icon use-icon-64px circle c-light bc-secondary'
							}),
							children: [
							{
								nodeType: 3, content: '2'
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'h3', attributes: (
								{
									class: 'grid-12 padding-2T'
								}),
								children: [
								{
									nodeType: 3, content: 'Headline'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-Y'
								}),
								children: [
								{
									nodeType: 3, content: Text
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#',
								tabindex: 0,
								target: '_self',
								rel: 'noopener',
								class: 'grid-04 as-button shape middle-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Read more'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left pos-relative padding-X padding-2Y'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 adapt left bc-primary border-radius-1 padding-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 pos-absolute pos-top left-2 middle-XY text-icon use-icon-64px circle c-light bc-secondary'
							}),
							children: [
							{
								nodeType: 3, content: '3'
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'h3', attributes: (
								{
									class: 'grid-12 padding-2T'
								}),
								children: [
								{
									nodeType: 3, content: 'Headline'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-Y'
								}),
								children: [
								{
									nodeType: 3, content: Text
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#',
								tabindex: 0,
								target: '_self',
								rel: 'noopener',
								class: 'grid-04 as-button shape middle-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Read more'
								}]
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('teaser-layer','Teaser-Layer (4*grid-03)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X padding-XY bc-primary-amid'
			}),
			children: [
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12 padding-Y'
				}),
				children: [
				{
					nodeType: 3, content: Headline
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 adapt-Y middle-X max-width-72'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X'
						}),
						children: [
						{
							tagName: 'donut', attributes: (
							{
								class: 'grid-12 max-width-14 bc-light c-secondary play props-1 visible'
							}),
							children: [{tagName:'var'}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							class: 'grid-04 c-secondary-dark middle-Y padding-p5Y',
							tabindex: 0,
							href: '#',
							rel: 'noopener',
							target: '_self'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X'
						}),
						children: [
						{
							tagName: 'donut', attributes: (
							{
								class: 'grid-12 max-width-14 bc-light c-secondary play props-2 visible'
							}),
							children: [{tagName:'var'}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							class: 'grid-04 c-secondary-dark middle-Y padding-p5Y',
							tabindex: 0,
							href: '#',
							rel: 'noopener',
							target: '_self'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X'
						}),
						children: [
						{
							tagName: 'donut', attributes: (
							{
								class: 'grid-12 max-width-14 bc-light c-secondary play props-3 visible'
							}),
							children: [{tagName:'var'}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							class: 'grid-04 c-secondary-dark middle-Y padding-p5Y',
							tabindex: 0,
							href: '#',
							rel: 'noopener',
							target: '_self'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X'
						}),
						children: [
						{
							tagName: 'donut', attributes: (
							{
								class: 'grid-12 max-width-14 bc-light c-secondary play props-4 visible'
							}),
							children: [{tagName:'var'}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0 
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							class: 'grid-04 c-secondary-dark middle-Y padding-p5Y',
							tabindex: 0,
							href: '#',
							rel: 'noopener',
							target: '_self'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('teaser-layer2','Teaser-Layer (3*grid-04)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 adapt-X adapt-Y max-width-80 padding-p5Y'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs([baseUrl,'medias/bild0.jpg'].join('/'))
							}]
						},
						{
							tagName: 'emphasis', attributes: (
							{
								class: 'grid-12 underline'
							}),
							children: [
							{
								nodeType: 3, content: 'Emphasis'
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#',
							tabindex: 0,
							target: '_self',
							rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs([baseUrl,'medias/bild8.jpg'].join('/'))
							}]
						},
						{
							tagName: 'emphasis', attributes: (
							{
								class: 'grid-12 underline'
							}),
							children: [
							{
								nodeType: 3, content: 'Emphasis'
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#',
							tabindex: 0,
							target: '_self',
							rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs([baseUrl,'medias/bild7.jpg'].join('/'))
							}]
						},
						{
							tagName: 'emphasis', attributes: (
							{
								class: 'grid-12 underline'
							}),
							children: [
							{
								nodeType: 3, content: 'Emphasis'
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#',
							tabindex: 0,
							target: '_self',
							rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('teaser-layer2','Teaser-Layer (4*grid-03)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 adapt-X adapt-Y middle-X max-width-80 padding-p5Y'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs([baseUrl,'medias/bild7.jpg'].join('/'))
							}]
						},
						{
							tagName: 'emphasis', attributes: (
							{
								class: 'grid-12 underline'
							}),
							children: [
							{
								nodeType: 3, content: 'Emphasis'
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#',
							tabindex: 0,
							target: '_self',
							rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs([baseUrl,'medias/bild8.jpg'].join('/'))
							}]
						},
						{
							tagName: 'emphasis', attributes: (
							{
								class: 'grid-12 underline'
							}),
							children: [
							{
								nodeType: 3, content: 'Emphasis'
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#',
							tabindex: 0,
							target: '_self',
							rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs([baseUrl,'medias/bild0.jpg'].join('/'))
							}]
						},
						{
							tagName: 'emphasis', attributes: (
							{
								class: 'grid-12 underline'
							}),
							children: [
							{
								nodeType: 3, content: 'Emphasis'
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#',
							tabindex: 0,
							target: '_self',
							rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs([baseUrl,'medias/bild9.jpg'].join('/'))
							}]
						},
						{
							tagName: 'emphasis', attributes: (
							{
								class: 'grid-12 underline'
							}),
							children: [
							{
								nodeType: 3, content: 'Emphasis'
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#',
							tabindex: 0,
							target: '_self',
							rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('teaser-layer2','Teaser-Layer (2*grid-06)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X padding-Y'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-X padding-Y max-width-64'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-06 padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs([baseUrl,'medias/bild8.jpg'].join('/'))
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left multi-column column-gap-2 col-rule-width-1 col-rule-style-solid col-rule-color-999 padding-Y'
							}),
							children: [
							{
								tagName: 'h3', attributes: (
								{
									class: 'grid-12 padding-p25B'
								}),
								children: [
								{
									nodeType: 3, content: 'Headline'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: Text
								}]
							},
							{
								tagName: 'a', attributes: (
								{
									class: 'grid-04 middle-Y c-secondary padding-p25T',
									tabindex: 0, href: '#', rel: 'noopener', target: '_self'
								}),
								children: [
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 utf-icon after u27a7 middle-Y'
									}),
									children: [
									{
										nodeType: 3, content: 'Get details'
									}]
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-06 padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs([baseUrl,'medias/bild10.jpg'].join('/'))
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left multi-column column-gap-2 col-rule-width-1 col-rule-style-solid col-rule-color-999 padding-Y'
							}),
							children: [
							{
								tagName: 'h3', attributes: (
								{
									class: 'grid-12 padding-p25B'
								}),
								children: [
								{
									nodeType: 3, content: 'Headline'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: Text
								}]
							},
							{
								tagName: 'a', attributes: (
								{
									class: 'grid-04 middle-Y c-secondary padding-p25T',
									tabindex: 0, href: '#', rel: 'noopener', target: '_self'
								}),
								children: [
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 utf-icon after u27a7 middle-Y'
									}),
									children: [
									{
										nodeType: 3, content: 'Get details'
									}]
								}]
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('teaser-layer2','Teaser-Layer (3*grid-04)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 adapt-X adapt-Y middle-X max-width-80 padding-p5Y'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-X'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 overflow-hide circle bc-white'
								}),
								children: IMG(svg.male,{fill:'#456'})
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#',
							tabindex: 0,
							target: '_self',
							rel: 'noopener',
							class: 'grid-12 c-secondary middle-Y'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Get more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-X'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 overflow-hide circle bc-white'
								}),
								children: IMG(svg.female,{fill:'#456'})
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#',
							tabindex: 0,
							target: '_self',
							rel: 'noopener',
							class: 'grid-12 c-secondary middle-Y'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Get more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-X'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 overflow-hide circle bc-white'
								}),
								children: IMG(svg.male,{fill:'#456'})
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#',
							tabindex: 0,
							target: '_self',
							rel: 'noopener',
							class: 'grid-12 c-secondary middle-Y'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Get more'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('teaser-layer2','Teaser-Layer (4*grid-03)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 adapt-X adapt-Y middle-X max-width-80 padding-p5Y'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-X'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 overflow-hide circle bc-white'
								}),
								children: IMG(svg.male,{fill:'#456'})
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-12 c-secondary middle-Y'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Get more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-X'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 overflow-hide circle bc-white'
								}),
								children: IMG(svg.female,{fill:'#456'})
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-12 c-secondary middle-Y'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Get more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-X'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 overflow-hide circle bc-white'
								}),
								children: IMG(svg.female,{fill:'#456'})
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-12 c-secondary middle-Y'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Get more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-03 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-X'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 overflow-hide circle bc-white'
								}),
								children: IMG(svg.male,{fill:'#456'})
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#', tabindex: 0,
							target: '_self', rel: 'noopener',
							class: 'grid-12 c-secondary middle-Y'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7'
							}),
							children: [
							{
								nodeType: 3, content: 'Get more'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('fee-layer','Pricing Plan (3*grid-04)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X bc-primary-amid padding-X padding-2Y'
			}),
			children: [
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12 max-width-64 bc-secondary c-light padding-p5Y'
				}),
				children: [
				{
					nodeType: 3, content: '<span style="font-weight: bold;">Pricing Plan</span>'
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-X adapt-X adapt-Y max-width-64 border-collapse',
					style: '--fs-text: .875rem;--fs-header: 1.5rem'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left fee-1 padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 use-icon-24px padding-B adapt-Y'
						}),
						children: [
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 middle-XY bc-secondary-dark c-light padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Personal'
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left padding-p25Y'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-XY'
								}),
								children: [
								{
									nodeType: 3,
									content: '<z><span style="font-size: 2rem;"></span><span style="font-size: 3rem;"><span style="font-size: 2rem;"><span style="vertical-align: super;">€</span></span><span style="font-size: 2rem;"><span style="font-size: 3rem;" class="">9<span style="vertical-align: super;"><span style="font-size: 2rem;"><span style="font-size: 1.5rem;">,99</span></span></span><span style="font-size: 2rem;"></span></span></span></span><span style="font-size: 2rem;"><span style="font-size: 3rem;" class=""><span style="font-size: 2rem;"></span></span></span>/month'
								}]
							},
							{
								tagName: 'h4', attributes: (
								{
									class: 'grid-12 fw-600 padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Features'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Publish 1 HTML sites'
								}]
							},								
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '1 users/team members included'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before crossmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'No Single Sign On included'
								}]
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left padding-p25Y'
							}),
							children: [
							{
								tagName: 'h4', attributes: (
								{
									class: 'grid-12 fw-600 padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Hosting'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '1 HTML Site with Connected Domain'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '100 MB Webspace included'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '100 GB Traffic/month'
								}]
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left padding-p25Y'
							}),
							children: [
							{
								tagName: 'h4', attributes: (
								{
									class: 'grid-12 fw-600 padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Service'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Chatbot support'
								}]
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							tabindex: 0, href: '#',
							rel: 'noopener', target: '_self',
							class: 'grid-04 as-button shape middle-XY',
							style: 'fs-text: 1rem'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Get Started'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left fee-1 padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 use-icon-24px padding-B'
						}),
						children: [
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 middle-XY bc-secondary-dark c-light padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Business'
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left padding-p25Y'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-XY'
								}),
								children: [
								{
									nodeType: 3,
									content: '<z><span style="font-size: 2rem;"></span><span style="font-size: 3rem;"><span style="font-size: 2rem;"><span style="vertical-align: super;">€</span></span><span style="font-size: 2rem;"><span style="font-size: 3rem;" class="">19<span style="vertical-align: super;"><span style="font-size: 2rem;"><span style="font-size: 1.5rem;">,99</span></span></span><span style="font-size: 2rem;"></span></span></span></span><span style="font-size: 2rem;"><span style="font-size: 3rem;" class=""><span style="font-size: 2rem;"></span></span></span>/month'
								}]
							},
							{
								tagName: 'h4', attributes: (
								{
									class: 'grid-12 fw-600 padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Features'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Publish 3 HTML sites'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '3 users/team members included'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Single Sign On included'
								}]
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left padding-p25Y'
							}),
							children: [
							{
								tagName: 'h4', attributes: (
								{
									class: 'grid-12 fw-600 padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Hosting'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '3 HTML Site with Connected Domain'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '1 GB Webspace included'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '1 TB Traffic/month'
								}]
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left padding-p25Y'
							}),
							children: [
							{
								tagName: 'h4', attributes: (
								{
									class: 'grid-12 fw-600 padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Service'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Chatbot/Telephone support'
								}]
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							tabindex: 0, href: '#',
							rel: 'noopener', target: '_self',
							class: 'grid-04 as-button shape middle-XY',
							style: '--fs-text: 1rem'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Get Started'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left fee-1 padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 use-icon-24px padding-B'
						}),
						children: [
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 middle-XY bc-secondary-dark c-light padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Professional'
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-XY'
								}),
								children: [
								{
									nodeType: 3,
									content: '<z><span style="font-size: 2rem;"></span><span style="font-size: 3rem;"><span style="font-size: 2rem;"><span style="vertical-align: super;">€</span></span><span style="font-size: 2rem;"><span style="font-size: 3rem;" class="">49<span style="vertical-align: super;"><span style="font-size: 2rem;"><span style="font-size: 1.5rem;">,99</span></span></span><span style="font-size: 2rem;"></span></span></span></span><span style="font-size: 2rem;"><span style="font-size: 3rem;" class=""><span style="font-size: 2rem;"></span></span></span>/month'
								}]
							},
							{
								tagName: 'h4', attributes: (
								{
									class: 'grid-12 fw-600 padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Features'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Publish 25 HTML sites'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '25 users/team members included'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Single Sign On included'
								}]
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left padding-p25Y'
							}),
							children: [
							{
								tagName: 'h4', attributes: (
								{
									class: 'grid-12 fw-600 padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Hosting'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '25 HTML Site with Connected Domain'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '10 GB Webspace included'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: '10 TB Traffic/month'
								}]
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left padding-p25Y'
							}),
							children: [
							{
								tagName: 'h4', attributes: (
								{
									class: 'grid-12 fw-600 padding-p25Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Service'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Chatbot/Telephone support'
								}]
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#', tabindex: 0, target: '_self', rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY',
							style: 'fs-text: 1rem'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Get Started'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('fee-layer','Pricing Plan (3*grid-04)', null, [
		{
			tagName: 'layer', attributes: (
			{
				class: 'grid-12 middle-X bc-primary-amid padding-X padding-2Y'
			}),
			children: [
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12 max-width-64 fw-600 padding-Y'
				}),
				children: [
				{
					nodeType: 3, content: 'Fees Overview'
				}]
			},
			{
				tagName: 'layer', attributes:
				{
					class: 'grid-12 middle-X adapt-X adapt-Y max-width-64 bc-primary-amid'
				},
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left fee-2 padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12'
						}),
						children: [		
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 middle-XY bc-secondary-dark c-light padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Personal'
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left padding-X'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-XY'
								}),
								children: [
								{
									nodeType: 3,
									content: '<span style="font-size: 3rem;"><span style="vertical-align: super;"><span style="font-size: 2rem;">€</span></span>8<span style="font-size: 1.5rem;">.49</span></span>/month'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y padding-Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Single license for app and chart analysis via web.'
								}]
							}]
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-X'
						}),
						children: [	
						{
							tagName: 'a', attributes: (
							{
								href: '#', tabindex: 0, target: '_self', rel: 'noopener',
								class: 'grid-04 as-button shape middle-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Start Now'
								}]
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Limit-Orders'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before crossmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'No Stop-Orders'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before crossmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'No Trailing-Orders'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Up to 10 shares'
								}]
							},
							{
								tagName: 'text', attributes:
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
								},
								children: [
								{
									nodeType: 3, content: 'Up to 5 ETFs'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Up to 2 Cryptos'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before crossmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'No Securities loan'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left fee-2 padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 middle-XY bc-secondary-dark c-light padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Teams'
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left padding-X'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-XY'
								}),
								children: [
								{
									nodeType: 3,
									content: '<z></z><span style="font-size: 3rem;"><span style="vertical-align: super;"><span style="font-size: 2rem;">€</span></span>29<span style="font-size: 1.5rem;">,99</span></span>/month'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y padding-Y'
								}),
								children: [
								{
									nodeType: 3, content: '10 licenses for app and chart analysis via web.'
								}]
							}]
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-X'
						}),
						children: [	
						{
							tagName: 'a', attributes: (
							{
								href: '#', tabindex: 0, target: '_self', rel: 'noopener',
								class: 'grid-04 as-button shape middle-XY'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
								}),
								children: [
								{
									nodeType: 3, content: 'Start Now'
								}]
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Limit-Orders'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Stop-Orders'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before crossmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'No Trailing-Orders'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Up to 100 shares'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Up to 50 ETFs'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'Up to 10 Cryptos'
								}]
							},
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 left display-flex middle-Y icon before crossmark padding-p125Y'
								}),
								children: [
								{
									nodeType: 3, content: 'No Securities loan'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left fee-2 padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 middle-XY bc-secondary-dark c-light padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Enterprise'
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 left padding-X'
							}),
							children: [
							{
								tagName: 'layer', attributes: (
								{
									class: 'grid-12 left'
								}),
								children: [
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 left display-flex middle-XY'
									}),
									children: [
									{
										nodeType: 3,
										content: '<z></z><span class="" style="font-size: 3rem;"><span style="vertical-align: super;"><span style="font-size: 2rem;">€</span></span>199<span style="font-size: 1.5rem;">,99</span></span>/month'
									}]
								},
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 left display-flex middle-Y padding-Y'
									}),
									children: [
									{
										nodeType: 3,
										content: 'Talk to us about your wishes and requirements. We will gladly discuss the details with you.'
									}]
								}]
							}]
						},
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 padding-X'
							}),
							children: [
							{
								tagName: 'a', attributes: (
								{
									href: '#', tabindex: 0, target: '_self', rel: 'noopener',
									class: 'grid-04 as-button shape middle-XY'
								}),
								children: [
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 middle-Y utf-icon after u27a7 padding-X'
									}),
									children: [
									{
										nodeType: 3, content: 'Contact Sales'
									}]
								}]
							},
							{
								tagName: 'layer', attributes: (
								{
									class: 'grid-12 padding-Y'
								}),
								children: [
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
									}),
									children: [
									{
										nodeType: 3, content: 'Limit-Orders'
									}]
								},
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
									}),
									children: [
									{
										nodeType: 3, content: 'Stop-Orders'
									}]
								},
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
									}),
									children: [
									{
										nodeType: 3, content: 'Trailing-Orders'
									}]
								},
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
									}),
									children: [
									{
										nodeType: 3, content: '> 1000 shares'
									}]
								},
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
									}),
									children: [
									{
										nodeType: 3, content: '> 500 ETFs'
									}]
								},
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
									}),
									children: [
									{
										nodeType: 3, content: '> 20 Cryptos'
									}]
								},
								{
									tagName: 'text', attributes: (
									{
										class: 'grid-12 left display-flex middle-Y icon before checkmark c-white c-dark before-bc-secondary padding-p125Y'
									}),
									children: [
									{
										nodeType: 3, content: 'Securities loan'
									}]
								}]
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('slider','Teaser-Slider','padding-p5X', [
		{
			tagName: 'slider', attributes: (
			{
				class: 'grid-12 adapt-Y'
			}),
			children: [
			{
				tagName: 'label', attributes: (
				{
					'tabindex': '0',
					class: 'l-ctrl pos-left middle-XY ellipse overflow-hide bc-dark-light'
				}),
				children: [
				{
					tagName: 'svg', attributes: (
					{
						class: 'use-icon-24px', xmlns, viewBox
					}),
					children: [
					{
						tagName: 'path', attributes: (
						{
							d: 'M7 18 16 15l9 3 2-2-11-4-11 4z'
						})
					}]
				}]
			},
			{
				tagName: 'label', attributes: (
				{
					'tabindex': '0',
					class: 'r-ctrl pos-right middle-XY circle overflow-hide bc-dark-light'
				}),
				children: [
				{
					tagName: 'svg', attributes: (
					{
						class: 'use-icon-24px', xmlns, viewBox
					}),
					children: [
					{
						tagName: 'path', attributes: (
						{
							d: 'M7 18 16 15l9 3 2-2-11-4-11 4z'
						})
					}]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 overflow-hide'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-X'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 overflow-hide circle bc-white'
								}),
								children: IMG(svg.male,{fill:'#456'})
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-X'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 overflow-hide circle bc-white'
								}),
								children: IMG(svg.female,{fill:'#456'})
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 middle-X padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 middle-X padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12 middle-X'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12 overflow-hide circle bc-white'
								}),
								children: IMG(svg.male,{fill:'#456'})
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('slider','Picture-Slider','padding-p5X', [
		{
			tagName: 'slider', attributes: (
			{
				class: 'grid-12 adapt-Y'
			}),
			children: [
			{
				tagName: 'label', attributes: (
				{
					'tabindex': '0',
					class: 'l-ctrl pos-left middle-XY circle overflow-hide bc-dark-light'
				}),
				children: [
				{
					tagName: 'svg', attributes: (
					{
						class: 'use-icon-24px', xmlns, viewBox
					}),
					children: [
					{
						tagName: 'path', attributes: (
						{
							d: 'M7 18 16 15l9 3 2-2-11-4-11 4z'
						})
					}]
				}]
			},
			{
				tagName: 'label', attributes: (
				{
					'tabindex': '0',
					class: 'r-ctrl pos-right middle-XY circle overflow-hide bc-dark-light currentColor'
				}),
				children: [
				{
					tagName: 'svg', attributes: (
					{
						class: 'use-icon-24px', xmlns, viewBox
					}),
					children: [
					{
						tagName: 'path', attributes: (
						{
							d: 'M7 18 16 15l9 3 2-2-11-4-11 4z'
						})
					}]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 overflow-hide'
				}),
				children: [
				{
					tagName: 'picture', attributes: (
					{
						class: 'grid-03 padding-XY'
					}),
					children: asrcs()
				},
				{
					tagName: 'picture', attributes: (
					{
						class: 'grid-03 padding-XY'
					}),
					children: asrcs()
				},
				{
					tagName: 'picture', attributes: (
					{
						class: 'grid-03 padding-XY'
					}),
					children: asrcs()
				},
				{
					tagName: 'picture', attributes: (
					{
						class: 'grid-03 padding-XY'
					}),
					children: asrcs()
				}]
			}]
		}]),
		frame('slider','Teaser-Slider','padding-p5X', [
		{
			tagName: 'slider', attributes: (
			{
				class: 'grid-12 adapt-Y'
			}),
			children: [
			{
				tagName: 'label', attributes: (
				{
					'tabindex': '0',
					class: 'l-ctrl pos-left middle-XY circle overflow-hide bc-dark-light'
				}),
				children: [
				{
					tagName: 'svg', attributes: (
					{
						class: 'use-icon-24px', xmlns, viewBox
					}),
					children: [
					{
						tagName: 'path', attributes: (
						{
							d: 'M7 18 16 15l9 3 2-2-11-4-11 4z'
						})
					}]
				}]
			},
			{
				tagName: 'label', attributes: (
				{
					'tabindex': '0',
					class: 'r-ctrl pos-right middle-XY circle overflow-hide bc-dark-light'
				}),
				children: [
				{
					tagName: 'svg', attributes: (
					{
						class: 'use-icon-24px', xmlns, viewBox
					}),
					children: [
					{
						tagName: 'path', attributes: (
						{
							d: 'M7 18 16 15l9 3 2-2-11-4-11 4z'
						})
					}]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 overflow-hide'
				}),
				children: [
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs()
							}]
						},
						{
							tagName: 'emphasis', attributes: (
							{
								class: 'grid-12 underline'
							}),
							children: [
							{
								nodeType: 3, content: 'Emphasis'
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#', tabindex: 0, target: '_self', rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs()
							}]
						},
						{
							tagName: 'emphasis', attributes: (
							{
								class: 'grid-12 underline'
							}),
							children: [
							{
								nodeType: 3, content: 'Emphasis'
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#', tabindex: 0, target: '_self', rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				},
				{
					tagName: 'teaser', attributes: (
					{
						class: 'grid-04 left padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-Y'
						}),
						children: [
						{
							tagName: 'layer', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'grid-12'
								}),
								children: asrcs()
							}]
						},
						{
							tagName: 'emphasis', attributes: (
							{
								class: 'grid-12 underline'
							}),
							children: [
							{
								nodeType: 3, content: 'Emphasis'
							}]
						},
						{
							tagName: 'h3', attributes: (
							{
								class: 'grid-12 padding-Y'
							}),
							children: [
							{
								nodeType: 3, content: 'Headline'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: Text0
							}]
						}]
					},
					{
						tagName: 'a', attributes: (
						{
							href: '#', tabindex: 0, target: '_self', rel: 'noopener',
							class: 'grid-04 as-button shape middle-XY'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 middle-Y utf-icon padding-X'
							}),
							children: [
							{
								nodeType: 3, content: 'Read more'
							}]
						}]
					}]
				}]
			}]
		}]),
		frame('footer','Footer', null, [
		{
			tagName: 'footer', attributes: (
			{
				class: 'grid-12 middle-X c-light bc-secondary padding-2XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-X max-width-64'
				}),
				children: [
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-03 padding-XY'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 right mobile-align-left padding-R'
						}),
						children: [
						{
							tagName: 'picture', attributes: (
							{
								class: 'grid-12 max-width-08 circle bc-black'
							}),
							children: IMG(svg.dancer,{fill:'white'})
						}]
					}]
				},
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-03 left padding-p5Y padding-X'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 fw-600'
							}),
							children: [
							{
								nodeType: 3, content: 'Company'
							}]
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-p5Y'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: 'Street 00'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: '000 City'
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0, rel: 'noopener',
								target: '_self', href: 'tel:+49-0',
								class: 'grid-04 display-block'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon before u2706'
								}),
								children: [
								{
									nodeType: 3, content: '(+49) 0'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0, rel: 'noopener',
								target: '_self', href: 'info@...',
								class: 'grid-04 display-block'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'info@domain'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-03 left padding-p5Y padding-X'
					}),
					children: [
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 fw-600'
						}),
						children: [
						{
							nodeType: 3, content: 'Infos'
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-p5Y'
						}),
						children: [
						{
							tagName: 'a', attributes: (
							{
								href: '#', tabindex: 0,
								rel: 'noopener', target: '_self',
								class: 'grid-04 display-block'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'About us'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: 'imprint/index.html',
								tabindex: 0, rel: 'noopener',
								target: '_self',
								class: 'grid-04 display-block'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Imprint'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#', tabindex: 0,
								rel: 'noopener', target: '_self',
								class: 'grid-04 display-block'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'License Agreement'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#', tabindex: 0,
								rel: 'noopener', target: '_self',
								class: 'grid-04 display-block'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Cookie policy'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-03 left padding-p5Y padding-X'
					}),
					children: [
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 fw-600'
						}),
						children: [
						{
							nodeType: 3, content: 'Resources'
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12 padding-p5Y'
						}),
						children: [
						{
							tagName: 'a', attributes: (
							{
								href: '#', tabindex: 0,
								rel: 'noopener', target: '_self',
								class: 'grid-04 display-block'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Photo credits'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#', tabindex: 0,
								rel: 'noopener', target: '_self',
								class: 'grid-04 display-block'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Job Opportunities'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								href: '#', tabindex: 0,
								rel: 'noopener', target: '_self',
								class: 'grid-04 display-block'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Archieves'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-06 middle-X padding-XY', style: (
						{
							'justify-content': 'unset!important'
						})
					}),
					children: [
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 fw-600 padding-p5Y'
						}),
						children: [
						{
							'nodeType': 3,
							'content': 'Social Networks'
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							name: 'Social-Networks', class: 'grid-12 use-icon-32px'
						}),
						children: [
						{
							tagName: 'a', attributes: (
							{
								class: 'grid-01 middle-X padding-p25XY',
								tabindex: 0, href: 'https://',
								rel: 'noopener', target: '_blank'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'group-12 icon facebook'
								}),
								children: IMG(svg.facebook,{fill:'#fff'})
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								class: 'grid-01 middle-X padding-p25XY',
								tabindex: 0, href: 'https://',
								rel: 'noopener', target: '_blank'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'group-12 icon X'
								}),
								children: IMG(svg.ex,{fill:'#fff'})
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								class: 'grid-01 middle-X padding-p25XY',
								tabindex: 0, href: 'https://',
								rel: 'noopener', target: '_blank'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'group-12 icon whatsapp'
								}),
								children: IMG(svg.whatsapp,{fill:'#0cc143'})
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								class: 'grid-01 middle-X padding-p25XY',
								tabindex: 0, href: 'https://',
								rel: 'noopener', target: '_blank'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'group-12 icon tiktok'
								}),
								children: IMG(svg.tiktok,{fill:'white'})
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								class: 'grid-01 middle-X padding-p25XY',
								tabindex: 0, href: 'https://',
								rel: 'noopener', target: '_blank'
							}),
							children: [
							{
								tagName: 'picture', attributes: (
								{
									class: 'group-12 icon linkedin'
								}),
								children: IMG(svg.linkedin,{fill:'white'})
							}]
						}]
					}]
				}]
			},
			{
				tagName: 'h5', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: '© Copyright 2025 Company | Designed with Yare'
				}]
			}]
		}]),
		frame('footer','Footer', 'mark-external-links', [
		{
			tagName: 'footer', attributes: (
			{
				class: 'grid-12 middle-X c-light bc-secondary padding-2XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-X padding-Y max-width-64 padding-XY'
				}),
				children: [
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-03 left padding-p5Y padding-X'
					}),
					children: [
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12 fw-600 padding-p5Y'
							}),
							children: [
							{
								nodeType: 3, content: '{Company}'
							}]
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: 'Street 00'
							}]
						},
						{
							tagName: 'text', attributes: (
							{
								class: 'grid-12'
							}),
							children: [
							{
								nodeType: 3, content: '000 City'
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: 'tel:+49-0',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12 middle-Y utf-icon before u2706'
								}),
								children: [
								{
									nodeType: 3, content: '(+49) 0'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: 'info@{domain}',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'info@{domain}'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-03 left padding-p5Y padding-X'
					}),
					children: [
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 fw-600 padding-p5Y'
						}),
						children: [
						{
							nodeType: 3, content: 'Unternehmen'
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: '#',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Alles über UNS'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: '#',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Presse'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: '#',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Jobs & Praktika'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: '#',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Hilfe & Kontakt'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-03 left padding-p5Y padding-X'
					}),
					children: [
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 fw-600 padding-p5Y'
						}),
						children: [
						{
							nodeType: 3, content: 'Rechtliches'
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							class: 'grid-12'
						}),
						children: [
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: '#',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Bildnachweise'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: '#',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Cookies verwalten'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: '#',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Datenschutz'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: '#',
								rel: 'noopener',
								target: '_self'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Impressum'
								}]
							}]
						}]
					}]
				},
				{
					tagName: 'layer', attributes: (
					{
						class: 'grid-03 left padding-p5Y padding-X'
					}),
					children: [
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 fw-600 padding-p5Y'
						}),
						children: [
						{
							nodeType: 3, content: 'Soziale Medien'
						}]
					},
					{
						tagName: 'layer', attributes: (
						{
							name: 'Social-Networks', class: 'grid-12 use-icon-32px'
						}),
						children: [
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: 'https://',
								rel: 'noopener',
								target: '_blank'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Facebook'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: 'https://',
								rel: 'noopener',
								target: '_blank'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Instagram'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: 'https://',
								rel: 'noopener',
								target: '_blank'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Twitch'
								}]
							}]
						},
						{
							tagName: 'a', attributes: (
							{
								tabindex: 0,
								class: 'grid-04 display-block',
								href: 'https://',
								rel: 'noopener',
								target: '_blank'
							}),
							children: [
							{
								tagName: 'text', attributes: (
								{
									class: 'grid-12'
								}),
								children: [
								{
									nodeType: 3, content: 'Tiktok'
								}]
							}]
						}]
					}]
				}]
			},
			{
				tagName: 'h5', attributes: (
				{
					class: 'grid-12 padding-Y'
				}),
				children: [
				{
					nodeType: 3, content: '© Copyright 2025 {Company name} | Designed with Yare'
				}]
			}]
		}]),
		frame('mcolumn','Text (grid-06)', 'grid-06 max-width-100', [
		{
			tagName: 'text', attributes: (
			{
				class: 'grid-12 left multi-column column-gap-2 col-rule-width-1 col-rule-style-solid col-rule-color-999 padding-XY'
			}),
			children: [
			{
				nodeType: 3, content: Text
			}]
		}]),
		frame('mcolumn','Cite (gird-06)', 'grid-06 max-width-100', [
		{
			tagName: 'cite', attributes: (
			{
				class: 'grid-12 left multi-column column-gap-2 col-rule-width-1 col-rule-style-solid col-rule-color-999 padding-XY'
			}),
			children: [
			{
				nodeType: 3, content: Text
			}]
		}]),
		frame('mcolumn','Enum (grid-12)', 'grid-12 max-width-100 padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 outlined left multi-column column-gap-2 col-rule-width-1 col-rule-style-solid col-rule-color-999 padding-XY'
			}),
			children: [
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: 'Headline'
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: Text0
				}]
			},
			{
				tagName: 'h3', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: 'Sub-Headline'
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			},
			{
				tagName: 'h3', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: 'Sub-Headline'
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			},
			{
				tagName: 'h2', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: 'Headline'
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: Text0
				}]
			},
			{
				tagName: 'h3', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: 'Sub-Headline'
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			}]
		}]),
		frame('enum','Enum (decimal)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 decimal-p padding-p5X padding-Y'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			}]
		}]),
		frame('enum','Enum (decimal outside)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 decimal-p outside padding-p5X padding-Y'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			}]
		}]),
		frame('enum','Enum (latin)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 latin-b padding-p5X padding-Y'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			}]
		}]),
		frame('enum','Enum (latin outside)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 latin-b outside padding-p5X padding-Y'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			}]
		}]),
		frame('enum','Enum (roman)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 roman-p padding-p5X padding-Y'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			}]
		}]),
		frame('enum','Enum (roman outside)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 roman-p outside padding-p5X padding-Y'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left'
				}),
				children: [
				{
					nodeType: 3, content: Text
				}]
			}]
		}]),
/*
		frame('special','Enum (chain decimal)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 chain left padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'a', attributes: (
				{
					tabindex: 0,
					href: 'tel:+49-0',
					target: '_self',
					rel: 'noopener',
					class: 'grid-04 as-button shape middle-XY bc-secondary padding-p5Y padding-X'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 middle-Y utf-icon before u2706'
					}),
					children: [
					{
						nodeType: 3, content: 'Call Us Now'
					}]
				}]
			}]
		}]),
*/
		frame('special','Enum (chain decimal)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 chain left padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y before-bc-secondary before-c-light'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y before-bc-secondary before-c-light'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y before-bc-secondary before-c-light'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'a', attributes: (
				{
					tabindex: 0,
					href: 'tel:+49-0',
					target: '_self',
					rel: 'noopener',
					class: 'grid-04 as-button shape middle-XY bc-secondary padding-p5Y padding-X'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 middle-Y utf-icon before u2706'
					}),
					children: [
					{
						nodeType: 3, content: 'Call Us Now'
					}]
				}]
			}]
		}]),
		frame('special','Enum (chain latin)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 chain latin left padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'a', attributes: (
				{
					tabindex: 0,
					href: 'tel:+49-0',
					target: '_self',
					rel: 'noopener',
					class: 'grid-04 as-button shape middle-XY bc-secondary padding-p5Y padding-X'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 middle-Y utf-icon before u2706'
					}),
					children: [
					{
						nodeType: 3, content: 'Call Us Now'
					}]
				}]
			}]
		}]),
		frame('special','Enum (chain latin)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 chain latin left padding-XY'
			}),
			children: [
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y before-bc-secondary before-c-light'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y before-bc-secondary before-c-light'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 middle-Y before-bc-secondary before-c-light'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 left'
					}),
					children: [
					{
						nodeType: 3, content: Text0
					}]
				}]
			},
			{
				tagName: 'a', attributes: (
				{
					tabindex: 0,
					href: 'tel:+49-0',
					target: '_self',
					rel: 'noopener',
					class: 'grid-04 as-button shape middle-XY bc-secondary padding-p5Y padding-X'
				}),
				children: [
				{
					tagName: 'text', attributes: (
					{
						class: 'grid-12 middle-Y utf-icon before u2706'
					}),
					children: [
					{
						nodeType: 3, content: 'Call Us Now'
					}]
				}]
			}]
		}]),
		frame('special','Enum (loop decimal)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 loop decimal left padding-XY'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left middle-Y'
				}),
				children: [
				{
					nodeType: 3, content: Text0
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left middle-Y'
				}),
				children: [
				{
					nodeType: 3, content: Text0
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12'
				}),
				children: [
				{
					tagName: 'a', attributes: (
					{
						tabindex: 0,
						href: 'tel:+49-0',
						target: '_self',
						rel: 'noopener',
						class: 'grid-04 as-button shape middle-XY bc-secondary padding-p5Y padding-X'
					}),
					children: [
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 middle-Y utf-icon before u2706'
						}),
						children: [
						{
							nodeType: 3, content: 'Call Us Now'
						}]
					}]
				}]
			}]
		}]),
		frame('special','Enum (loop decimal)','padding-X', [
		{
			tagName: 'enum', attributes: (
			{
				class: 'grid-12 loop decimal left padding-XY'
			}),
			children: [
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left middle-Y before-bc-secondary before-c-light'
				}),
				children: [
				{
					nodeType: 3, content: Text0
				}]
			},
			{
				tagName: 'text', attributes: (
				{
					class: 'grid-12 left middle-Y before-bc-secondary before-c-light'
				}),
				children: [
				{
					nodeType: 3, content: Text0
				}]
			},
			{
				tagName: 'layer', attributes: (
				{
					class: 'grid-12 before-bc-secondary before-c-light'
				}),
				children: [
				{
					tagName: 'a', attributes: (
					{
						tabindex: 0,
						href: 'tel:+49-0',
						target: '_self',
						rel: 'noopener',
						class: 'grid-04 as-button shape middle-XY bc-secondary padding-p5Y padding-X'
					}),
					children: [
					{
						tagName: 'text', attributes: (
						{
							class: 'grid-12 middle-Y utf-icon before u2706'
						}),
						children: [
						{
							nodeType: 3, content: 'Call Us Now'
						}]
					}]
				}]
			}]
		}])
	]);
	let [image,active,root,body,adapt] = (
	[
		null, null, null, null, function(χ)
		{
			sources.forEach(function(src)
			{
				src.setAttribute('data-root',χ.path);
				src.setAttribute('data-key',χ.key);
			});
		}
	]);
	let [gen,init,toggle,add,complete,adaptKeys,get] = (
	[
		/* gen */ function(χ,i)
		{
			if (!χ.nodeType && χ.tagName != 'lang')
			{
				χ.setAttribute('id',''+i);
				χ.setAttribute('effect',true);
			};
			let type = 'image/svg+xml';
			let srcs = χ.getElementsByTagName('source');
			srcs.forEach(function(src)
			{
				let media = src.getAttribute('media');
				if (media == 'all') return;
				sources.push(src); if (!media)
				{
					if (!src.getAttribute('srcset'))
					{
						src.attributes = {type};
						src.setAttribute('srcset',image);
					};
				}
				else src.setAttribute('type',type);
			});
			return χ;
		},
		/* init */ function(χ)
		{
			patterns.forEach(function(p,i)
			{
				map.set(i,p); gen(p.children[0],i);
			});
			return map;
		},
		/* toggle */ function(χ)
		{
			let elem = body.getElementById(χ);
			if (!elem.checked) elem.checked = true;
		},
		/* add */ function(χ,ʩ)
		{
			let h, fc, pattern = gen(χ,map.size);
			/* avoid delete if pattern click for clipboards */
			pattern.onclick = function(e){e.stopPropagation()};
			pattern = frame('clipboard','Pattern','grid-0 middle-XY',[pattern]);
			map.set(map.size,pattern); adapt(active);
			pattern = yasm(pattern,ʩ);
			let layer = body.getElementById('clipboard');
			layer.insertBefore(pattern,layer.firstChild);
			fc = pattern.firstChild; h = fc.offsetHeight||0;
			/* needed for absolute position elements 
			if (h) pattern.style.setProperty('height',h+10+'px');*/
			root.sendEvent('DOMContentLoaded');
		},
		/* complete */ function(χ,ʩ)
		{
			let html = χ.firstChild; body = html.lastChild;
			body.appendChild(yasm(accordion,ʩ));
			root = χ; for (let i = 0; i < map.size; ++i)
			{
				let p; if (!(p = map.get(i))) continue;
				let type = p.getAttribute('type');
				let layer = χ.getElementById(type);
				layer.appendChild(yasm(p,ʩ));
			};
			kernel.lazy(window,root,new Set([]),true);
			return true;
		},
		/* adaptKeys */ function(χ,RedisDB)
		{
			let key = [χ,'img','image.svg'].join('/');
			RedisDB.set(key,image);
			adapt(active={path:χ,key});
		},
		/* get */ function(χ)
		{
			let pattern = map.get(χ).children[0];
			delete pattern.attributes.id;
			delete pattern.attributes.effect;
			return pattern;
		}
	]);
	init(image=imageb64(img16x9('image')));
	return {toggle,add,complete,adaptKeys,image,get,Text};
})
('Se­diam vo­lup­tua ve­ro et ac­cu­sam ju­sto in do­lor­es et rebum.');
