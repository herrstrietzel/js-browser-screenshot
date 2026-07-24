
import { initUi, renderCropFrame } from './capture_frame_bind.js';
import { captureScreenshot } from './capture_to_canvas.js';
import { renderCaptureFrame } from './render_captureFrame.js';

/*
const imgCapture = document.getElementById('imgCapture');
*/
const btnDownloadCapture = document.getElementById('btnDownloadCapture');

let settings = {};

export function autoInitJsBs(settings = {}) {
    let settingsEl = document.querySelector('[data-jsbs]');
    if (settingsEl) {
        try {
            settings = JSON.parse(settingsEl.dataset.jsbs);
        } catch {
            //console.warn('no valid json');
            settings.autoInit=false
        }
    }

    if (settings.autoInit) {
        // render UI
        initUi(settings);
        console.log('settings', settings);
    }
}

// auto init via data attribute
window.addEventListener('load', e => {
    autoInitJsBs();
})


/*
window.addEventListener('load', e => {

    let settingsEl = document.querySelector('[data-jsbs]');
    if(settingsEl) settings = JSON.parse(settingsEl.dataset.jsbs);

    console.log('settings', settings);

    // render frame UI
    initUi(settings);

    btnScreenshot.addEventListener('click', e => {

        document.documentElement.classList.add('capture-active')

        //alert('click')
        let options = {
            x: 25,
            y: 25,
            width: 200,
            height: 200
        }
        captureScreenshot(options);
    })
});
*/



// Request media
//let canvas = document.getElementById('canvas');






/*
if (typeof window !== 'undefined') {
    window.globalFN = globalFN;
}
*/
