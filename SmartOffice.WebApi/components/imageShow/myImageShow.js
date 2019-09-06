define();
var myImageShowViewModel = function (params) {
    var self = this;

    self.modelId = params.element;

    self.myElementId = self.modelId();

    //绑定字段
    self.myBindField = params.bindField;

    //图片预览
    self.showEvent = function () {
        var fileName = self.myBindField();
        var img = $(this).attr("id");
        img = img + "-show";
        $("body").delegate("#" + img, "click", function () {
            $("#" + img).remove();
        });
        var string = "<div id=\"" + img + "\" style=\"cursor: zoom-out;\"><img src=\"" + fileName + "\" id=\"MeetingRoomList1-upload-0-img\" class=\"zoomed\" style=\"z-index: 1600;position: absolute;width: 300px;margin: 0 auto;left: 0;right: 0;top: 20%;height: 500px;opacity: 1;\">"
            + "<div style=\"z-index: 999;left: 0;top: 0;background-color: black !important;bottom: 0;right: 0;margin: 0 auto;position: absolute;opacity: 0.4;\">"
            + "</div>";
        $(string).appendTo("body");
    }
}