export const {
    abs, acos, asin, atan, atan2, ceil, cos, exp, floor,
    log, hypot, max, min, pow, random, round, sin, sqrt, tan, PI
} = Math;

export let jsbsCaptures = [];

export let { userAgent, platform } = window.navigator;
export let uaString = userAgent.split(' ').slice(-1)[0].replaceAll('/', '_') + '_' + platform;

export let currentPath = window.location.pathname.split('/').slice(-2).filter(Boolean).slice(-1)[0].split('.')[0]

//replaceAll('/', '.');
console.log('uaString', uaString, 'currentUrl', currentPath);
//console.log( window.navigator, userAgent, uaString);

export const jsbs_svgs = {
    photo :
    `<svg data-id="photo" viewBox="0 0 24 24" class="icn-svg icn-photo">
        <path d="m2.3 15.8 5.1-5.2a2.3 2.3 0 013.2 0l5.2 5.2m-1.5-1.5 1.4-1.5a2.3 2.3 0 013.1 0l3 3m-18 3.7h16.5a1.5 1.5 0 001.5-1.5v-12a1.5 1.5 0 00-1.5-1.5h-16.5a1.5 1.5 0 00-1.5 1.5v12a1.5 1.5 0 001.5 1.5zm10.5-11.2h0v0h0v0zm0.3 0a0.4 .4 0 11-.7 0 .4 .4 0 010.7 0z"/>
    </svg>`,

    camera:
        `<svg viewBox="0 0 24 24" class="icn-svg icn-camera">
        <path d="M6.8 6.2a2.3 2.3 0 01-1.6 1c-.4 .1-.8 .1-1.1 .2-1.1 .2-1.8 1.1-1.8 2.2l0 8.4a2.3 2.3 0 002.2 2.3h15a2.3 2.3 0 002.3-2.3v-8.4c0-1.1-.8-2-1.9-2.2a47.9 47.9 0 00-1.1-.2 2.3 2.3 0 01-1.6-1l-.8-1.3a2.2 2.2 0 00-1.8-1.1 48.8 48.8 0 00-5.2 0 2.2 2.2 0 00-1.8 1.1l-.8 1.3zm9.7 6.6a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zm2.3-2.3h0v0h0v0z"/>
    </svg>`,

    check:
        `<svg data-id="check" viewBox="0 0 24 24" class="icn-svg icn-check"><path d="m4.5 12.8 6 6 9-13.5" /></svg>`,

    document:
        `<svg data-id="document" viewBox="0 0 24 24" class="icn-svg icn-document"><path d="M19.5 14.3v-2.7a3.4 3.4 0 00-3.4-3.3h-1.5a1.1 1.1 0 01-1.1-1.2v-1.5a3.4 3.4 0 00-3.4-3.3h-1.8m2.2 0h-4.9c-.6 0-1.1 .5-1.1 1.1v17.2c0 .6 .5 1.2 1.1 1.2l12.8 0c0.6 0 1.1-.6 1.1-1.2v-9.3a9 9 0 00-9-9z"/></svg>`,

    arrowsPointingOut: `<svg data-id="arrows-pointing-out"  viewBox="0 0 24 24" class="icn-svg icn-arrows-pointing-out"><path d="M3.8 3.8v4.5m0-4.5h4.5m-4.5 0 5.2 5.2m-5.2 11.3v-4.5m0 4.5h4.5m-4.5 0 5.2-5.3m11.3-11.2h-4.5m4.5 0v4.5m0-4.5-5.3 5.2m5.3 11.3h-4.5m4.5 0v-4.5m0 4.5-5.3-5.3"/></svg>`,

    xMark: `<svg viewBox="0 0 24 24" class="icn-svg icn-x-mark"><path d="m6 18 12-12m-12 0 12 12" /></svg>`,

    arrowDownTray: `<svg  viewBox="0 0 24 24" class="icn-svg icn-arrow-down-tray"><path d="m16.5 12-4.5 4.5-4.5-4.5m4.5 4v-12m-9 12.5v4.5h18v-4.5"/></svg>`,

    copy:`<svg data-id="copy" viewBox="0 0 24 24" class="icn-svg icn-copy"><path d="M8 6a2.3 2.3 90 012.2-2.2h7a2.3 2.3 90 012.2 2.2v8.3 m-5.9-6.2-7.5 0a2.3 2.3 90 00-2.3 2.2v7.5a2.3 2.3 90 002.3 2.3h7.5a2.3 2.3 90 002.2-2.3v-1.5m-2.2-8.2a2.3 2.3 90 012.2 2.2v6"/></svg>`



}

