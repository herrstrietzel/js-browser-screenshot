(function (exports) {
    'use strict';

    let jsbsCaptures = [];

    let { userAgent, platform } = window.navigator;
    let uaString = userAgent.split(' ').slice(-1)[0].replaceAll('/', '_') + '_' + platform;

    let currentPath = window.location.pathname.split('/').slice(-2).filter(Boolean).slice(-1)[0].split('.')[0];

    console.log('uaString', uaString, 'currentUrl', currentPath);

    const jsbs_svgs = {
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

    };

    async function captureScreenshot(settings = {}) {

        settings = {
            ...{
                x: 0,
                y: 0,
                width: 0,
                height: 0,
                format: "image/png",
                quality: 9
            },
            ...settings
        };

        let { x, y, width, height, format, quality } = settings;
        let bb = {x, y, width, height};

        const canvas = document.getElementById('jsbsCanvasCapture') || document.createElement('canvas');
        const ctx = canvas.getContext('2d');

        const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

        const originalScrollX = window.scrollX;
        const originalScrollY = window.scrollY;

        let stream = null;

        try {
            // 1. Request media stream
            stream = await navigator.mediaDevices.getDisplayMedia({
                preferCurrentTab: true,
                selfBrowserSurface: 'include',
            });

            window.scrollTo(0, 0);
            document.documentElement.classList.add('jsbs-capturing');

            const track = stream.getVideoTracks()[0];
            const capture = new ImageCapture(track);

            // Warm-up delay for sharing banner drop
            await sleep(400);

            // Real pixel scale factor (retina / zoom handling)
            const initialBitmap = await capture.grabFrame();
            const viewportWidth = window.innerWidth;
            const viewportHeight = window.innerHeight;
            const scale = initialBitmap.width / viewportWidth;

            // Calculate full document dimensions
            const totalWidth = document.documentElement.scrollWidth;
            const totalHeight = document.documentElement.scrollHeight;

            // Set master canvas dimensions
            canvas.width = Math.floor(totalWidth * scale);
            canvas.height = Math.floor(totalHeight * scale);
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // 2. Scroll & Stitch Loop
            let currentY = 0;
            const maxY = totalHeight - viewportHeight;

            while (true) {
                window.scrollTo(0, currentY);

                const bitmap = await capture.grabFrame();
                const drawY = Math.floor(currentY * scale);

                ctx.drawImage(bitmap, 0, drawY);

                if (currentY >= maxY) break;
                currentY = Math.min(currentY + viewportHeight, maxY);
            }

            // 3. Handle Bounding Box Cropping
            let outputCanvas = canvas;

            if (bb.width > 0 && bb.height > 0) {
                // Clamp CSS page coordinates within valid page boundaries
                const cropX = Math.max(0, Math.min(bb.x ?? 0, totalWidth));
                const cropY = Math.max(0, Math.min(bb.y ?? 0, totalHeight));
                const cropWidth = Math.min(bb.width, totalWidth - cropX);
                const cropHeight = Math.min(bb.height, totalHeight - cropY);

                // Scale coordinates to physical pixel dimensions
                const sx = Math.floor(cropX * scale);
                const sy = Math.floor(cropY * scale);
                const sw = Math.floor(cropWidth * scale);
                const sh = Math.floor(cropHeight * scale);

                // Create target crop canvas
                const cropCanvas = document.createElement('canvas');
                cropCanvas.width = sw;
                cropCanvas.height = sh;
                
                const cropCtx = cropCanvas.getContext('2d');
                cropCtx.drawImage(
                    canvas, 
                    sx, sy, sw, sh,  
                    0, 0, sw, sh
                );

                outputCanvas = cropCanvas;
            }

            // 4. Cleanup stream & restore state
            track.stop();
            window.scrollTo(originalScrollX, originalScrollY);
            document.documentElement.classList.remove('jsbs-capturing');

            // 5. Convert final output canvas to blob
            const blob = await new Promise((resolve) => outputCanvas.toBlob(resolve, format, quality));
            const src = URL.createObjectURL(blob);
            const size = +(blob.size / 1024).toFixed(2);

            return {
                src,
                size,
                format,
                width: outputCanvas.width,
                height: outputCanvas.height,
                blob,
            };
        } catch (err) {
            if (stream) stream.getTracks().forEach((t) => t.stop());
            window.scrollTo(originalScrollX, originalScrollY);
            document.documentElement.classList.remove('jsbs-capturing');
            throw err;
        }
    }

    async function copyBlobToClipboard(blob) {
        // Check if the browser supports the Clipboard API
        if (!navigator.clipboard || !navigator.clipboard.write) {
            return Promise.reject(new Error('Clipboard API not supported'));
        }

        let { type } = blob;

        // convert to png
        if (type !== 'image/png') {
            console.log('convert');
            blob = await toPngBlob(blob);

        }

        // Try to use the modern Clipboard API with image support
        try {
            const clipboardItem = new ClipboardItem({
                [blob.type]: blob
            });

            return navigator.clipboard.write([clipboardItem])
                .then(() => {

                    showCopyMessage();
                    return true;
                })
        } catch (err) {
            console.warn('ClipboardItem not supported, trying fallback:', err);
        }
    }

    // Fallback method using canvas and execCommand
    async function toPngBlob(blob) {

        console.log('convert to png');

        const img = new Image();
        const url = URL.createObjectURL(blob);
        img.src = url;
        await img.decode();

        const canvas = document.createElement('canvas');
        canvas.width = img.width;
        canvas.height = img.height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0);

        blob = await new Promise(resolve =>
            canvas.toBlob(resolve, 'image/png')
        );

        return blob

    }

    function showCopyMessage() {
        let feedbackEl = document.querySelector('.jsbs-feedback-copy');

        if (feedbackEl) {
            // show feedback
            feedbackEl.classList.remove('jsbs-feedback-inactive');

            // hide again
            setTimeout(() => {
                feedbackEl.classList.add('jsbs-feedback-inactive');
            }, 1000);
        }

    }

    function renderCaptureFrame({
        addBtn = false,
        addGallery = true,
        btnPos = 'br'
    } = {}) {

        let html =
            `
        <div id="jsbsFrameWrap" class="jsbs jsbs-frame-inactive jsbs-frame jsbs-frame-wrap draggable draggable-outer">

            <!-- svg frame -->
            <svg class="jsbs-svg-frame" >
                <rect class="jsbs-svg-rect" width="100%" height="100%" />
                <circle class="jsbs-svg-circle" cx="0" cy="0" r="5"  />
                <circle class="jsbs-svg-circle" cx="50%" cy="0" r="5"  />
                <circle class="jsbs-svg-circle" cx="100%" cy="0" r="5"  />
                <circle class="jsbs-svg-circle" cx="0%" cy="50%" r="5"  />
                <circle class="jsbs-svg-circle" cx="100%" cy="50%" r="5"  />
                <circle class="jsbs-svg-circle" cx="0" cy="100%" r="5"  />
                <circle class="jsbs-svg-circle" cx="50%" cy="100%" r="5"  />
                <circle class="jsbs-svg-circle" cx="100%" cy="100%" r="5"  />
            </svg>

            <!-- top left-->
            <div class="jsbs-frame jsbs-handle jsbs-handle-tl draggable"></div>

            <!-- top mid-->
            <div class="jsbs-frame jsbs-handle jsbs-handle-tm draggable"></div>

            <!-- top right-->
            <div class="jsbs-frame jsbs-handle jsbs-handle-tr draggable"></div>

            <!-- might mid-->
            <div class="jsbs-frame jsbs-handle jsbs-handle-rm draggable"></div>

            <!-- bottom right-->
            <div class="jsbs-frame jsbs-handle jsbs-handle-br draggable"></div>

            <!-- bottom mid-->
            <div class="jsbs-frame jsbs-handle jsbs-handle-bm draggable"></div>

            <!-- right mid-->
            <div class="jsbs-frame jsbs-handle jsbs-handle-rm draggable"></div>

            <!-- bottom left-->
            <div class="jsbs-frame jsbs-handle jsbs-handle-bl draggable"></div>

            <!-- left mid-->
            <div class="jsbs-frame jsbs-handle jsbs-handle-lm draggable"></div>

            <div class="jsbs-size-indicator" ></div>

            <footer class="jsbs-footer " >

                <nav class="jsbs-nav">

                    <!-- whole screen -->
                    <!--
                    <button type="button" data-type="fullscreen" class="jsbs-btn jsbs-btn-fullscreen" title="Fullscreen">
                        ${jsbs_svgs.arrowsPointingOut}
                    </button>  
                    -->

                    <!-- cancel -->
                    <button type="button" data-type="cancel" class="jsbs-btn jsbs-btn-cancel" title="Cancel">
                        ${jsbs_svgs.xMark}
                    </button>  

                    <!-- confirm -->
                    <button type="button" data-type="confirm" class="jsbs-btn jsbs-btn-confirm" title="Confirm">
                        ${jsbs_svgs.check}
                    </button>  

                    <!-- copy -->
                    <button type="button" data-type="copy" class="jsbs-btn jsbs-btn-copy" title="Copy image">
                        ${jsbs_svgs.copy}
                    </button>  

                    <!-- save -->
                    <button type="button" data-type="save" class="jsbs-btn jsbs-btn-save" title="Capture and download">
                        ${jsbs_svgs.arrowDownTray}
                    </button>  

                    <!--download-link -->
                    <a href="" class="jsbs-link-download sr-only"></a>

                </nav>
            </footer>`;

        html += `
            <!-- canvas -->
            <canvas class="sr-only jsbs-canvas-capture" id="jsbsCanvasCapture"></canvas>
        </div>`;

        html += `<div class="jsbs jsbs-feedback jsbs-feedback-copy jsbs-feedback-inactive">Image was copied!</div>`;

        let html_nav = ``;
        let html_btn_screenshot = ``;
        let html_screenshot_gallery = ``;

        if (addGallery) {

            html_btn_screenshot +=
                `<label class="label jsbs-btn input-show-captures input-wrap input-wrap-checkbox input-wrap-enhanced wrap-input-active input-wrap-icon" title="Show captures">
            <span class="icn-wrp icn-pos-left icn-inj">
            ${jsbs_svgs.photo}
            </span>
            <input type="checkbox" class="sr-only input-active input input-checkbox">
        </label>`;

            html_screenshot_gallery += `<div class="jsbsPics" id="jsbsPics"></div>`;
        }

        if (addBtn) {
            html_btn_screenshot +=
                `<button type="button" data-type="open" class="jsbs-btn jsbs-btn-capture  title="Capture">
                ${jsbs_svgs.camera}
            </button>`;

        }

        if (addBtn || addGallery) {
            html_nav =
            `<nav class="jsbs jsbs-nav-second jsbs-nav-second-${btnPos}">
            ${html_screenshot_gallery}
            <div class="jsbs-nav-btn-wrap">
                ${html_btn_screenshot}
            </div>
        </nav>`;

            html += html_nav;

        }

        document.body.insertAdjacentHTML('beforeend', html);

    }

    function updateCaptureGallery(jsbsCaptures = [], target = null) {

        let htmlGal = ``;
        jsbsCaptures.forEach((item, i) => {
            let { src, size, format, width, height, filename } = item;

            htmlGal +=
                `<div class="jsbs-img-wrap">
                <img class="jsbs_pic" src="${src}">
                <div class="jsbs-img-btn-wrap">
                    <button type="button" data-type="cancel" class="btn-non btn-icn jsbs-btn btn-delete-capture" data-index="${i}">
                        ${jsbs_svgs.xMark}
                    </button>

                    <button type="button" data-type="copyGalleryItem" class="btn-non btn-icn jsbs-btn btn-copy-capture" data-index="${i}">
                        ${jsbs_svgs.copy}
                    </button>

                    <a data-type="" class="jsbs-link-img jsbs-btn" href="${src}" --target="_blank" --rel="noreferrer noopener" download="${filename}">
                        ${jsbs_svgs.arrowDownTray}
                    </a>
                </div>
            </div>`;
        });

        // show previews
        target.innerHTML = htmlGal;
    }

    function initUi(settings = {}) {

        settings = {
            ...{
                widthMin: 100,
                heightMin: 100,
                shortcuts: true,
                addBtn: false,
                btnPos: 'br'
            },
            ...settings
        };

        // append crop frame ui
        renderCaptureFrame(settings);

        // bind logic
        renderCropFrame(settings);

    }

    function renderCropFrame(settings = {}) {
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
        let jsbsPics = document.getElementById('jsbsPics');

        // show initial size
        if (frame && sizeIndicator) {
            let bb = getBBox2(frame, true);
            frame.dataset.bb = JSON.stringify(bb);
            sizeIndicator.textContent = `${bb.width}×${bb.height}`;
        }

        let pt;

        // transforms
        let translateX = 0;
        let translateY = 0;
        let src = '';

        document.addEventListener('click', async (e) => {
            let btn = e.target.closest('.jsbs-btn');

            if (!btn) return;
            let type = btn.dataset.type;

            let frame = document.querySelector('.jsbs-frame-wrap');

            switch (type) {
                // show frame
                case 'open':
                    // show frame UI
                    frame.classList.remove('jsbs-frame-inactive');
                    alert('open');
                    snapToView(frame);
                    break;

                case 'confirm':
                case 'save':
                    let bb = JSON.parse(frame.dataset.bb);
                    settings = {
                        ...settings,
                        ...bb
                    };

                    document.documentElement.classList.add('jsbs-capturing');
                    jsbsPics.classList.remove('jsbsPics-active');

                    src = await captureScreenshot(settings);

                    // add to capture global
                    jsbsCaptures.push(src);

                    // render captures
                    updateCaptureGallery(jsbsCaptures, jsbsPics);

                    if (type === 'save') {

                        lnkSave.href = src.src;
                        lnkSave.download = src.filename;
                        lnkSave.click();
                    }

                    // hide frame
                    frame.classList.add('jsbs-frame-inactive');
                    document.documentElement.classList.remove('jsbs-capturing');
                    break;

                case 'copyGalleryItem':
                case 'copy':
                    if (type === 'copy') {
                        src = await captureScreenshot(settings);
                        jsbsCaptures.push(src);

                        let lastImg = jsbsCaptures[jsbsCaptures.length - 1] || null;
                        if(lastImg){
                            copyBlobToClipboard(lastImg.blob);
                        }

                    } else {
                        let idx = +btn.dataset.index;
                        let blob = jsbsCaptures[idx] ? jsbsCaptures[idx].blob : null;
                        if (blob) {
                            copyBlobToClipboard(blob);
                        }
                    }
                    break;

            case 'cancel':
                frame.classList.add('jsbs-frame-inactive');
                break;

            // expand area to full screen
            case 'fullscreen':
                let [w, h] = [window.innerWidth, document.body.offsetHeight];

                frame.style.left = 0;
                frame.style.top = 0;
                frame.style.width = w + 'px';
                frame.style.height = h + 'px';
                sizeIndicator.textContent = `${w}×${h}`;
                break;

            }

        });

        document.addEventListener('keydown', e => {
            frame = document.querySelector('.jsbs-frame-wrap');
            if (e.ctrlKey && e.shiftKey && e.key === 'P') {
                e.preventDefault();

                if (frame) {

                    snapToView(frame);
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
        });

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
            frame = dragTarget.closest('.jsbs-frame-wrap');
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

                frame.style.left = dx + 'px';
                frame.style.top = dy + 'px';

            } else {

                let t = y, l = x, w = width, h = height;

                // top left
                if (dragTarget.classList.contains('jsbs-handle-tl')) {
                    l = dx;
                    t = dy;
                    w = right - dx;
                    h = bottom - dy;
                }

                // top mid
                else if (dragTarget.classList.contains('jsbs-handle-tm')) {
                    t = dy;
                    h = bottom - dy;
                }

                // top right
                else if (dragTarget.classList.contains('jsbs-handle-tr')) {
                    t = dy;
                    h = bottom - dy;
                    w = width - (right - dx - width);
                }

                // right mid
                else if (dragTarget.classList.contains('jsbs-handle-rm')) {
                    w = width - (right - dx - width);
                }

                // bottom right
                else if (dragTarget.classList.contains('jsbs-handle-br')) {
                    w = width - (right - dx - width);
                    h = height - (bottom - dy - height);
                }

                // bottom mid
                else if (dragTarget.classList.contains('jsbs-handle-bm')) {
                    h = height - (bottom - dy - height);
                }

                // bottom-left
                else if (dragTarget.classList.contains('jsbs-handle-bl')) {
                    l = dx;
                    w = right - dx;
                    h = height - (bottom - dy - height);
                }

                // left mid
                else if (dragTarget.classList.contains('jsbs-handle-lm')) {
                    l = dx;
                    w = right - dx;
                }

                // round to integers
                [w, h] = [w, h].map(val => Math.round(val));

                // retain minimum dimensions
                if (w >= widthMin && h >= heightMin) {
                    frame.style.left = l + 'px';
                    frame.style.top = t + 'px';
                    frame.style.width = w + 'px';
                    frame.style.height = h + 'px';
                    sizeIndicator.textContent = `${w}×${h}`;
                }

            }
        }

        function end(e) {
            // update bbox
            frame = e.target.closest('.draggable-outer');
            if (frame) {
                let bb = getBBox2(frame, true);
                frame.dataset.bb = JSON.stringify(bb);
            }

            dragTarget = null;
        }

    }

    function snapToView(frame = null) {
        if (!frame) return;
        let bb = JSON.parse(frame.dataset.bb);

        let { scrollY, innerHeight, pageYOffset } = window;

        // adjust if outside view
        if (pageYOffset) {
            bb.y = pageYOffset + 50;
            bb.top = bb.y;
            frame.style.top = bb.y + 'px';
            frame.dataset.bb = JSON.stringify(bb);
        }

    }

    function getBBox2(el, integers = false) {
        let { x, y, width, height } = el.getBoundingClientRect();
        y = el.offsetTop;
        x = el.offsetLeft;

        // round
        if (integers) {
            [x, y, width, height] = [x, y, width, height].map(val => Math.round(val));
        }

        let top = y;
        let left = x;
        let right = x + width;
        let bottom = y + height;

        return { x, y, top, left, right, bottom, width, height }

    }

    document.getElementById('btnDownloadCapture');

    function autoInitJsBs(settings = {}) {
        let settingsEl = document.querySelector('[data-jsbs]');
        if (settingsEl) {
            try {
                settings = JSON.parse(settingsEl.dataset.jsbs);
            } catch {

                settings.autoInit=false;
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
    });

    // Request media

    exports.autoInitJsBs = autoInitJsBs;

})(this["js-browser-screenshot"] = this["js-browser-screenshot"] || {});
