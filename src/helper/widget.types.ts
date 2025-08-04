export default interface WidgetDataStructure {
    store_info: string;
    customer_id: number | null;
    product_id: number | null;
    current_page: string | null;
    order_uuid: string | null;
    product_widget: {
        widget_url: string;
        widget_status: boolean;
    };
    review_form_widget: {
        widget_url: string;
        widget_status: boolean;
    };
    order_review_form_widget: {
        widget_url: string;
        widget_status: boolean;
        is_want_to_show: boolean;
    };
    popup_widget: {
        widget_url: string;
        widget_status: boolean;
    };
    floating_product_widget: {
        widget_url: string;
        widget_status: boolean;
    };
}