import $ from "jquery";
import WidgetDataStructure from "./helper/widget.types";

export class ReviewForm {
    private containerID = "#yuko-reviews-form-iframe-container";
    private widgetData: WidgetDataStructure;

    constructor(widgetData: WidgetDataStructure) {
        this.widgetData = widgetData;
    }

    public loadIframe(): void {
        const iframeSrc = this.widgetData?.review_form_widget?.widget_url;
        $("#yuko-sidebar-widget-iframe-overlay").remove();

        let iframeContainer = $(this.containerID);
        if (iframeContainer.length === 0) {
            iframeContainer = $("<div>", { id: this.containerID.substring(1) });
            $("body").append(iframeContainer);
        }

        if (iframeContainer.find("iframe").length === 0) {
            iframeContainer.append(`
        <div aria-modal="true" id="yuko-review-form-widget-iframe-overlay"
            style="position: fixed; width: 100%; height: 100%; inset: 0; z-index: 2147483646; background: rgba(0,0,0,0.6); display: flex">
          <div id="yuko-review-form-iframe-wrapper"  style="position: relative; width: 100%; height: 100%; margin: auto; visibility: hidden; opacity: 0;">
            <iframe id="yuko-review-form-widget-iframe" src="${iframeSrc}" height="100%" width="100%" frameborder="0"
              style="min-width: 100%; min-height: 100%; overflow: auto;" allowfullscreen>
            </iframe>
          </div>
        </div>
      `);

            $("#yuko-review-form-widget-iframe").on("load", () => {
                $("#yuko-review-form-iframe-loader").remove();
            });

            $("#yuko-review-form-widget-iframe").on("error", () => {
                alert("Error occurred while loading the iframe. Please try again later.");
                $("#yuko-review-form-iframe-loader").remove();
            });

            $(document).on("click", "#yuko-review-form-widget-iframe-overlay", () => {
                this.closeReviewForm();
            });

            const storeInfo = JSON.parse(this.widgetData.store_info);
            const iframeElement = document.getElementById("yuko-review-form-widget-iframe") as HTMLIFrameElement;

            iframeElement.onload = () => {
                iframeElement.contentWindow?.postMessage(
                    {
                        from_yuko: true,
                        yuko_global_data: this.widgetData,
                    },
                    storeInfo?.app_url,
                );
            };
        }
        window.addEventListener('message', function(event) {
            if (event.data.type === 'iframeResize') {
                const iframe = document.getElementById('yuko-review-form-iframe-wrapper');

                if (iframe) {
                    iframe.style.height = event.data.height + 'px';
                    iframe.style.width = event.data.width + 'px';

                    iframe.style.visibility = 'visible';
                    iframe.style.opacity = '1';
                }
            }
        });
    }

    public closeReviewForm() {
        const reviewFrom = document.getElementById("yuko-review-form-widget-iframe-overlay")
        reviewFrom?.remove();
    }

}
