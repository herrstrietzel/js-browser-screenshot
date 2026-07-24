import { jsbs_svgs } from "./constants";

export function renderCaptureFrame({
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


    //copy message
    html += `<div class="jsbs jsbs-feedback jsbs-feedback-copy jsbs-feedback-inactive">Image was copied!</div>`;



    let html_nav = ``
    let html_btn_screenshot = ``
    let html_screenshot_gallery = ``

    if (addGallery) {

        html_btn_screenshot +=
            `<label class="label jsbs-btn input-show-captures input-wrap input-wrap-checkbox input-wrap-enhanced wrap-input-active input-wrap-icon" title="Show captures">
            <span class="icn-wrp icn-pos-left icn-inj">
            ${jsbs_svgs.photo}
            </span>
            <input type="checkbox" class="sr-only input-active input input-checkbox">
        </label>`

        html_screenshot_gallery += `<div class="jsbsPics" id="jsbsPics"></div>`
    }



    if (addBtn) {
        html_btn_screenshot +=
            `<button type="button" data-type="open" class="jsbs-btn jsbs-btn-capture  title="Capture">
                ${jsbs_svgs.camera}
            </button>`;

        //html += htmlBtn
    }




    if (addBtn || addGallery) {
        html_nav =
        `<nav class="jsbs jsbs-nav-second jsbs-nav-second-${btnPos}">
            ${html_screenshot_gallery}
            <div class="jsbs-nav-btn-wrap">
                ${html_btn_screenshot}
            </div>
        </nav>`

        html += html_nav

    }





    document.body.insertAdjacentHTML('beforeend', html)


}