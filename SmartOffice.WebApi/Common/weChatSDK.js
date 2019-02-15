define(function () {
    var weChatSDK = {};

    //微信加载提示
    weChatSDK.loading = function (flag) {
        if (flag)
            $('#loadingToast').show();
        else
            $('#loadingToast').hide();
    }

    //微信提示框
    weChatSDK.messageDialog = function (message) {
        //判断加载提示
        weChatSDK.loading(false);
        //显示提示框
        if (message.readyState === 4)
            $("#messageDialog #messageContent").html(JSON.stringify(message));
        else if (typeof message === "string")
            $("#messageDialog #messageContent").html(JSON.stringify(message));
        else
            $("#messageDialog #messageContent").html(JSON.stringify(message.message));
        $('#messageDialog').show().on('click', '.weui_btn_dialog', function () {
            $('#messageDialog').off('click').hide();
        });
    }


    //微信提示框
    weChatSDK.confirmDialog = function (message, confrimCallback, cancelCallback) {
        //判断加载提示
        weChatSDK.loading(false);

        $("#confirmDialog #dialog1-content").html(message);

        $('#confirmDialog').show().on('click', '.confirmbutton', function () {
            $('#confirmDialog').off('click').hide();
            confrimCallback();
        });

        $('#confirmDialog').show().on('click', '.cancelbutton', function () {
            $('#confirmDialog').off('click').hide();
            cancelCallback()
        });
    }

    //微信提示成功
    weChatSDK.successfully = function () {
        //判断加载提示
        weChatSDK.loading(false);
        $('#toast').show();
        setTimeout(function () {
            $('#toast').hide();
        }, 2000);
    }

    //微信授权
    weChatSDK.OAuth = function (domain, callback) {
        try {
            var url = location.href.split('#')[0];
            $.ajax({
                url: domain + "/api/WeChat/GetLoginInfo",
                type: "POST",
                async: false,
                dataType: "json",
                contentType: "application/json",
                data: JSON.stringify(url),
            }).done(function (weChat) {
                wx.config({
                    debug: false,
                    appId: weChat.appId,
                    timestamp: weChat.timestamp,
                    nonceStr: weChat.nonceStr,
                    signature: weChat.signature,
                    jsApiList: [
                        'checkJsApi',
                        'onMenuShareTimeline',
                        'onMenuShareAppMessage',
                        'onMenuShareQQ',
                        'onMenuShareWeibo',
                        'onMenuShareQZone',
                        'hideMenuItems',
                        'showMenuItems',
                        'hideAllNonBaseMenuItem',
                        'showAllNonBaseMenuItem',
                        'translateVoice',
                        'startRecord',
                        'stopRecord',
                        'onVoiceRecordEnd',
                        'playVoice',
                        'onVoicePlayEnd',
                        'pauseVoice',
                        'stopVoice',
                        'uploadVoice',
                        'downloadVoice',
                        'chooseImage',
                        'previewImage',
                        'uploadImage',
                        'downloadImage',
                        'getNetworkType',
                        'openLocation',
                        'getLocation',
                        'hideOptionMenu',
                        'showOptionMenu',
                        'closeWindow',
                        'scanQRCode',
                        'chooseWXPay',
                        'openProductSpecificView',
                        'addCard',
                        'chooseCard',
                        'openCard'
                    ]
                });
                //微信授权
                wx.ready(callback);
                //微信授权错误
                wx.error(function (response) {
                    throw response.errMsg;
                });
            }).fail(function (e) {
                throw e;
            });
        }
        catch (e) {
            throw e;
        }
    }

    //微信支付
    var WeChatPay = function (domain, weChatOrder, callBack) {
        $.ajax({
            url: domain + "/api/WeChat/WeChatCreateOrder",
            async: false,
            type: "POST",
            dataType: "json",
            contentType: "application/json",
            data: JSON.stringify(weChatOrder)
        }).done(function (response) {
            if (response.RecordCount == 1) {
                //调用支付页面所必须的参数
                var payRequestObj = {
                    "appId": JSON.parse(response.data).appId,
                    "timeStamp": JSON.parse(response.data).timeStamp,
                    "nonceStr": JSON.parse(response.data).nonceStr,
                    "package": JSON.parse(response.data).package,
                    "signType": JSON.parse(response.data).signType,
                    "paySign": JSON.parse(response.data).paySign,
                };
                //预付订单号
                var orderId = JSON.parse(response.data).orderId;
                //调用支付接口
                WeixinJSBridge.invoke(
                    'getBrandWCPayRequest', payRequestObj,
                    function (res) {
                        // 使用以上方式判断前端返回,微信团队郑重提示：res.err_msg将在用户支付成功后返回    ok，但并不保证它绝对可靠。                 
                        if (res.err_msg === "get_brand_wcpay_request:ok") {
                            callBack(orderId);
                        } else if (res.err_msg === "get_brand_wcpay_request:cancel") {
                            weChatSDK.loading(false);
                        } else {
                            weChatSDK.messageDialog("微信支付失败：" + JSON.stringify(res));
                        }
                    });
            } else {
                weChatSDK.messageDialog("生成微信预付订单失败：" + JSON.stringify(response));
            }
        }).fail(function (e) {
            throw e;
        });
    }

    //微信支付接口
    weChatSDK.Pay = function (domain, payRequest, callBack) {
        if (typeof (WeixinJSBridge) == "undefined") {
            if (document.addEventListener) {
                document.addEventListener('WeixinJSBridgeReady', WeChatPay, false);
            } else if (document.attachEvent) {
                document.attachEvent('WeixinJSBridgeReady', WeChatPay);
                document.attachEvent('onWeixinJSBridgeReady', WeChatPay);
            }
        } else {
            WeChatPay(domain, payRequest, callBack);
        }
    }


    return weChatSDK;
});