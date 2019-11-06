define(function () {
    /*
            options:
                url:加载数据的地址。
                type:请求类型；POST；GET；
                isSingle:是否是单选，默认是多选。
                factory:选择窗体返回事件。
                title:标题，默认是”列表“。
    */
    return function PersonalProfile(app, options) {
        var self = this;
        self.myName = "PersonalProfileInfo";
        //模块Id
        self.modelId = options.modelId;

        self.PersonalProfile = {};

        /*-------------------------------------------------------------------------------*/
        self.initialize = function () {
            try {

                //获取我的年假及剩余天数
                {

                }
               

                app.loading(false);
            } catch (e) {
                app.message(e);
            }
        };


        self.closing = function (data, event) {
            var args = {
                modelId: self.modelId,
            };
            app.PersonalProfileClose(args);
        };

    }
});