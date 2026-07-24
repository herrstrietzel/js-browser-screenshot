
//import {adjustHandleFrame} from './makeDraggable_adjust.js';

import { captureScreenshot } from "./capture_to_canvas";
import { currentPath, jsbsCaptures, uaString } from "./constants";
import { copyBlobToClipboard } from "./copy_to_clipboard";
import { renderCaptureFrame } from "./render_captureFrame";
import { updateCaptureGallery } from "./render_capture_gallery";


export function initUi(settings = {}) {

    settings = {
        ...{
            widthMin: 100,
            heightMin: 100,
            shortcuts: true,
            addBtn: false,
            btnPos: 'br'
        },
        ...settings
    }

    // append crop frame ui
    renderCaptureFrame(settings);

    // bind logic
    renderCropFrame(settings)

}


export function renderCropFrame(settings = {}) {
    settings = {
        ...{
            draggableClass: "draggable",
            widthMin: 100,
            heightMin: 100
        },
        ...settings
    };

    let { draggableClass, widthMin, heightMin } = settings;

    let dragTarget = null;
    let frame = document.querySelector('.jsbs-frame-wrap');
    let sizeIndicator = document.querySelector('.jsbs-size-indicator');
    let lnkSave = document.querySelector('.jsbs-link-download');
    let jsbsPics = document.getElementById('jsbsPics')


    // show initial size
    if (frame && sizeIndicator) {
        let bb = getBBox2(frame, true);
        frame.dataset.bb = JSON.stringify(bb)
        sizeIndicator.textContent = `${bb.width}×${bb.height}`
    }

    let pt;

    // transforms
    let translateX = 0;
    let translateY = 0;
    let scrollTop = 0;
    let scrollHeight = 0;
    let scrollBottom = 0;
    let elInPoint = null;
    let src = '';

    let windowWidth = window.innerWidth;
    //console.log(document.body.offsetHeight, window.innerHeight);

    document.addEventListener('click', async (e) => {
        let btn = e.target.closest('.jsbs-btn');

        if (!btn) return;
        let type = btn.dataset.type;

        let frame = document.querySelector('.jsbs-frame-wrap');


        /*
        let btnFullscreen = e.target.closest('.jsbs-btn-fullscreen');
        let btnConfirm = e.target.closest('.jsbs-btn-confirm');
        let btnSave = e.target.closest('.jsbs-btn-save');

        let btnOpen = e.target.closest('.jsbs-btn-capture');
        let btnCopy = e.target.closest('.jsbs-btn-copy');
        let btnCopyGallery = e.target.closest('.btn-copy-capture');

        
        let btnCancel = e.target.closest('.jsbs-btn-cancel');
        */

        //scrollTop = document.documentElement.scrollTop;
        scrollTop = window.pageYOffset;
        scrollHeight = window.innerHeight;
        scrollBottom = scrollTop + scrollHeight * 0.5;

        switch (type) {
            // show frame
            case 'open':
                // show frame UI
                frame.classList.remove('jsbs-frame-inactive');
                //alert('open')
                snapToView(frame)
                break;

            case 'confirm':
            case 'save':
                let bb = JSON.parse(frame.dataset.bb)
                settings = {
                    ...settings,
                    ...bb
                }

                document.documentElement.classList.add('jsbs-capturing');
                jsbsPics.classList.remove('jsbsPics-active');

                //document.body.classList.add('jsbs-capturing');
                src = await captureScreenshot(settings);

                // add to capture global
                jsbsCaptures.push(src);

                // render captures
                updateCaptureGallery(jsbsCaptures, jsbsPics);

                if (type === 'save') {
                    //console.log(src);
                    lnkSave.href = src.src;
                    lnkSave.download = src.filename;
                    lnkSave.click()
                }

                // hide frame
                frame.classList.add('jsbs-frame-inactive');
                document.documentElement.classList.remove('jsbs-capturing')
                break;

            case 'copyGalleryItem':
            case 'copy':
                if (type === 'copy') {
                    src = await captureScreenshot(settings);
                    jsbsCaptures.push(src);

                    let lastImg = jsbsCaptures[jsbsCaptures.length - 1] || null;
                    if(lastImg){
                        copyBlobToClipboard(lastImg.blob)
                    }

                } else {
                    let idx = +btn.dataset.index
                    let blob = jsbsCaptures[idx] ? jsbsCaptures[idx].blob : null;
                    if (blob) {
                        copyBlobToClipboard(blob)
                    }
                }
                break;



        case 'cancel':
            frame.classList.add('jsbs-frame-inactive');
            break;

        // expand area to full screen
        case 'fullscreen':
            let [w, h] = [window.innerWidth, document.body.offsetHeight];

            frame.style.left = 0
            frame.style.top = 0
            frame.style.width = w + 'px'
            frame.style.height = h + 'px'
            sizeIndicator.textContent = `${w}×${h}`;
            break;

        }




        /*

        else if (btnCopy) {

        }

        // close frame
        */

    })



    document.addEventListener('keydown', e => {
        frame = document.querySelector('.jsbs-frame-wrap');
        if (e.ctrlKey && e.shiftKey && e.key === 'P') {
            e.preventDefault();

            if (frame) {
                //snapToEl(frame);
                snapToView(frame)
                frame.classList.remove('jsbs-frame-inactive');
            }
        }

        else if (event.key === 'Enter' && !frame.classList.contains('jsbs-frame-inactive')) {
            let btnConfirm = frame.querySelector('.jsbs-btn-confirm');
            btnConfirm.click();
        }


        else if (event.key === 'Escape' && frame) {
            frame.classList.add('jsbs-frame-inactive');
        }
    })


    document.addEventListener("touchstart", start);
    document.addEventListener("mousedown", start);
    document.addEventListener("touchmove", move);
    document.addEventListener("mousemove", move);
    document.addEventListener("touchend", move);
    document.addEventListener("mouseup", end);



    // start drag
    function start(e) {
        dragTarget = e.target.closest('.' + draggableClass);

        // Not clicking any draggable
        if (!dragTarget) return;

        // get wrap for x/y moving
        frame = dragTarget.closest('.jsbs-frame-wrap')
        sizeIndicator = frame.querySelector('.jsbs-size-indicator');


        // current curser position
        pt = { x: Math.round(e.clientX), y: Math.round(e.clientY) };

        // get initial position
        let bb = getBBox2(frame, true);
        frame.dataset.bb = JSON.stringify(bb);

        // update translates
        translateX = pt.x - bb.x;
        translateY = pt.y - bb.y;

        e.preventDefault();
    }



    function move(e) {
        if (!dragTarget) return;
        e.preventDefault();
        frame = dragTarget.closest('.draggable-outer');

        // original mouse coordinates
        let pt = { x: Math.round(e.clientX), y: Math.round(e.clientY) };

        let bb = JSON.parse(frame.dataset.bb);
        let { x, y, right, bottom, width, height } = bb;


        // get deltas
        let dx = pt.x - translateX;
        let dy = pt.y - translateY;


        // move wrap
        if (dragTarget === frame) {

            frame.style.left = dx + 'px'
            frame.style.top = dy + 'px'

        } else {

            let t = y, l = x, w = width, h = height;

            // top left
            if (dragTarget.classList.contains('jsbs-handle-tl')) {
                l = dx;
                t = dy;
                w = right - dx
                h = bottom - dy
            }


            // top mid
            else if (dragTarget.classList.contains('jsbs-handle-tm')) {
                t = dy;
                h = bottom - dy
            }


            // top right
            else if (dragTarget.classList.contains('jsbs-handle-tr')) {
                t = dy
                h = bottom - dy
                w = width - (right - dx - width)
            }

            // right mid
            else if (dragTarget.classList.contains('jsbs-handle-rm')) {
                w = width - (right - dx - width)
            }

            // bottom right
            else if (dragTarget.classList.contains('jsbs-handle-br')) {
                w = width - (right - dx - width)
                h = height - (bottom - dy - height)
            }


            // bottom mid
            else if (dragTarget.classList.contains('jsbs-handle-bm')) {
                h = height - (bottom - dy - height)
            }

            // bottom-left
            else if (dragTarget.classList.contains('jsbs-handle-bl')) {
                l = dx;
                w = right - dx
                h = height - (bottom - dy - height)
            }


            // left mid
            else if (dragTarget.classList.contains('jsbs-handle-lm')) {
                l = dx;
                w = right - dx
            }

            // round to integers
            [w, h] = [w, h].map(val => Math.round(val));

            // retain minimum dimensions
            if (w >= widthMin && h >= heightMin) {
                frame.style.left = l + 'px'
                frame.style.top = t + 'px'
                frame.style.width = w + 'px'
                frame.style.height = h + 'px'
                sizeIndicator.textContent = `${w}×${h}`;
            }

        }
    }

    function end(e) {
        // update bbox
        frame = e.target.closest('.draggable-outer')
        if (frame) {
            let bb = getBBox2(frame, true)
            frame.dataset.bb = JSON.stringify(bb)
        }

        dragTarget = null;
    }



}



function snapToView(frame = null) {
    if (!frame) return;
    let bb = JSON.parse(frame.dataset.bb)

    let { scrollY, innerHeight, pageYOffset } = window;
    let offsetY = (scrollY - innerHeight);
    //let pageBottom = pageYOffset + innerHeight;

    /*
    console.log('scrollY', scrollY, 'offsetY', offsetY, 'pageYOffset', pageYOffset, 'innerHeight', innerHeight, 'pageBottom', pageBottom);
    console.log(bb.y , bb.bottom, pageYOffset);
    */

    // adjust if outside view
    if (pageYOffset) {
        bb.y = pageYOffset + 50
        bb.top = bb.y
        frame.style.top = bb.y + 'px';
        frame.dataset.bb = JSON.stringify(bb)
    }

}



/**
 * adjust frame positions to 
 * current frame center
 */
function snapToEl(frame = null, pt = null) {
    if (!frame) return;

    let bb = { x: 0, y: window.pageYOffset, width: window.innerWidth, height: window.innerHeight }

    if (!pt) {
        pt = { x: window.innerWidth * 0.5, y: window.innerHeight * 0.1 };
    }


    let elsInPoint = document.elementsFromPoint(pt.x, pt.y) || [];
    //console.log('???elsInPoint', elsInPoint);

    let elInPoint = null;

    if (elsInPoint.length) {
        for (let el of elsInPoint) {
            if (!el.closest('.jsbs-frame-wrap') && el.nodeName.toLowerCase() !== 'body') {
                //console.log('!!!match', el);
                elInPoint = el;
                break;
            }
        }
    }

    if (elInPoint) {
        //console.log('elInPoint', elInPoint);
        bb = getBBox2(elInPoint);
        frame.style.left = bb.x + 'px';
        frame.style.top = bb.y + 'px';
        frame.style.width = bb.width + 'px';
        frame.style.height = bb.height + 'px';
    }
}



function getBBox2(el, integers = false) {
    let { x, y, width, height } = el.getBoundingClientRect();
    y = el.offsetTop
    x = el.offsetLeft


    // round
    if (integers) {
        [x, y, width, height] = [x, y, width, height].map(val => Math.round(val))
    }

    let top = y
    let left = x
    let right = x + width
    let bottom = y + height

    return { x, y, top, left, right, bottom, width, height }

}



// Parse current CSS transform (matrix)
function getMatrix(el) {
    let mtx = getComputedStyle(el).transform;
    return new DOMMatrix(mtx);
};

// Apply absolute translation (not incremental)
function applyTransform(el, mtx) {
    el.style.transform = `matrix(${mtx.a}, ${mtx.b}, ${mtx.c}, ${mtx.d}, ${mtx.e}, ${mtx.f})`;
}