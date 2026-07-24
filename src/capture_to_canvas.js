import { currentPath, jsbsCaptures, uaString } from "./constants";


export async function captureScreenshot(settings = {}) {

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
    }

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




export async function captureScreenshot_s() {

    let x = 0;
    let y = 0;
    let format = 'image/png';
    let quality = 9;

    const canvas = document.getElementById('jsbsCanvasCapture');
    if (!canvas) return;

    // clear previous canvas rendering
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Request media
    const options = { preferCurrentTab: true };
    const stream = await navigator.mediaDevices.getDisplayMedia(options);

    // Grab frame from stream
    const track = stream.getVideoTracks()[0];
    const capture = new ImageCapture(track);
    const bitmap = await capture.grabFrame();

    // Stop sharing
    track.stop();

    // Draw the bitmap to canvas
    let width = bitmap.width;
    let height = bitmap.height;
    canvas.width = bitmap.width;
    canvas.height = bitmap.height;

    ctx.drawImage(bitmap, x, y, width, height);

    const blob = await new Promise(resolve =>
        canvas.toBlob(resolve, format, quality)
    );

    // add object URL
    const src = URL.createObjectURL(blob);

    let size = +(blob.size / 1024).toFixed(2);
    let ext = 'png';
    let filename = `${currentPath}__${uaString}__${width}x${height}.${ext}`


    return { src, size, format, width, height, filename, blob }

}





export async function captureScreenshot__(settings = {}) {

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
    }

    let { x, y, width, height, format, quality } = settings;

    // normalize formats
    let fileFormat = format.split('/').slice(-1)[0].toLowerCase().replaceAll('jpg', 'jpeg')
    let allowed = ['webp', 'png', 'jpeg'];
    if (!allowed.includes(fileFormat)) fileFormat = 'png';
    format = `image/${fileFormat}`;



    const canvas = document.getElementById('jsbsCanvasCapture');
    if (!canvas) return;

    // clear canvas
    const ctx = canvas.getContext("2d");
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Request media
    const options = { preferCurrentTab: true };
    const stream = await navigator.mediaDevices.getDisplayMedia(options);
    // Grab frame from stream
    const track = stream.getVideoTracks()[0];
    const capture = new ImageCapture(track);
    const bitmap = await capture.grabFrame();

    // Stop sharing
    track.stop();

    // Draw the bitmap to canvas
    //canvas.width = width || bitmap.width;
    let w = bitmap.width;
    let h = bitmap.height;
    canvas.width = width;
    canvas.height = height;

    let dpr = window.devicePixelRatio;

    // adjust for zoom
    let scale = (bitmap.width / window.innerWidth);

    let { pageYOffset, pageXOffset } = window;


    //x-=pageXOffset/scale;
    y -= pageYOffset / scale;
    //y-=Math.round(pageYOffset/scale);

    let [sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight] = [x * scale, y * scale, width * scale, height * scale, 0, 0, width, height]
    //.map(val=>Math.round(val));

    //console.log(sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight);

    ctx.drawImage(bitmap, x * scale, y * scale, width * scale, height * scale, 0, 0, width, height);
    //ctx.drawImage(bitmap, sx, sy, sWidth, sHeight, dx, dy, dWidth, dHeight);



    const blob = await new Promise(resolve =>
        canvas.toBlob(resolve, format, quality)
    );

    const src = URL.createObjectURL(blob);

    let size = +(blob.size / 1024).toFixed(2);

    let ext = fileFormat.replaceAll('jpeg', 'jpg');
    let filename = `${currentPath}__${uaString}__${width}x${height}.${ext}`


    return { src, size, format, width, height, filename, blob }

}
