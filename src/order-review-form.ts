import $ from "jquery";
import WidgetDataStructure from "./helper/widget.types";

export class OrderReviewForm {
    private containerID = "#yuko-order-reviews-form-iframe-container";
    private widgetData: WidgetDataStructure;

    constructor(widgetData: WidgetDataStructure) {
        this.widgetData = widgetData;
    }

    public loadIframe(orderReviewUrl: string): void {
        let iframeContainer = $(this.containerID);
        if (iframeContainer.length === 0) {
            iframeContainer = $("<div>", { id: this.containerID.substring(1) });
            $("body").append(iframeContainer);
        }

        if (iframeContainer.find("iframe").length === 0) {
            iframeContainer.append(`
        <div aria-modal="true" id="yuko-order-review-form-widget-iframe-overlay"
            style="position: fixed; width: 100%; height: 100%; inset: 0; z-index: 2147483646; background: rgba(0,0,0,0.6); display: flex">
          <div id="yuko-order-review-form-wrapper" style="position: relative; width: 100%; height: 100%; margin: auto; visibility: hidden; opacity: 0;">
            <iframe id="yuko-order-review-form-widget-iframe" src="${orderReviewUrl}"
              height="100%" width="100%" frameborder="0" style="min-width: 100%; min-height: 100%; overflow: auto;" allowfullscreen>
            </iframe>
          </div>
        </div>
      `);

            $(document).on("click", "#yuko-order-review-form-widget-iframe-overlay", () => {
                this.closeOrderReviewForm();
            });

            const storeInfo = JSON.parse(this.widgetData.store_info);
            const iframeElement = document.getElementById("yuko-order-review-form-widget-iframe") as HTMLIFrameElement;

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
    }

    public closeOrderReviewForm() {
        const orderReviewForm = document.getElementById("yuko-order-review-form-widget-iframe-overlay")
        orderReviewForm?.remove();
        window.location.href = "/";
    }

    public removeExistingContainerAndOpen(orderReviewUrl: any){
        const existingContainer = document.getElementById("yuko-order-reviews-form-iframe-container");
        if (existingContainer) {
            existingContainer.remove();
        }
        window.location.reload();
        window.location.href = orderReviewUrl.toString();
        this.loadIframe(orderReviewUrl);
    }

    public setIframeHeightWidth(height: number,width: number){
        const iframe = document.getElementById('yuko-order-review-form-wrapper');
        if (iframe) {
            iframe.style.height = height + 'px';
            iframe.style.width = width + 'px';
            iframe.style.visibility = 'visible';
            iframe.style.opacity = '1';
        }
    }
}
