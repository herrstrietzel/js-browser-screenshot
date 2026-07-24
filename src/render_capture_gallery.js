import { currentPath, jsbs_svgs, uaString } from "./constants";

export function updateCaptureGallery(jsbsCaptures = [], target = null) {

    let htmlGal = ``;
    jsbsCaptures.forEach((item, i) => {
        let { src, size, format, width, height, filename } = item;
        /*
        let ext = format.replaceAll('image/', '').replaceAll('jpeg', 'jpg');
        let filename = `${currentPath}__${uaString}__${width}x${height}.${ext}`
        */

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
            </div>`
    })

    // show previews
    target.innerHTML = htmlGal
}
