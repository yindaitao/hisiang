define();
var myImageShowViewModel = function (params) {
    var self = this;

    self.modelId = params.element;

    self.myElementId = (typeof self.modelId).toString() === "string" ? self.modelId : self.modelId();

    //绑定字段
    self.myBindField = params.bindField;

    //图片预览
    self.showEvent = function () {
        var fileName = self.myBindField();
        var img = $(this).attr("id");
        var docWidth = document.documentElement.clientWidth;
        var docHeight = document.documentElement.clientHeight;
        var imgobj = new Image();
        imgobj.onload = function (e) {
            var imgWidth = imgobj.width;
            var imgHeigth = imgobj.height;

            var docArea = docWidth * docHeight;
            var imgArea = imgWidth * imgHeigth;

            var ws = imgArea / docArea;
            var scale = 1;
            if (ws * 16.59 < 10) {
                if (ws * 16.59 < 1) {
                    scale = ws * 16.59 * 10;
                }
                if (ws * 16.59 < 0.1) {
                    scale = ws * 16.59 * 200;
                }
            }
            var top = (docHeight / 2) - (imgHeigth / 2);

            img = img + "-show";
            $("body").delegate("#" + img, "click", function () {
                $("#" + img).remove();
            });
            var string = "<div id=\"" + img + "\" style=\"cursor: zoom-out;\">"
                + "<img src=\"" + fileName + "\" "
                + "style=\"z-index: 1600;position: absolute;margin: 0 auto;left: 0;right: 0;top: " + top + "px;opacity: 1;transform: scale(" + scale + ");\">"
                + "<div style=\"z-index: 999;left: 0;top: 0;background-color: black !important;bottom: 0;right: 0;margin: 0 auto;position: absolute;opacity: 0.4;\">"
                + "</div>";
            $(string).appendTo("body");
        };
        imgobj.src = this.src;
    };
};