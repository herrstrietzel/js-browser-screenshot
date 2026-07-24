export async function copyBlobToClipboard(blob) {
    // Check if the browser supports the Clipboard API
    if (!navigator.clipboard || !navigator.clipboard.write) {
        return Promise.reject(new Error('Clipboard API not supported'));
    }

    let { type } = blob;

    // convert to png
    if (type !== 'image/png') {
        console.log('convert')
        blob = await toPngBlob(blob)
        //console.log(blob);
    }

    // Try to use the modern Clipboard API with image support
    try {
        const clipboardItem = new ClipboardItem({
            [blob.type]: blob
        });

        return navigator.clipboard.write([clipboardItem])
            .then(() => {
                //console.log('Image copied to clipboard successfully');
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


export function showCopyMessage() {
    let feedbackEl = document.querySelector('.jsbs-feedback-copy');

    if (feedbackEl) {
        // show feedback
        feedbackEl.classList.remove('jsbs-feedback-inactive')

        // hide again
        setTimeout(() => {
            feedbackEl.classList.add('jsbs-feedback-inactive')
        }, 1000)
    }

}