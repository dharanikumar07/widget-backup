import $ from "jquery";
import WidgetDataStructure from "./helper/widget.types";

export class SidebarWidget {
    private containerClass = ".r_sbw__container";
    private iframeContainerID = "#reviews-iframe-container";
    private widgetData: WidgetDataStructure;

    constructor(widgetData: WidgetDataStructure) {
        console.log("enetereeedddddd in the sidebar widget");
        this.widgetData = widgetData;
    }

    public init(): void {
        $(this.containerClass).on("click", () => {
            this.onclick();
        });
    }

    private onclick(): void {
        const iframeSrc = this.widgetData?.floating_product_widget?.widget_url;
        const iframeContainer = $(this.iframeContainerID);

        if (iframeContainer.find("iframe").length === 0) {
            iframeContainer.append(`
        <div aria-modal="true" id="yuko-sidebar-widget-iframe-overlay" 
          style="width:100%; height:100%; position:fixed; inset:0; z-index:2147483646; background: rgba(0, 0, 0, 0.6); display: flex">
          <div style="position:relative; height:85%; width:80%; margin:auto;">
            <iframe id="yuko-sidebar-widget-iframe" src="${iframeSrc}" height="100%" width="100%" frameborder="0" 
              style="height: 100%; width: 1px; min-width: 100%; min-height: 100%; overflow: auto; border-radius: .7rem" allowfullscreen>
            </iframe>
          </div>
        </div>
      `);

            $("#yuko-sidebar-widget-iframe-overlay").on("click", function () {
                $(this).remove();
            });
        }
    }
}
