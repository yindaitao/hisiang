require.config({
    //版本号 => 日期
    urlArgs: "bust=" + (new Date()).getTime(),
    paths: {
        ViewModel: "app",
        windows: "/components/windows/windows",
    }
})

require(['ViewModel', 'windows'],
    function (ViewModel, windows) {
        var self = this;
        self.app = new ViewModel();
        ko.applyBindings(self.app);
        self.app.initialize();
    });
