import $ from "jquery";
import {CONSTANTS} from "./helper/constants";
import WidgetDataStructure from "./helper/widget.types";

export class PopupWidget {
    private containerID = "#yuko-reviews-popup-widget-iframe-container";
    private widgetData: WidgetDataStructure;

    constructor(widgetData: WidgetDataStructure) {
        this.widgetData = widgetData;
    }

    public init(): void {
        // Optional initialization code here
    }

    public loadIframe(): void {
        const iframeSrc = this.widgetData?.popup_widget?.widget_url;
        const iframeContainer = $(this.containerID);
        iframeContainer.css({ "z-index": "9999999" });

        if (iframeContainer.find("iframe").length === 0) {
            iframeContainer.append(`
        <div id="popup-container-holder" style="overflow:hidden; width: 200px; height:0">
          <iframe id="yuko-review-popup-widget-iframe" src="${iframeSrc}"
            width="100%" height="100%" frameborder="0" scrolling="no" allowfullscreen>
          </iframe>
        </div>
      `);

            $("#yuko-popup-reviews").click(function () {
                $(this).remove();
            });
        }

        window.addEventListener("message", (event) => {
            try {
                const { type, height } = event.data;
                if (type === CONSTANTS.POPUP_WIDGET_HEIGHT) {
                    const container = document.getElementById("popup-container-holder");
                    if (container) container.style.height = height + "px";
                }
            } catch (e) {
                console.error("Error handling postMessage:", e);
            }
        });
    }

    public closePopupWidget(){
        const iframeContainer = $("#yuko-reviews-popup-widget-iframe-container");
        iframeContainer.empty();
        iframeContainer.removeClass(
            "r_puw-bottom_left r_puw-bottom_right r_puw-top_left r_puw-top_right",
        );
    }
    public hideOnMobilScreen(){
        if (window.innerWidth <= 768) {
            const existingContainer = document.getElementById("popup-container-holder");
            if (existingContainer) {
                existingContainer.remove();
            }
        }
    }
}
