import { browser } from '$app/environment';
import Lenis from 'lenis';
import gsap from 'gsap';
import ScrollTrigger from 'gsap/ScrollTrigger';

let lenis: Lenis | null = null;

function init(){
	if(!browser) return;

	if(lenis) return;

	gsap.registerPlugin(ScrollTrigger);

	lenis = new Lenis({
		smoothWheel: true,
		lerp: 0.1
	});

	lenis.on('scroll', ScrollTrigger.update);

	gsap.ticker.add((time) => {
		lenis?.raf(time * 1000);
	});

	gsap.ticker.lagSmoothing(0);
}

function getLenis() {
	return lenis;
}

export const scrollSystem = {
	init,
	getLenis,
	scrollTo
};