// productWidget.ts
import $ from "jquery";
import { CONSTANTS } from "./helper/constants";
import WidgetDataStructure from "./helper/widget.types";


export class ProductWidget {
    private iframeContainerID = "#yuko-reviews-product-widget-iframe-container";
    private widgetData: WidgetDataStructure;

    constructor(widgetData: WidgetDataStructure) {
        this.widgetData = widgetData;
    }

    public init() {
        // optional init logic here
    }

    public loadIframe(): void {
        const iframeSrc = this.widgetData?.product_widget?.widget_url;
        const iframeContainer = $(this.iframeContainerID);

        if (iframeContainer.find("iframe").length === 0) {
            iframeContainer.css("position", "relative");

            const loaderHtml = `
        <div id="yuko-product-iframe-loader" style="
          position: absolute; top: 0; left: 0; right: 0; bottom: 0;
          display: flex; align-items: center; justify-content: center;
          background: rgba(255, 255, 255, 0.85);
          z-index: 10; font-size: 16px; color: #333;">
          Loading reviews...
        </div>`;

            iframeContainer.append(loaderHtml);

            const iframe = $("<iframe>", {
                id: "yuko-product-widget-iframe",
                src: iframeSrc,
                height: "800px",
                width: "100%",
                frameborder: 0,
                style: "min-width: 100%; min-height: 800px; overflow: auto;",
                allowfullscreen: true,
            });

            iframe.on("load", () => {
                 $(`#${CONSTANTS.PRODUCT_WIDGET_IFRAME_LOADER}`).fadeOut();
            });

            window.addEventListener("message", (event) => {
                if (event.data.type === CONSTANTS.PRODUCT_WIDGET_HEIGHT) {
                    iframe.css({
                        height: `${event.data.value}px`,
                        minHeight: `${event.data.value}px`,
                    });
                }
            });

            iframeContainer.append(iframe);
        }
    }

    public closeFloatingProduct() {
        const floatingProduct = document.getElementById("yuko-sidebar-widget-iframe-overlay")
        floatingProduct?.remove();
    }

    public needToShowProductWidget(settings: string){
        if (settings === "hidden") {
            const iframeContainer = document.getElementById("yuko-reviews-product-widget-iframe-container");
            if (iframeContainer) {
                iframeContainer.remove();
            }
        }
    }
}
