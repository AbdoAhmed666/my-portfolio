(globalThis.TURBOPACK||(globalThis.TURBOPACK=[])).push(["object"==typeof document?document.currentScript:void 0,9565,e=>{"use strict";var t=e.i(43476),r=e.i(71645),i=e.i(75056),o=e.i(25234),a=e.i(28600),s=e.i(90072);let l={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var n=s;class u{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}let h=new n.OrthographicCamera(-1,1,1,-1,0,1);class d extends n.BufferGeometry{constructor(){super(),this.setAttribute("position",new n.Float32BufferAttribute([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new n.Float32BufferAttribute([0,2,0,0,2,0],2))}}let c=new d;class m{constructor(e){this._mesh=new n.Mesh(c,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,h)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class f extends u{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof s.ShaderMaterial?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=s.UniformsUtils.clone(e.uniforms),this.material=new s.ShaderMaterial({name:void 0!==e.name?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new m(this.material)}render(e,t,r){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=r.texture),this._fsQuad.material=this.material,this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class p extends u{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,r){let i,o,a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0),this.inverse?(i=0,o=1):(i=1,o=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,i,0xffffffff),s.buffers.stencil.setClear(o),s.buffers.stencil.setLocked(!0),e.setRenderTarget(r),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,0xffffffff),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class v extends u{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class g{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),void 0===t){const r=e.getSize(new s.Vector2);this._width=r.width,this._height=r.height,(t=new s.WebGLRenderTarget(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:s.HalfFloatType})).texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new f(l),this.copyPass.material.blending=s.NoBlending,this.timer=new s.Timer}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);-1!==t&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),void 0===e&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),r=!1;for(let t=0,i=this.passes.length;t<i;t++){let i=this.passes[t];if(!1!==i.enabled){if(i.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),i.render(this.renderer,this.writeBuffer,this.readBuffer,e,r),i.needsSwap){if(r){let t=this.renderer.getContext(),r=this.renderer.state.buffers.stencil;r.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),r.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}void 0!==p&&(i instanceof p?r=!0:i instanceof v&&(r=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(void 0===e){let t=this.renderer.getSize(new s.Vector2);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,(e=this.renderTarget1.clone()).setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let r=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(r,i),this.renderTarget2.setSize(r,i);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(r,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}let x={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class y extends u{constructor(){super(),this.isOutputPass=!0,this.uniforms=s.UniformsUtils.clone(x.uniforms),this.material=new s.RawShaderMaterial({name:x.name,uniforms:this.uniforms,vertexShader:x.vertexShader,fragmentShader:x.fragmentShader}),this._fsQuad=new m(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,r){this.uniforms.tDiffuse.value=r.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},s.ColorManagement.getTransfer(this._outputColorSpace)===s.SRGBTransfer&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===s.LinearToneMapping?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===s.ReinhardToneMapping?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===s.CineonToneMapping?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===s.ACESFilmicToneMapping?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===s.AgXToneMapping?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===s.NeutralToneMapping?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===s.CustomToneMapping&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),!0===this.renderToScreen?e.setRenderTarget(null):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil)),this._fsQuad.render(e)}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class w extends u{constructor(e,t,r=null,i=null,o=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=r,this.clearColor=i,this.clearAlpha=o,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new s.Color}render(e,t,r){let i,o,a=e.autoClear;e.autoClear=!1,null!==this.overrideMaterial&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),null!==this.clearColor&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),null!==this.clearAlpha&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),!0==this.clearDepth&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:r),!0===this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),null!==this.clearColor&&e.setClearColor(this._oldClearColor),null!==this.clearAlpha&&e.setClearAlpha(i),null!==this.overrideMaterial&&(this.scene.overrideMaterial=o),e.autoClear=a}}let b={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new s.Color(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class M extends u{constructor(e,t=1,r,i){super(),this.strength=t,this.radius=r,this.threshold=i,this.resolution=void 0!==e?new s.Vector2(e.x,e.y):new s.Vector2(256,256),this.clearColor=new s.Color(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new s.WebGLRenderTarget(o,a,{type:s.HalfFloatType}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){const t=new s.WebGLRenderTarget(o,a,{type:s.HalfFloatType});t.texture.name="UnrealBloomPass.h"+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);const r=new s.WebGLRenderTarget(o,a,{type:s.HalfFloatType});r.texture.name="UnrealBloomPass.v"+e,r.texture.generateMipmaps=!1,this.renderTargetsVertical.push(r),o=Math.round(o/2),a=Math.round(a/2)}this.highPassUniforms=s.UniformsUtils.clone(b.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new s.ShaderMaterial({uniforms:this.highPassUniforms,vertexShader:b.vertexShader,fragmentShader:b.fragmentShader}),this.separableBlurMaterials=[];const n=[6,10,14,18,22];o=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(n[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new s.Vector2(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1,this.compositeMaterial.uniforms.bloomFactors.value=[1,.8,.6,.4,.2],this.bloomTintColors=[new s.Vector3(1,1,1),new s.Vector3(1,1,1),new s.Vector3(1,1,1),new s.Vector3(1,1,1),new s.Vector3(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=s.UniformsUtils.clone(l.uniforms),this.blendMaterial=new s.ShaderMaterial({uniforms:this.copyUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader,premultipliedAlpha:!0,blending:s.AdditiveBlending,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new s.Color,this._oldClearAlpha=1,this._basic=new s.MeshBasicMaterial,this._fsQuad=new m(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let r=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(r,i);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(r,i),this.renderTargetsVertical[e].setSize(r,i),this.separableBlurMaterials[e].uniforms.invSize.value=new s.Vector2(1/r,1/i),r=Math.round(r/2),i=Math.round(i/2)}render(e,t,r,i,o){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),o&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let s=this.renderTargetBright;for(let t=0;t<this.nMips;t++)this._fsQuad.material=this.separableBlurMaterials[t],this.separableBlurMaterials[t].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[t].uniforms.direction.value=M.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[t]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[t].uniforms.colorTexture.value=this.renderTargetsHorizontal[t].texture,this.separableBlurMaterials[t].uniforms.direction.value=M.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[t]),e.clear(),this._fsQuad.render(e),s=this.renderTargetsVertical[t];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,o&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?e.setRenderTarget(null):e.setRenderTarget(r),this._fsQuad.render(e),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){let t=[],r=e/3;for(let i=0;i<e;i++)t.push(.39894*Math.exp(-.5*i*i/(r*r))/r);return new s.ShaderMaterial({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new s.Vector2(.5,.5)},direction:{value:new s.Vector2(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {

					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;

					for ( int i = 1; i < KERNEL_RADIUS; i ++ ) {

						float x = float( i );
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new s.ShaderMaterial({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}M.BlurDirectionX=new s.Vector2(1,0),M.BlurDirectionY=new s.Vector2(0,1);var T=e.i(75157),C=e.i(8684),S=e.i(76304),_=e.i(29736);let j={"ai-sales-assistant":{x:-.4,z:-.3,turn:.32,view:.1},"shop-assistant":{x:5.4,z:2.8,turn:.4,view:-.1},"ai-interview-agent":{x:-2.05,z:5.85,turn:.24,view:-.12},"ai-internal-knowledge-assistant":{x:-8.15,z:.65,turn:.02,view:-.38},"gesture-smart-home":{x:7.4,z:-5,turn:.5,view:.82}},z={lighthouse:2.5,station:3.6,facility:.5,control:.5,tower:1.1};function P(e,t,r){let i=e/2,o=t/2;return[[-i+r,o],[i-r,o],[i,o-r],[i,-o+r],[i-r,-o],[-i+r,-o],[-i,-o+r],[-i,o-r]]}class E{origin;turn;position;normal;wall;size;meta;constructor(e,t){this.origin=e,this.turn=t,this.position=[],this.normal=[],this.wall=[],this.size=[],this.meta=[]}vertex(e,t,r,i,o,a,s){let l=Math.cos(this.turn),n=Math.sin(this.turn);this.position.push(e*l+r*n+this.origin[0],t+this.origin[1],-e*n+r*l+this.origin[2]),this.normal.push(i[0]*l+i[2]*n,i[1],-i[0]*n+i[2]*l),this.wall.push(...o),this.size.push(...a),this.meta.push(...s)}prism(e,t,r,i,o,a,s,l){let n=r-t;if(e.forEach((l,u)=>{let h=e[(u+1)%e.length],d=h[0]-l[0],c=h[1]-l[1],m=Math.hypot(d,c);if(m<1e-4)return;let f=[-c/m,0,d/m],p=[m,n],v=[i,s(u),o,a];for(let[e,i,o]of[[l,t,[0,0]],[h,t,[m,0]],[h,r,[m,n]],[l,t,[0,0]],[h,r,[m,n]],[l,r,[0,n]]])this.vertex(e[0],i,e[1],f,o,p,v)}),!l)return;let u=[i,-1,o,a];for(let t=1;t<e.length-1;t+=1)for(let i of[e[0],e[t],e[t+1]])this.vertex(i[0],r,i[1],[0,1,0],[0,0],[1,1],u)}build(){let e=new s.BufferGeometry,t=(t,r,i)=>e.setAttribute(t,new s.Float32BufferAttribute(r,i));return t("position",this.position,3),t("normal",this.normal,3),t("aWall",this.wall,2),t("aSize",this.size,2),t("aMeta",this.meta,4),e}}let k="#ffcf94",A="#ffb454",R="#6cc4ff",N=`
  vec3 skyColor(vec3 d) {
    float h = max(d.y, 0.0);
    vec3 zenith = vec3(0.0012, 0.0030, 0.0105);
    vec3 upper  = vec3(0.0035, 0.0120, 0.0340);
    vec3 low    = vec3(0.0130, 0.0480, 0.0860);
    vec3 col = mix(low, upper, smoothstep(0.0, 0.16, h));
    col = mix(col, zenith, smoothstep(0.10, 0.60, h));
    // Afterglow, low on the far shore behind the lighthouse.
    vec2 flat2 = normalize(d.xz + vec2(1e-5));
    float side = max(dot(flat2, normalize(vec2(-0.42, -0.91))), 0.0);
    col += vec3(0.95, 0.38, 0.10) * pow(side, 18.0) * exp(-h * 20.0) * 0.30;
    col += vec3(0.24, 0.10, 0.11) * pow(side, 6.0) * exp(-h * 10.0) * 0.10;
    return col;
  }
`,B=`
  float hash(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
      f.y
    );
  }
`,W=`
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
`;function F(e){return new s.ShaderMaterial({uniforms:{uTime:{value:0},uGlow:{value:new Float32Array(32)},uWarm:{value:new s.Color(k)},uGold:{value:new s.Color(A)},uBlue:{value:new s.Color(R)},uHaze:{value:new s.Color("#1c3a56")},uMirrored:{value:+!!e}},vertexShader:`
      attribute vec2 aWall;
      attribute vec2 aSize;
      attribute vec4 aMeta;
      uniform float uGlow[32];
      varying vec2 vWall;
      varying vec2 vSize;
      varying vec4 vMeta;
      varying vec3 vNormalW;
      varying vec3 vUpW;
      varying vec3 vWorld;
      varying float vGlow;
      void main() {
        vWall = aWall;
        vSize = aSize;
        vMeta = aMeta;
        vGlow = uGlow[int(aMeta.x + 0.5)];
        mat3 m = mat3(modelMatrix);
        vNormalW = m * normal;
        vUpW = m * vec3(0.0, 1.0, 0.0);
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying vec2 vWall;
      varying vec2 vSize;
      varying vec4 vMeta;
      varying vec3 vNormalW;
      varying vec3 vUpW;
      varying vec3 vWorld;
      varying float vGlow;
      uniform float uTime;
      uniform float uMirrored;
      uniform vec3 uWarm;
      uniform vec3 uGold;
      uniform vec3 uBlue;
      uniform vec3 uHaze;
      ${B}
      ${N}

      /** Colour of a room seen through a pane. */
      vec3 room(vec2 at, vec2 size, vec3 ray, vec2 id, vec3 light) {
        const float depth = 1.15;
        vec3 inv = 1.0 / max(abs(ray), vec3(1e-3));
        float tx = (ray.x > 0.0 ? size.x - at.x : at.x) * inv.x;
        float ty = (ray.y > 0.0 ? size.y - at.y : at.y) * inv.y;
        float tz = depth * inv.z;
        float t = min(tx, min(ty, tz));
        vec3 hit = vec3(at, 0.0) + ray * t;
        float deep = 1.0 - 0.45 * hit.z / depth;
        if (t == ty) {
          if (ray.y > 0.0) {
            // Ceiling, with a strip light.
            float strip = smoothstep(0.16, 0.05, abs(hit.x / size.x - 0.5));
            return light * (0.42 + 1.5 * strip) * deep;
          }
          return light * 0.20 * deep;
        }
        if (t == tz) {
          // Back wall, with shelves or desks as a darker lower part.
          float unit = floor(clamp(hit.x / size.x, 0.0, 0.999) * 5.0);
          float top = 0.22 + 0.36 * hash(id + unit * 1.7);
          float shade = hit.y / size.y < top ? 0.30 : 0.74;
          return light * shade * deep;
        }
        return light * 0.46 * deep;
      }

      void main() {
        vec3 n = normalize(vNormalW);
        vec3 toEye = normalize(cameraPosition - vWorld);
        float bays = floor(vMeta.y + 0.5);
        float storey = floor(vMeta.x + 0.5);
        vec3 trim = mix(uBlue, uGold, vMeta.z);

        vec3 mirrorDir = reflect(-toEye, n);
        mirrorDir.y = abs(mirrorDir.y);
        vec3 sky = skyColor(normalize(mirrorDir));
        float facing = clamp(dot(n, toEye), 0.0, 1.0);
        float fresnel = 0.05 + 0.75 * pow(1.0 - facing, 4.0);

        // Metal: cool light from above, afterglow from the far shore.
        float up = clamp(n.y, 0.0, 1.0);
        float glowSide = clamp(dot(n, normalize(vec3(-0.42, 0.1, -0.91))), 0.0, 1.0);
        float moon = clamp(dot(n, normalize(vec3(0.55, 0.55, 0.62))), 0.0, 1.0);
        vec3 metal = vec3(0.0060, 0.0095, 0.0150)
          + vec3(0.0150, 0.0260, 0.0420) * moon
          + vec3(0.0300, 0.0110, 0.0050) * glowSide
          + vec3(0.0060, 0.0110, 0.0190) * up
          + sky * 0.12;

        vec3 col = metal;

        if (bays < -1.5) {
          // The lit edge of a slab.
          col = trim * (0.25 + 1.5 * min(vGlow, 1.0) + 2.2 * max(vGlow - 1.0, 0.0));
        } else if (bays > -0.5) {
          // On a wall seen edge-on, antialiasing can sample far outside the
          // wall. Unclamped, that made one pixel endlessly bright and bloom
          // turned it into a flash.
          vec2 at = clamp(vWall, vec2(0.0), vSize);
          at.x += uMirrored * sin(vWorld.y * 11.0 + uTime * 1.7) * 0.022
                * clamp(-vWorld.y, 0.0, 2.0);

          bool lit = bays > 0.5;
          float edge = 0.11;
          float head = 0.13;
          float count = lit ? bays : max(1.0, floor(vSize.x / 1.1));
          float bayWidth = (vSize.x - edge * 2.0) / count;
          float x = at.x - edge;
          float bay = clamp(floor(x / bayWidth), 0.0, count - 1.0);
          float bx = x - bay * bayWidth;
          float pier = 0.055;
          float openW = bayWidth - pier * 2.0;
          float openH = vSize.y - head * 2.0;
          vec2 q = vec2(bx - pier, at.y - head);

          if (q.x > 0.0 && q.x < openW && q.y > 0.0 && q.y < openH
              && at.x > edge && at.x < vSize.x - edge) {
            float rows = max(1.0, floor(openH / 0.62 + 0.5));
            float cols = max(1.0, floor(openW / 0.34 + 0.5));
            vec2 roomSize = vec2(openW, openH / rows);
            float row = floor(q.y / roomSize.y);
            vec2 id = vec2(bay + storey * 7.0 + (lit ? 0.0 : 61.0), row);

            // Frames between panes. Width follows the pixel, so distant
            // windows do not shimmer.
            vec2 grid = vec2(q.x / (openW / cols), q.y / roomSize.y);
            vec2 px = fwidth(grid);
            vec2 g = abs(fract(grid - 0.5) - 0.5);
            vec2 w = vec2(0.045, 0.040);
            vec2 line = smoothstep(w + px, w, g) * clamp(w * 2.0 / max(px, 1e-4), 0.0, 1.0);
            float frame = max(line.x, line.y);

            vec3 t = normalize(cross(vUpW * (1.0 - 2.0 * uMirrored), n));
            vec3 look = -toEye;
            vec3 ray = vec3(dot(look, t), dot(look, vUpW), max(dot(look, -n), 0.05));
            vec2 local = vec2(q.x, q.y - row * roomSize.y);

            float seed = hash(id + 0.37);
            vec3 tone = mix(uWarm, uBlue, vMeta.w * 0.92);
            tone *= 0.72 + 0.5 * seed;
            float rest = lit ? 0.62 + 0.38 * seed : 0.0;
            float level = lit
              ? rest * min(vGlow, 1.0) + 1.15 * max(vGlow - 1.0, 0.0)
              : 0.035 + 0.05 * step(0.6, seed) * min(vGlow, 1.0)
                + 0.16 * max(vGlow - 1.0, 0.0);
            vec3 inside = room(local, roomSize, ray, id, tone) * level * 1.35;

            vec3 glass = inside * (1.0 - fresnel * 0.7) + sky * fresnel * 1.5;
            col = mix(glass, metal * 0.8, frame);
          }

          // A little of the slab light falls on the wall under it.
          float wash = exp(-(vSize.y - at.y) * 7.0);
          col += trim * wash * 0.10 * vGlow;
        }

        // Ground contact: darker near the quay.
        col *= mix(0.55, 1.0, smoothstep(0.1, 1.2, abs(vWorld.y)));

        if (uMirrored > 0.5) {
          col *= 0.85 * exp(min(vWorld.y, 0.0) * 0.13);
        }

        float haze = 1.0 - exp(-pow(length(cameraPosition - vWorld) * 0.0085, 2.0));
        col = clamp(mix(col, uHaze * 0.35, haze), 0.0, 8.0);

        gl_FragColor = vec4(col, 1.0);
        ${W}
      }
    `})}function G(e){return new s.ShaderMaterial({transparent:!0,depthWrite:!1,blending:s.AdditiveBlending,uniforms:{uColor:{value:new s.Color(e)},uPower:{value:1}},vertexShader:`
      varying vec2 vAt;
      void main() {
        vAt = position.xy * 2.0;
        vec4 centre = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
        float scale = length(modelMatrix[0].xyz);
        centre.xy += position.xy * scale;
        gl_Position = projectionMatrix * centre;
      }
    `,fragmentShader:`
      varying vec2 vAt;
      uniform vec3 uColor;
      uniform float uPower;
      void main() {
        float d = length(vAt);
        float core = exp(-d * d * 26.0);
        float halo = pow(max(1.0 - d, 0.0), 2.6);
        gl_FragColor = vec4(uColor * (core * 1.4 + halo * 0.42) * uPower, 1.0);
        ${W}
      }
    `})}var U=e.i(56420);let D=(0,U.default)("arrow-left",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]),I=(0,U.default)("arrow-right",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]),O=(0,U.default)("chevron-down",[["path",{d:"m6 9 6 6 6-6",key:"qrunsl"}]]),L="text-[#ffc987]";function V({harbour:e,current:r,position:i,storey:o,onVisit:a,onOverview:s,onStorey:l,onHoverStorey:n,onLeaveTo:u}){let h=r?(0,_.getProject)(r.id):null;return(0,t.jsxs)("div",{className:"pointer-events-none absolute inset-0 flex flex-col justify-end sm:block",children:[r&&h&&(0,t.jsxs)("section",{"aria-label":r.name,className:(0,T.cn)("harbour-panel pointer-events-auto overflow-y-auto overscroll-contain border-line-strong bg-background/88 backdrop-blur-xl","max-h-[46dvh] rounded-t-2xl border-t px-5 pt-5 pb-4","sm:absolute sm:top-24 sm:right-8 sm:bottom-28 sm:max-h-none sm:w-[23.5rem] sm:rounded-xl sm:border sm:p-6"),children:[(0,t.jsx)("p",{className:(0,T.cn)("text-small","client"===r.kind?L:"text-accent"),children:"client"===r.kind?"Client work":"Project"}),(0,t.jsx)("h3",{className:"mt-1 text-h3 text-foreground",children:r.name}),h.client&&(0,t.jsx)("p",{className:"mt-1 text-small text-muted-foreground",children:h.client}),(0,t.jsx)("p",{className:"mt-3 text-[0.9375rem] leading-relaxed text-foreground/85",children:h.summary}),(0,t.jsx)("dl",{className:"mt-5 grid grid-cols-3 gap-4 border-y border-line py-4",children:h.metrics.map(e=>(0,t.jsxs)("div",{className:"flex flex-col-reverse justify-end",children:[(0,t.jsx)("dt",{className:"mt-1 text-[0.8125rem] leading-snug text-muted-foreground",children:e.label}),(0,t.jsx)("dd",{className:(0,T.cn)("text-[1.25rem] leading-none whitespace-nowrap font-medium tabular-nums","client"===r.kind?L:"text-foreground"),children:e.value})]},e.label))}),(0,t.jsx)("p",{className:"mt-5 text-small text-muted-foreground",children:`${r.storeys.length} floors, one per layer of the system`}),(0,t.jsx)("ul",{className:"mt-2 flex flex-col-reverse",children:r.storeys.map(e=>{let r=o===e.id;return(0,t.jsxs)("li",{className:"border-t border-line last:border-t-0 first:border-b",children:[(0,t.jsxs)("button",{type:"button","aria-expanded":r,onClick:()=>l(r?null:e.id),onPointerEnter:()=>n(e.id),onPointerLeave:()=>n(null),className:"group flex w-full items-center gap-3 py-2.5 text-left",children:[(0,t.jsx)("span",{"aria-hidden":"true",className:(0,T.cn)("h-5 w-1 shrink-0 rounded-full transition-colors","ai"===e.kind?"bg-[#6cc4ff]":"bg-[#ffcf94]",r?"opacity-100":"opacity-45 group-hover:opacity-100")}),(0,t.jsx)("span",{className:"flex-1 text-[0.9375rem] text-foreground",children:e.label}),(0,t.jsx)("span",{className:"text-[0.8125rem] text-muted-foreground tabular-nums",children:e.modules.length}),(0,t.jsx)(O,{size:15,"aria-hidden":"true",className:(0,T.cn)("text-muted-foreground transition-transform",r&&"rotate-180")})]}),r&&(0,t.jsx)("ul",{className:"flex flex-col gap-3 pb-4 pl-4",children:e.modules.map(e=>(0,t.jsxs)("li",{children:[(0,t.jsx)("p",{className:"text-small text-foreground",children:e.label}),(0,t.jsx)("p",{className:"mt-0.5 text-[0.8125rem] leading-relaxed text-muted-foreground",children:e.source})]},e.label))})]},e.id)})}),r.deployedOn.length>0&&(0,t.jsx)("p",{className:"mt-4 text-[0.8125rem] text-muted-foreground",children:`Runs on ${r.deployedOn.join(", ")}`}),(0,t.jsxs)("div",{className:"mt-5 flex flex-wrap items-center gap-x-5 gap-y-3",children:[(0,t.jsx)("button",{type:"button",onClick:()=>u(r.id),className:"inline-flex h-10 items-center rounded-md bg-accent px-4 text-small font-medium text-accent-foreground transition-colors hover:bg-foreground",children:"Read the full case"}),h.links.slice(0,1).map(e=>(0,t.jsxs)("a",{href:e.href,target:"_blank",rel:"noopener noreferrer",className:"text-small text-accent underline-offset-4 hover:underline",children:[e.label," ",(0,t.jsx)("span",{"aria-hidden":"true",children:"↗"})]},e.href))]})]},r.id),(0,t.jsxs)("nav",{"aria-label":"Harbor tour",className:(0,T.cn)("pointer-events-auto flex items-center gap-1 border-line-strong bg-background/88 backdrop-blur-xl","w-full border-t px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))]","sm:absolute sm:bottom-8 sm:left-1/2 sm:w-auto sm:-translate-x-1/2 sm:rounded-xl sm:border sm:p-1.5"),children:[(0,t.jsx)($,{label:"Previous building",onClick:()=>a(-1===i?e.buildings.length-1:i-1),children:(0,t.jsx)(D,{size:16,"aria-hidden":"true"})}),(0,t.jsxs)("ul",{className:"flex flex-1 snap-x items-center gap-1 overflow-x-auto [scrollbar-width:none]",children:[(0,t.jsx)("li",{className:"snap-start",children:(0,t.jsx)(H,{active:!r,onClick:s,children:"Overview"})}),e.buildings.map((e,i)=>(0,t.jsx)("li",{className:"snap-start",children:(0,t.jsx)(H,{active:r?.id===e.id,gold:"client"===e.kind,onClick:()=>a(i),children:e.shortName})},e.id))]}),(0,t.jsx)($,{label:"Next building",onClick:()=>a(i+1),children:(0,t.jsx)(I,{size:16,"aria-hidden":"true"})})]})]})}function H({active:e,gold:r=!1,onClick:i,children:o}){return(0,t.jsxs)("button",{type:"button","aria-current":e?"true":void 0,onClick:i,ref:t=>{e&&t?.scrollIntoView({block:"nearest",inline:"center"})},className:(0,T.cn)("flex h-10 items-center gap-2 rounded-lg px-3 text-small whitespace-nowrap transition-colors",e?"bg-foreground/12 text-foreground":"text-muted-foreground hover:text-foreground"),children:[r&&(0,t.jsx)("span",{"aria-hidden":"true",className:"h-1.5 w-1.5 rounded-full bg-[#ffb454]"}),o]})}function $({label:e,onClick:r,children:i}){return(0,t.jsx)("button",{type:"button","aria-label":e,onClick:r,className:"flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-foreground/8 hover:text-foreground",children:i})}function Q(e,t,r,i){return t+(e-t)*Math.exp(-r*i)}function q(e){let t=e<.85;return{azimuth:.3,polar:t?1.44:1.465,radius:t?34/e:Math.max(31,25+12/e),x:.4*!t,y:t?5.2:4.9,z:0,shiftX:0,shiftY:.03*!!t}}function X({harbour:e,goal:t,hold:i,labels:l,lampLabels:n,still:u,onReady:h}){let d=(0,a.useThree)(e=>e.camera),c=(0,a.useThree)(e=>e.size),m=(0,a.useThree)(e=>e.invalidate),f=(0,r.useRef)(null),p=(0,r.useRef)(0),v=(0,r.useRef)(0),g=(0,r.useMemo)(()=>e.buildings.map(e=>new s.Vector3(e.origin[0],e.crown+.35,e.origin[2])),[e]),x=(0,r.useMemo)(()=>e.lamps.map(e=>new s.Vector3(...e.position)),[e]);return(0,r.useEffect)(()=>{p.current=0,i.current.azimuth=0,i.current.polar=0,i.current.zoom=1,m()},[t,i,m]),(0,r.useEffect)(()=>m(),[c,m]),(0,o.useFrame)((e,r)=>{let o,a,y,w,b,M=Math.min(r,.1),T=c.width/Math.max(c.height,1),C=t?(o=T<.85,a=t.crown,y=Math.tan(34*Math.PI/360),w=(t.footprint+1.2)/(2*y*T*(o?.86:.46)),{azimuth:t.view,polar:1.43,radius:Math.max((a+.6)/(2*y*(o?.37:.76)),w,9),x:t.origin[0],y:.5*a,z:t.origin[2],shiftX:.15*!o,shiftY:o?.25:.01}):q(T);f.current||(f.current=u?{...C}:{...b=q(T),azimuth:-.75,polar:1.16,radius:1.75*b.radius,y:1});let S=f.current,_=i.current;_.idle+=M,p.current=Math.min(1,p.current+M/1.1);let j=u?1e3:2.6*p.current*p.current+.12;S.azimuth=Q(S.azimuth,C.azimuth,j,M),S.polar=Q(S.polar,C.polar,j,M),S.radius=Q(S.radius,C.radius,j,M),S.x=Q(S.x,C.x,j,M),S.y=Q(S.y,C.y,j,M),S.z=Q(S.z,C.z,j,M),S.shiftX=Q(S.shiftX,C.shiftX,j,M),S.shiftY=Q(S.shiftY,C.shiftY,j,M);let z=u?0:Math.sin(.16*_.idle)*(t?.09:.15)*Math.min(1,_.idle/4),P=S.azimuth+_.azimuth+z,E=s.MathUtils.clamp(S.polar+_.polar,.5,1.53),k=s.MathUtils.clamp(S.radius*_.zoom,7,115.2);d.position.set(S.x+k*Math.sin(E)*Math.sin(P),Math.max(S.y+k*Math.cos(E),.7),S.z+k*Math.sin(E)*Math.cos(P)),d.lookAt(S.x,S.y,S.z),d.setViewOffset(c.width,c.height,S.shiftX*c.width,S.shiftY*c.height,c.width,c.height),d.updateMatrixWorld();let A=new s.Vector3,R=(e,t,r)=>{t.forEach((t,i)=>{let o=e[i];if(!o)return;A.copy(t).project(d);let a=(A.x+1)/2*c.width,s=(1-A.y)/2*c.height;o.style.transform=`translate3d(${a.toFixed(1)}px, ${s.toFixed(1)}px, 0) ${r}`,o.style.visibility=A.z>1?"hidden":"visible"})};R(l.current,g,"translate(-50%, -100%)"),function(e,t){let r=[];for(let i of e.filter(e=>null!==e).map(e=>{let r=/translate3d\(([-\d.]+)px, ([-\d.]+)px/.exec(e.style.transform),i=r?Number(r[1]):0,o=e.offsetWidth/2+4,a=s.MathUtils.clamp(i,o+4,Math.max(t-o-4,o+4));return{node:e,anchor:i,x:a,y:r?Number(r[2]):0,half:o}}).sort((e,t)=>t.y-e.y)){let e=i.y-16,t=!0;for(;t;)for(let o of(t=!1,r))i.x+i.half<o.left||i.x-i.half>o.right||Math.abs(o.top-e)>=38||(e=o.top-38,t=!0);r.push({left:i.x-i.half,right:i.x+i.half,top:e}),i.node.style.setProperty("--lean",`${Math.round(i.x-i.anchor)}px`),i.node.style.setProperty("--stem",`${Math.round(i.y-e)}px`)}}(l.current,c.width),R(n.current,x,"translate(-50%, -170%)"),v.current+=1,2===v.current&&h?.(),v.current<3&&m()}),null}function Y({stage:e}){let i=(0,r.useMemo)(()=>new s.ShaderMaterial({side:s.BackSide,depthWrite:!1,uniforms:{uTime:{value:0}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform float uTime;
      ${B}
      ${N}
      void main() {
        vec3 d = normalize(vDir);
        vec3 col = skyColor(d);
        // Below the horizon is what the water is laid over: deep, not sky.
        col = mix(vec3(0.0008, 0.0035, 0.0075), col, smoothstep(-0.015, 0.0, d.y));
        // Stars: one possible star per cell, most cells empty.
        vec2 sph = vec2(atan(d.x, d.z) * 42.0, asin(clamp(d.y, -1.0, 1.0)) * 60.0);
        vec2 cell = floor(sph);
        float pick = hash(cell);
        vec2 off = vec2(hash(cell + 3.1), hash(cell + 7.7)) * 0.7 + 0.15;
        float dist = length(fract(sph) - off);
        float star = smoothstep(0.075, 0.0, dist) * step(0.86, pick);
        float twinkle = 0.72 + 0.28 * sin(uTime * (0.6 + pick * 1.4) + pick * 40.0);
        col += vec3(0.75, 0.85, 1.0) * star * twinkle * smoothstep(0.06, 0.4, d.y)
             * (0.25 + 0.75 * hash(cell + 11.0));
        gl_FragColor = vec4(col, 1.0);
        ${W}
        // A little noise, so the slow gradient does not show as bands.
        gl_FragColor.rgb += (hash(gl_FragCoord.xy * 0.713) - 0.5) / 160.0 * (gl_FragColor.rgb + 0.15);
      }
    `}),[]),a=(0,r.useMemo)(()=>new s.ShaderMaterial({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uRadius:{value:11.4},uLantern:{value:0},uGold:{value:new s.Color(A)},uBlue:{value:new s.Color(R)}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying vec3 vWorld;
      uniform float uTime;
      uniform float uRadius;
      uniform vec3 uBlue;
      ${B}
      ${N}
      float swell(vec2 p) {
        float a = noise(p * vec2(0.8, 2.1) + vec2(uTime * 0.26, uTime * 0.17));
        float b = noise(p * vec2(2.3, 5.2) - vec2(uTime * 0.38, uTime * 0.14));
        return a * 0.6 + b * 0.4;
      }
      void main() {
        float r = length(vWorld.xz);
        if (r < uRadius - 0.05) discard;
        vec3 toEye = cameraPosition - vWorld;
        float dist = length(toEye);
        toEye /= dist;

        float calm = exp(-dist * 0.018);
        vec2 p = vWorld.xz;
        float e = 0.12;
        float h0 = swell(p);
        vec2 slope = vec2(swell(p + vec2(e, 0.0)) - h0, swell(p + vec2(0.0, e)) - h0) / e;
        vec3 n = normalize(vec3(-slope.x * 0.16 * calm, 1.0, -slope.y * 0.16 * calm));

        float facing = clamp(dot(n, toEye), 0.0, 1.0);
        float fresnel = 0.03 + 0.97 * pow(1.0 - facing, 4.0);
        vec3 bounce = reflect(-toEye, n);
        bounce.y = abs(bounce.y);
        vec3 col = vec3(0.0008, 0.0040, 0.0085);
        col += skyColor(normalize(bounce)) * fresnel * 0.95;

        // Light spilling off the edge of the quay.
        float shore = exp(-(r - uRadius) * 1.1);
        col += uBlue * shore * 0.10 * (0.6 + 0.8 * h0);

        // How much of the mirrored harbour shows through.
        float see = clamp(0.10 + 1.05 * pow(1.0 - toEye.y, 3.0), 0.0, 0.78);
        see *= 0.55 + 0.75 * smoothstep(0.30, 0.62, h0);
        see *= smoothstep(34.0, 16.0, r);
        float alpha = 1.0 - clamp(see, 0.0, 0.86);

        gl_FragColor = vec4(col, alpha);
        ${W}
      }
    `}),[]),l=(0,r.useMemo)(()=>new s.ShaderMaterial({vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying vec3 vWorld;
      ${N}
      void main() {
        vec3 dir = normalize(vWorld - cameraPosition);
        vec3 haze = skyColor(normalize(vec3(dir.x, 0.02, dir.z)));
        float height = clamp(abs(vWorld.y) / 7.0, 0.0, 1.0);
        vec3 col = mix(haze * 0.55, vec3(0.0020, 0.0050, 0.0100), 0.45 + 0.5 * height);
        gl_FragColor = vec4(col, 1.0);
        ${W}
      }
    `}),[]),n=(0,r.useRef)(null);return(0,r.useEffect)(()=>{let e=n.current;if(!e)return;let t=7,r=()=>(t=16807*t%0x7fffffff)/0x7fffffff,i=new s.Matrix4,o=new s.Quaternion,a=new s.Vector3(0,1,0);for(let t=0;t<260;t+=1){let l=Math.PI*(.42+1.24*r()),n=88+30*r(),u=.5+.5*Math.sin(9*l)*Math.sin(4*l+1),h=(.7+2.6*r()*r()+3.2*u*r())*2;o.setFromAxisAngle(a,l),i.compose(new s.Vector3(Math.sin(l)*n,0,Math.cos(l)*n),o,new s.Vector3(1.2+3.6*r(),h,3)),e.setMatrixAt(t,i)}e.instanceMatrix.needsUpdate=!0,e.computeBoundingSphere()},[]),(0,o.useFrame)(()=>{i.uniforms.uTime.value=e.current.time,a.uniforms.uTime.value=e.current.time}),(0,t.jsxs)("group",{children:[(0,t.jsx)("mesh",{material:i,renderOrder:-10,raycast:()=>null,children:(0,t.jsx)("sphereGeometry",{args:[220,32,20]})}),(0,t.jsx)("instancedMesh",{ref:n,args:[void 0,void 0,260],material:l,raycast:()=>null,children:(0,t.jsx)("boxGeometry",{})}),(0,t.jsx)("mesh",{material:a,"rotation-x":-Math.PI/2,renderOrder:1,raycast:()=>null,children:(0,t.jsx)("circleGeometry",{args:[200,64]})})]})}function K({harbour:e,stage:i,litStages:l}){let n=(0,r.useMemo)(()=>{var t;return t=e.buildings.map(e=>({x:e.origin[0],z:e.origin[2],reach:e.footprint,gold:"client"===e.kind})),new s.ShaderMaterial({transparent:!0,uniforms:{uRadius:{value:11.4},uSites:{value:t.map(e=>new s.Vector4(e.x,e.z,e.reach,+!!e.gold))},uAwake:{value:new Float32Array(t.length)},uGold:{value:new s.Color(A)},uBlue:{value:new s.Color(R)},uWarm:{value:new s.Color(k)},uTime:{value:0}},vertexShader:`
      varying vec3 vWorld;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      #define SITES ${t.length}
      varying vec3 vWorld;
      uniform float uRadius;
      uniform float uTime;
      uniform vec4 uSites[SITES];
      uniform float uAwake[SITES];
      uniform vec3 uGold;
      uniform vec3 uBlue;
      uniform vec3 uWarm;
      ${B}
      ${N}
      float segment(vec2 p, vec2 a, vec2 b, out float along) {
        vec2 ab = b - a;
        along = clamp(dot(p - a, ab) / dot(ab, ab), 0.0, 1.0);
        return length(p - a - ab * along);
      }
      void main() {
        vec2 p = vWorld.xz;
        float r = length(p);
        vec3 toEye = normalize(cameraPosition - vWorld);
        float px = fwidth(r);

        // Paving.
        vec2 tile = p * 0.9;
        vec2 tpx = fwidth(tile);
        vec2 g = abs(fract(tile) - 0.5);
        float joint = 1.0 - smoothstep(0.0, 0.02 + max(tpx.x, tpx.y), 0.5 - max(g.x, g.y));
        float tone = 0.8 + 0.4 * hash(floor(tile));
        vec3 col = vec3(0.010, 0.016, 0.026) * tone * (1.0 - 0.35 * joint);

        vec3 bounce = reflect(-toEye, vec3(0.0, 1.0, 0.0));
        float fresnel = pow(1.0 - toEye.y, 4.0);
        col += skyColor(bounce) * (0.10 + 0.55 * fresnel);

        // Light from each building, and the lit line that leads to it.
        for (int i = 0; i < SITES; i++) {
          vec4 site = uSites[i];
          float awake = uAwake[i];
          vec3 hue = mix(uBlue, uGold, site.w);
          float d = length(p - site.xy);
          float pool = exp(-pow(max(d - site.z * 0.5, 0.0) * 0.62, 1.3));
          col += mix(uWarm, hue, 0.35) * pool * 0.085 * awake * tone;

          if (i > 0) {
            float along;
            vec2 from = uSites[0].xy + vec2(0.0, 0.2);
            float line = segment(p, from, site.xy, along);
            float w = 0.028;
            float ink = 1.0 - smoothstep(w, w + px * 1.4, line);
            float run = 0.55 + 0.45 * sin(along * 26.0 - uTime * 2.4);
            col += hue * ink * (0.10 + 0.75 * max(awake - 1.0, 0.0) * run);
          }
        }

        // Rim lights.
        float rim = 1.0 - smoothstep(0.035, 0.035 + px * 1.5, abs(r - uRadius + 0.32));
        col += uBlue * rim * 0.42;

        // Leave some of the mirrored buildings showing in the polish.
        float alpha = mix(0.97, 0.80, clamp(fresnel * 1.6, 0.0, 1.0));
        gl_FragColor = vec4(col, alpha);
        ${W}
      }
    `})},[e]),u=(0,r.useRef)(null),h=(0,r.useRef)(null),d=(0,a.useThree)(e=>e.invalidate);return(0,r.useEffect)(()=>{let t=new s.Matrix4;e.lamps.forEach((e,r)=>{t.makeTranslation(...e.position),u.current?.setMatrixAt(r,t),t.makeTranslation(e.position[0],(e.position[1]+.2)/2,e.position[2]),h.current?.setMatrixAt(r,t)}),u.current&&(u.current.instanceMatrix.needsUpdate=!0),h.current&&(h.current.instanceMatrix.needsUpdate=!0)},[e]),(0,r.useEffect)(()=>{let t=u.current;if(!t)return;let r=new s.Color(R).multiplyScalar(2.4),i=new s.Color("#4a6478");e.lamps.forEach((e,o)=>t.setColorAt(o,l.has(e.id)?r:i)),t.instanceColor&&(t.instanceColor.needsUpdate=!0),d()},[e,l,d]),(0,o.useFrame)(()=>{n.uniforms.uTime.value=i.current.time,n.uniforms.uAwake.value=i.current.awake}),(0,t.jsxs)("group",{children:[(0,t.jsx)("mesh",{material:n,"rotation-x":-Math.PI/2,"position-y":.2,renderOrder:2,raycast:()=>null,children:(0,t.jsx)("circleGeometry",{args:[11.4,96]})}),(0,t.jsxs)("mesh",{"position-y":.1,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[11.4,11.4,.2,96,1,!0]}),(0,t.jsx)("meshBasicMaterial",{color:"#0b1520"})]}),(0,t.jsxs)("mesh",{"position-y":.124,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[11.42,11.42,.035,96,1,!0]}),(0,t.jsx)("meshBasicMaterial",{color:R})]}),(0,t.jsxs)("instancedMesh",{ref:h,args:[void 0,void 0,e.lamps.length],raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.018,.026,.62,6]}),(0,t.jsx)("meshBasicMaterial",{color:"#2b3f52"})]}),(0,t.jsxs)("instancedMesh",{ref:u,args:[void 0,void 0,e.lamps.length],raycast:()=>null,children:[(0,t.jsx)("sphereGeometry",{args:[.085,12,10]}),(0,t.jsx)("meshBasicMaterial",{})]})]})}function Z({building:e,order:i,stage:a}){let l=(0,r.useMemo)(()=>new s.ShaderMaterial({transparent:!0,depthWrite:!1,side:s.DoubleSide,blending:s.AdditiveBlending,uniforms:{uColor:{value:new s.Color("#ffe2b0")},uPower:{value:0}},vertexShader:`
      varying float vAlong;
      varying vec3 vNormalW;
      varying vec3 vWorld;
      void main() {
        vAlong = uv.y;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz;
        gl_Position = projectionMatrix * viewMatrix * world;
      }
    `,fragmentShader:`
      varying float vAlong;
      varying vec3 vNormalW;
      varying vec3 vWorld;
      uniform vec3 uColor;
      uniform float uPower;
      void main() {
        vec3 toEye = cameraPosition - vWorld;
        float away = length(toEye);
        float soft = pow(abs(dot(normalize(vNormalW), toEye / away)), 2.2);
        float along = clamp(vAlong, 0.0, 1.0);
        float fade = pow(along, 3.0) + 0.10 * along;
        // When the beam sweeps past the camera it is all around it, and would
        // white out the view. It thins to nothing before it gets that close.
        fade *= smoothstep(9.0, 26.0, away);
        gl_FragColor = vec4(uColor * soft * fade * uPower * 0.20, 1.0);
        ${W}
      }
    `}),[]),n=(0,r.useMemo)(()=>G("#ffd9a0"),[]),u=(0,r.useRef)(null),h=(0,r.useRef)(null),d=(0,r.useMemo)(()=>{let e=new s.ConeGeometry(2.5,36,40,1,!0);return e.translate(0,-18,0),e.rotateX(-Math.PI/2),e},[]);(0,o.useFrame)(({camera:t})=>{let{time:r,awake:o}=a.current,s=Math.min(o[i],1.35),d=1.05+.24*r,c=Math.abs(Math.cos(d-Math.atan2(t.position.x-e.origin[0],t.position.z-e.origin[2])));l.uniforms.uPower.value=s*(1-.8*Math.pow(c,6)),n.uniforms.uPower.value=s,h.current?.color.setRGB(3.4*s+.1,2.3*s+.08,1.2*s+.06),u.current&&(u.current.rotation.y=d)});let c=e.roof;return(0,t.jsxs)("group",{position:[e.origin[0],c,e.origin[2]],children:[(0,t.jsxs)("mesh",{"position-y":.1,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[1.08,.86,.2,24]}),(0,t.jsx)("meshBasicMaterial",{color:"#141f2c"})]}),(0,t.jsxs)("mesh",{"position-y":.5,"rotation-x":Math.PI/2,raycast:()=>null,children:[(0,t.jsx)("torusGeometry",{args:[1.04,.018,6,40]}),(0,t.jsx)("meshBasicMaterial",{color:A})]}),(0,t.jsxs)("mesh",{"position-y":.95,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.42,.42,1.1,16]}),(0,t.jsx)("meshBasicMaterial",{ref:h,color:"#000"})]}),Array.from({length:8},(e,r)=>{let i=r/8*Math.PI*2;return(0,t.jsxs)("mesh",{position:[.66*Math.sin(i),.86,.66*Math.cos(i)],raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.028,.028,1.35,5]}),(0,t.jsx)("meshBasicMaterial",{color:"#101925"})]},r)}),(0,t.jsxs)("mesh",{"position-y":1.74,raycast:()=>null,children:[(0,t.jsx)("coneGeometry",{args:[.92,.55,24]}),(0,t.jsx)("meshBasicMaterial",{color:"#16222f"})]}),(0,t.jsxs)("mesh",{"position-y":1.5,"rotation-x":Math.PI/2,raycast:()=>null,children:[(0,t.jsx)("torusGeometry",{args:[.8,.022,6,40]}),(0,t.jsx)("meshBasicMaterial",{color:A})]}),(0,t.jsxs)("mesh",{"position-y":2.3,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.012,.03,.75,6]}),(0,t.jsx)("meshBasicMaterial",{color:"#31475a"})]}),(0,t.jsx)("mesh",{material:n,"position-y":.95,scale:7.5,renderOrder:6,raycast:()=>null,children:(0,t.jsx)("planeGeometry",{})}),(0,t.jsxs)("group",{ref:u,"position-y":.95,children:[(0,t.jsx)("mesh",{geometry:d,material:l,"rotation-x":.035,renderOrder:5,raycast:()=>null}),(0,t.jsx)("mesh",{geometry:d,material:l,rotation:[.035,Math.PI,0,"YXZ"],renderOrder:5,raycast:()=>null})]})]})}function J({building:e,order:i,stage:a}){let l=(0,r.useMemo)(()=>new s.ShaderMaterial({transparent:!0,depthWrite:!1,side:s.DoubleSide,blending:s.AdditiveBlending,uniforms:{uColor:{value:new s.Color(A)},uTime:{value:0},uPower:{value:0}},vertexShader:`
      varying vec2 vAt;
      void main() {
        vAt = position.xy * 2.0;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec2 vAt;
      uniform vec3 uColor;
      uniform float uTime;
      uniform float uPower;
      void main() {
        float d = length(vAt);
        float sum = 0.0;
        for (int i = 0; i < 3; i++) {
          float at = fract(uTime * 0.22 + float(i) / 3.0);
          sum += smoothstep(0.035, 0.0, abs(d - at)) * (1.0 - at) * smoothstep(0.0, 0.12, at);
        }
        gl_FragColor = vec4(uColor * sum * uPower * 0.55, 1.0);
        ${W}
      }
    `}),[]),n=(0,r.useMemo)(()=>G(A),[]);return(0,o.useFrame)(()=>{let{time:e,awake:t}=a.current;l.uniforms.uTime.value=e,l.uniforms.uPower.value=t[i],n.uniforms.uPower.value=t[i]*(.75+.25*Math.sin(2.6*e))}),(0,t.jsxs)("group",{position:[e.origin[0],e.roof,e.origin[2]],"rotation-y":e.turn,children:[[-1,1].map(e=>(0,t.jsxs)("mesh",{position:[.17*e,1.55,0],"rotation-z":.055*e,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.02,.035,3.1,6]}),(0,t.jsx)("meshBasicMaterial",{color:"#3a5064"})]},e)),[.5,1.1,1.7,2.3].map(e=>(0,t.jsxs)("mesh",{"position-y":e,"rotation-z":Math.PI/2,raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.013,.013,.42-.1*e,5]}),(0,t.jsx)("meshBasicMaterial",{color:"#3a5064"})]},e)),(0,t.jsxs)("mesh",{"position-y":3.2,raycast:()=>null,children:[(0,t.jsx)("sphereGeometry",{args:[.09,12,10]}),(0,t.jsx)("meshBasicMaterial",{color:new s.Color(3,1.7,.6)})]}),(0,t.jsx)("mesh",{material:n,"position-y":3.2,scale:2.8,renderOrder:6,raycast:()=>null,children:(0,t.jsx)("planeGeometry",{})}),(0,t.jsx)("mesh",{material:l,"position-y":3.2,"rotation-x":-Math.PI/2+.12,scale:7,renderOrder:5,raycast:()=>null,children:(0,t.jsx)("planeGeometry",{})})]})}function ee({building:e}){let r=e.crown-e.roof;return(0,t.jsxs)("group",{position:[e.origin[0],e.roof,e.origin[2]],"rotation-y":e.turn,children:[(0,t.jsxs)("mesh",{position:[-.35,r/2,0],raycast:()=>null,children:[(0,t.jsx)("cylinderGeometry",{args:[.012,.024,r,6]}),(0,t.jsx)("meshBasicMaterial",{color:"#3a5064"})]}),(0,t.jsxs)("mesh",{position:[-.35,r,0],raycast:()=>null,children:[(0,t.jsx)("sphereGeometry",{args:[.045,10,8]}),(0,t.jsx)("meshBasicMaterial",{color:new s.Color(.8,1.7,2.6)})]}),(0,t.jsxs)("mesh",{position:[.3,.13,0],raycast:()=>null,children:[(0,t.jsx)("boxGeometry",{args:[.7,.26,.7]}),(0,t.jsx)("meshBasicMaterial",{color:"#152231"})]})]})}function et({harbour:e,stage:i,onHover:a,onOpen:s}){let l=(0,r.useMemo)(()=>F(!1),[]),n=(0,r.useMemo)(()=>F(!0),[]),u=(0,r.useMemo)(()=>e.buildings.map(e=>{let t,r,i;return t=new E(e.origin,e.turn),r=+("client"===e.kind),i=e.storeys[0],t.prism(P(i.width+.7,i.depth+.7,i.chamfer+.2),.1,i.base,i.index,r,0,()=>-1,!0),e.storeys.forEach((i,o)=>{let a=+("ai"===i.kind);t.prism(P(i.width,i.depth,i.chamfer),i.base,i.top,i.index,r,a,e=>0===e||4===e?i.modules.length:0,!1);let s=e.storeys[o+1],l=Math.max(i.width,s?.width??0)+.16,n=Math.max(i.depth,s?.depth??0)+.16,u=Math.max(i.chamfer,.12);t.prism(P(l,n,u),i.top,i.top+.045000000000000005,i.index,r,a,()=>-2,!1),t.prism(P(l,n,u),i.top+.045000000000000005,i.top+.1,i.index,r,a,()=>-1,!0)}),t.build()}),[e]);return(0,o.useFrame)(()=>{for(let e of[l,n])e.uniforms.uTime.value=i.current.time,e.uniforms.uGlow.value=i.current.glow}),(0,t.jsx)("group",{children:e.buildings.map((e,r)=>(0,t.jsxs)("group",{children:[(0,t.jsx)("mesh",{geometry:u[r],material:l,raycast:()=>null}),(0,t.jsx)("mesh",{geometry:u[r],material:n,"scale-y":-1,renderOrder:-1,raycast:()=>null}),"lighthouse"===e.form?(0,t.jsx)(Z,{building:e,order:r,stage:i}):"station"===e.form?(0,t.jsx)(J,{building:e,order:r,stage:i}):(0,t.jsx)(ee,{building:e}),e.storeys.map(r=>(0,t.jsxs)("mesh",{position:[e.origin[0],(r.base+r.top)/2,e.origin[2]],"rotation-y":e.turn,onPointerOver:t=>{t.stopPropagation(),a({building:e.id,storey:r.id})},onPointerOut:()=>a(null),onClick:t=>{t.stopPropagation(),t.delta>8||s({building:e.id,storey:r.id})},children:[(0,t.jsx)("boxGeometry",{args:[r.width+.2,r.top-r.base+.12,r.depth+.2]}),(0,t.jsx)("meshBasicMaterial",{colorWrite:!1,depthWrite:!1})]},r.id)),(0,t.jsxs)("mesh",{position:[e.origin[0],(e.roof+e.crown)/2,e.origin[2]],"rotation-y":e.turn,onPointerOver:t=>{t.stopPropagation(),a({building:e.id,storey:null})},onPointerOut:()=>a(null),onClick:t=>{t.stopPropagation(),t.delta>8||s({building:e.id,storey:null})},children:[(0,t.jsx)("boxGeometry",{args:[1.7,e.crown-e.roof,1.7]}),(0,t.jsx)("meshBasicMaterial",{colorWrite:!1,depthWrite:!1})]})]},e.id))})}function er({harbour:e,stage:t,focus:i,hover:s,still:l}){let n=(0,a.useThree)(e=>e.invalidate),u=(0,r.useRef)(0);return(0,r.useEffect)(()=>{let{glowGoal:r,awakeGoal:o}=t.current;e.buildings.forEach((e,t)=>{let a=i?.building===e.id,l=s?.building===e.id;for(let n of(o[t]=a?1.5:i?.62:l?1.35:1,e.storeys)){let e=a&&i.storey===n.id,t=l&&s.storey===n.id,o=1;a?o=i.storey?e?1.75:.62:1.22:i&&(o=.5),t&&(o=Math.max(o,1.5)),r[n.index]=o}}),n()},[i,s,e,t,n]),(0,o.useFrame)((r,i)=>{let o=Math.min(i,.1),a=t.current;u.current+=o,l||(a.time+=o);let s=!1,h=(e,t,r,i)=>{let a=l||u.current>i?r:0;e[t]=l?a:Q(e[t],a,5.5,o),Math.abs(e[t]-a)>.004&&(s=!0)};e.buildings.forEach((e,t)=>{let r=.5+.22*t;e.storeys.forEach((e,t)=>h(a.glow,e.index,a.glowGoal[e.index],r+.13*t)),h(a.awake,t,a.awakeGoal[t],r+.13*e.storeys.length)}),l&&s&&n()},-2),null}function ei(){let{gl:e,scene:t,camera:i,size:l,viewport:n}=(0,a.useThree)(),u=(0,r.useMemo)(()=>{let r=new g(e,new s.WebGLRenderTarget(1,1,{type:s.HalfFloatType,samples:4}));return r.addPass(new w(t,i)),r.addPass(new M(new s.Vector2(256,256),.3,.45,.85)),r.addPass(new y),r},[e,t,i]);return(0,r.useEffect)(()=>{u.setPixelRatio(n.dpr),u.setSize(l.width,l.height)},[u,l,n.dpr]),(0,r.useEffect)(()=>()=>u.dispose(),[u]),(0,o.useFrame)(()=>u.render(),1),null}function eo({quality:e,onSlow:t}){let i=(0,a.useThree)(e=>e.setDpr),s=(0,r.useRef)({frames:0,seconds:0,lowered:!1});return(0,o.useFrame)((r,o)=>{let a=s.current;if(o>.5||(a.frames+=1,a.seconds+=o,a.seconds<2.5))return;let l=a.seconds/a.frames;a.frames=0,a.seconds=0,!(l<1/34)&&("high"===e?t():a.lowered||(a.lowered=!0,i(1)))}),null}function ea(){let e=new URLSearchParams(window.location.search).get("harbour");if("high"===e||"low"===e)return{quality:e,pinned:!0};let t=window.matchMedia("(pointer: coarse)").matches,r=600>Math.min(window.innerWidth,window.innerHeight);return{quality:t||r?"low":"high",pinned:!1}}e.s(["default",0,function({onReady:e,onLost:o,onLeaveTo:a,onVisiting:l}){let n=(0,r.useMemo)(()=>{let e;return e=0,{buildings:C.cityOrder.map(t=>{let r=C.architectures[t],i=j[t],o=.34,a=r.layers.map((t,i)=>{let a=function(e,t,r){switch(e){case"lighthouse":{let e=4.1-.52*t;return{width:e,depth:e,height:2.05-.16*t,chamfer:e*Math.min(.08+.075*t,.292)}}case"station":return{width:5-.62*t,depth:3.3-.4*t,height:1.12,chamfer:.34};case"facility":return{width:1.9+.42*r,depth:2.7,height:1,chamfer:.16};case"control":return{width:1.7+.34*r,depth:3,height:.85,chamfer:.16};case"tower":return{width:1.35+.24*r,depth:1.85,height:1.2,chamfer:.2}}}(r.form,i,t.modules.length),s=o,l=s+a.height;return o=l+.1,{index:e++,id:t.id,label:t.label,kind:t.kind,modules:t.modules,stages:t.stages,base:s,top:l,width:a.width,depth:a.depth,chamfer:a.chamfer}});return{id:t,name:_.projectNames[t],shortName:_.projectShortNames[t],kind:(0,_.getProject)(t).kind,form:r.form,origin:[i.x,0,i.z],turn:i.turn,view:i.view,storeys:a,roof:o,crown:o+z[r.form],footprint:Math.max(...a.map(e=>e.width)),deployedOn:C.deployments[t]}}),lamps:S.pipeline.stages.map((e,t)=>{let r=-.95+1.9*t/(S.pipeline.stages.length-1);return{id:e.id,label:e.label,position:[10.65*Math.sin(r+.3),.2+.62,10.65*Math.cos(r+.3)]}}),storeyCount:e}},[]),[u]=(0,r.useState)(ea),[h,d]=(0,r.useState)(u.quality),[c]=(0,r.useState)(()=>window.matchMedia("(prefers-reduced-motion: reduce)").matches),[m,f]=(0,r.useState)(null),[p,v]=(0,r.useState)(null),g=(0,r.useRef)({time:0,glow:new Float32Array(32),glowGoal:new Float32Array(32).fill(1),awake:new Float32Array(n.buildings.length),awakeGoal:new Float32Array(n.buildings.length).fill(1)}),x=(0,r.useRef)({azimuth:0,polar:0,zoom:1,idle:0}),y=(0,r.useRef)([]),w=(0,r.useRef)([]),b=(0,r.useRef)(()=>{}),M=(0,r.useRef)(!0);(0,r.useEffect)(()=>(M.current=!0,()=>{M.current=!1}),[]);let P=n.buildings.findIndex(e=>e.id===m?.building),E=-1===P?null:n.buildings[P],k=null!==E;(0,r.useEffect)(()=>l(k),[k,l]);let A=(0,r.useMemo)(()=>E?new Set((m?.storey?E.storeys.filter(e=>e.id===m.storey):E.storeys).flatMap(e=>e.stages)):new Set,[E,m]),R=(0,r.useCallback)(e=>{let t=n.buildings.length;f({building:n.buildings[(e+t)%t].id,storey:null})},[n]),N=(0,r.useRef)(new Map),B=(0,r.useCallback)(()=>{x.current.idle=0,b.current()},[]),W=(0,r.useCallback)(e=>{x.current.zoom=s.MathUtils.clamp(x.current.zoom*e,.42,1.7),B()},[B]),F=(0,r.useCallback)(e=>{N.current.set(e.pointerId,{x:e.clientX,y:e.clientY})},[]);return(0,r.useEffect)(()=>{let e=N.current,t=t=>{let r=e.get(t.pointerId);if(!r)return;let i=[...e].filter(([e])=>e!==t.pointerId);if(i.length>0){let e=i[0][1],o=Math.hypot(r.x-e.x,r.y-e.y),a=Math.hypot(t.clientX-e.x,t.clientY-e.y);o>0&&a>0&&W(o/a)}else x.current.azimuth-=(t.clientX-r.x)*.0052,x.current.polar=s.MathUtils.clamp(x.current.polar-(t.clientY-r.y)*.0034,-.9,.14),B();e.set(t.pointerId,{x:t.clientX,y:t.clientY})},r=t=>e.delete(t.pointerId);return window.addEventListener("pointermove",t),window.addEventListener("pointerup",r),window.addEventListener("pointercancel",r),()=>{window.removeEventListener("pointermove",t),window.removeEventListener("pointerup",r),window.removeEventListener("pointercancel",r)}},[B,W]),(0,r.useEffect)(()=>{let e=e=>{if("Escape"===e.key&&m){e.preventDefault(),e.stopPropagation(),f(null);return}let t=x.current;if("ArrowLeft"===e.key)t.azimuth+=.09;else if("ArrowRight"===e.key)t.azimuth-=.09;else if("ArrowUp"===e.key)t.polar=Math.max(-.9,t.polar-.05);else{if("ArrowDown"!==e.key)return;t.polar=Math.min(.14,t.polar+.05)}e.preventDefault(),B()};return window.addEventListener("keydown",e,!0),()=>window.removeEventListener("keydown",e,!0)},[m,B]),(0,t.jsxs)("div",{className:"absolute inset-0",children:[(0,t.jsx)("div",{className:(0,T.cn)("absolute inset-0 touch-none",p?"cursor-pointer":"cursor-grab"),onPointerDown:F,onWheel:e=>W(Math.exp(.0011*e.deltaY)),children:(0,t.jsxs)(i.Canvas,{"aria-hidden":"true",camera:{fov:34,near:.5,far:420},dpr:"high"===h?[1,1.75]:[1,1.5],frameloop:c?"demand":"always",gl:{antialias:"low"===h,powerPreference:"high"===h?"high-performance":"default",toneMapping:s.ACESFilmicToneMapping,toneMappingExposure:1.18},onCreated:({gl:e,invalidate:t})=>{b.current=t,e.domElement.addEventListener("webglcontextlost",()=>{M.current&&o?.()})},onPointerMissed:()=>v(null),children:[(0,t.jsx)(er,{harbour:n,stage:g,focus:m,hover:p,still:c}),(0,t.jsx)(X,{harbour:n,goal:E,hold:x,labels:y,lampLabels:w,still:c,onReady:e}),(0,t.jsx)(Y,{stage:g}),(0,t.jsx)(K,{harbour:n,stage:g,litStages:A}),(0,t.jsx)(et,{harbour:n,stage:g,onHover:v,onOpen:f}),"high"===h&&(0,t.jsx)(ei,{}),!u.pinned&&!c&&(0,t.jsx)(eo,{quality:h,onSlow:()=>d("low")})]})}),(0,t.jsxs)("div",{"aria-hidden":"true",className:"pointer-events-none absolute inset-0 overflow-hidden",children:[n.buildings.map((e,r)=>(0,t.jsxs)("button",{type:"button",tabIndex:-1,ref:e=>{y.current[r]=e},onClick:()=>f({building:e.id,storey:null}),onPointerEnter:()=>v({building:e.id,storey:null}),onPointerLeave:()=>v(null),style:{visibility:"hidden"},className:(0,T.cn)("absolute top-0 left-0 flex flex-col items-center transition-opacity duration-300",m?"pointer-events-none opacity-0":"pointer-events-auto opacity-100"),children:[(0,t.jsx)("span",{className:(0,T.cn)("translate-x-[var(--lean,0)] rounded-md border bg-background/75 px-2.5 py-1 text-small whitespace-nowrap backdrop-blur-sm max-sm:px-2 max-sm:text-[12px]","client"===e.kind?"border-[#ffb454]/50 text-[#ffd9a6]":"border-line-strong text-foreground"),children:e.shortName}),(0,t.jsx)("span",{className:(0,T.cn)("h-[var(--stem,1rem)] w-px","client"===e.kind?"bg-[#ffb454]/60":"bg-foreground/30")})]},e.id)),n.lamps.map((e,r)=>(0,t.jsx)("span",{ref:e=>{w.current[r]=e},style:{visibility:"hidden"},className:(0,T.cn)("absolute top-0 left-0 text-[11px] whitespace-nowrap text-[#a9dcff] transition-opacity duration-300 max-sm:hidden",A.has(e.id)?"opacity-100":"opacity-0"),children:e.label},e.id))]}),(0,t.jsx)(V,{harbour:n,current:E,position:P,storey:m?.storey??null,onVisit:R,onOverview:()=>f(null),onStorey:e=>E&&f({building:E.id,storey:e}),onHoverStorey:e=>v(E&&e?{building:E.id,storey:e}:null),onLeaveTo:a})]})}],9565)},60143,e=>{e.n(e.i(9565))}]);