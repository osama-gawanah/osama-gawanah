var e=/swiftshader|llvmpipe|softpipe|software|basic render/i,t=`onmessage = () => {
	let answer = "none";
	try {
		const gl = new OffscreenCanvas(1, 1).getContext("webgl2", { failIfMajorPerformanceCaveat: true });
		if (gl) {
			const info = gl.getExtension("WEBGL_debug_renderer_info");
			answer = ${e}.test(String(gl.getParameter(info ? info.UNMASKED_RENDERER_WEBGL : gl.RENDERER))) ? "software" : "gpu";
			gl.getExtension("WEBGL_lose_context")?.loseContext();
		}
	} catch {}
	postMessage(answer);
};`;function n(){return new Promise(e=>{if(typeof Worker>`u`||typeof OffscreenCanvas>`u`)return e(`none`);let n=URL.createObjectURL(new Blob([t],{type:`text/javascript`})),r=new Worker(n),i=t=>{r.terminate(),URL.revokeObjectURL(n),e(t)};r.onmessage=e=>i(e.data===`gpu`||e.data===`software`?e.data:`none`),r.onerror=()=>i(`none`),r.postMessage(0)})}function r(){let t=document.createElement(`canvas`).getContext(`webgl2`,{failIfMajorPerformanceCaveat:!0});if(!t)return!1;let n=t.getExtension(`WEBGL_debug_renderer_info`),r=e.test(String(t.getParameter(n?n.UNMASKED_RENDERER_WEBGL:t.RENDERER)));return t.getExtension(`WEBGL_lose_context`)?.loseContext(),!r}var i=()=>new Promise(e=>requestAnimationFrame(()=>setTimeout(e))),a=null;function o(){return a??=i().then(n).then(e=>e===`none`?r():e===`gpu`),a}export{o as t};