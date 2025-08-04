import {ProductWidget} from "./product-widget";
import {OrderReviewForm} from "./order-review-form";
import {PopupWidget} from "./popup-widget";
import {SidebarWidget} from "./sidebar-widget";
import {ReviewForm} from "./review-form";
import { CONSTANTS } from "./helper/constants";
import WidgetDataStructure from "./helper/widget.types";
console.log("eneteredddd in the widgets");
(function () {
    console.log("enetereddddd");
    const widgetInstances: {
        productWidget?: ProductWidget;
        orderReviewForm?: OrderReviewForm;
        popupWidget?: PopupWidget;
        sidebarWidget?: SidebarWidget;
        reviewForm?: ReviewForm;
    } = {};

    console.log(window.yuko_widget_data);

    let parsedWidgetData = typeof window.yuko_widget_data === 'string'
        ? JSON.parse(window.yuko_widget_data)
        : window.yuko_widget_data;

    if(!parsedWidgetData){
        console.error('The widget data is empty')
        return;
    }

    const widgetInitializers = {
        product_widget: () => {
            widgetInstances.productWidget = new ProductWidget(parsedWidgetData);
            widgetInstances.productWidget.loadIframe();
        },
        floating_product_widget: () => {
            widgetInstances.sidebarWidget = new SidebarWidget(parsedWidgetData);
            widgetInstances.sidebarWidget.init();
        },
        popup_widget: () => {
            widgetInstances.popupWidget = new PopupWidget(parsedWidgetData);
            widgetInstances.popupWidget.loadIframe();
        },
        order_review_form_widget: () => {
            widgetInstances.orderReviewForm = new OrderReviewForm(parsedWidgetData);
            const widgetData = parsedWidgetData.order_review_form_widget;

            if (widgetData?.is_want_to_show) {
                widgetInstances.orderReviewForm.loadIframe(widgetData.widget_url);
            }
        },
        review_form_widget: () => {
            widgetInstances.reviewForm = new ReviewForm(parsedWidgetData);
        }
    };

    Object.entries(widgetInitializers).forEach(([key, initFn]) => {
        const typedKey = key as keyof WidgetDataStructure;
        if (parsedWidgetData[typedKey]?.widget_status) {
            initFn();
        }
    });

    function getOrCreateOrderReviewForm() {
        if (!widgetInstances.orderReviewForm) {
            widgetInstances.orderReviewForm = new OrderReviewForm(parsedWidgetData);
        }
        return widgetInstances.orderReviewForm;
    }

    function openReviewFormWidget() {
        widgetInstances?.reviewForm?.loadIframe();
    }

    let needToHide = false;

    function wantToHide(){
        if (needToHide && window.innerWidth <= 768) {
            console.log("need to hide");
            widgetInstances.popupWidget?.hideOnMobilScreen();
            return;
        }
        widgetInstances.popupWidget?.loadIframe();
    }

    window.addEventListener("resize",wantToHide);

    window.addEventListener("message", (event) => {
        switch (event.data.type) {
            case CONSTANTS.CLOSE_REVIEW_FORM:
                widgetInstances.reviewForm?.closeReviewForm();
                break;
            case CONSTANTS.CLOSE_FLOATING_PRODUCT:
                widgetInstances.productWidget?.closeFloatingProduct();
                break;
            case CONSTANTS.CLOSE_ORDER_REVIEW_FORM:
                getOrCreateOrderReviewForm().closeOrderReviewForm();
                break;
            case CONSTANTS.OPEN_REVIEW_FORM_WIDGET:
                openReviewFormWidget();
                break;
            case CONSTANTS.CLOSE_POPUP_WIDGET:
                widgetInstances.popupWidget?.closePopupWidget();
                break;
            case CONSTANTS.REVIEW_ANOTHER_ITEM:
                getOrCreateOrderReviewForm().removeExistingContainerAndOpen(event.data.value);
                break;
            case CONSTANTS.YUKO_PREFERENCE_SETTINGS:
                widgetInstances.productWidget?.needToShowProductWidget(event.data.value);
                break;
            case CONSTANTS.POPUP_HIDE_ON_MOBILE:
                needToHide = true;
                widgetInstances.popupWidget?.hideOnMobilScreen();
                break;
            case CONSTANTS.REVIEW_FORM_IFRAME_RESIZE:
                getOrCreateOrderReviewForm().setIframeHeightWidth(event.data.height, event.data.width);
        }
    });
})();