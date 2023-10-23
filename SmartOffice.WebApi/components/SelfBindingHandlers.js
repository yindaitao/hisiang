define([
    '/Common/Common.js',
    'components/fileUpload/myUpload',
    'components/buttonFile/myButtonFile',
    'components/richEditor/myRichEditor',
    'components/inputDateBox/myinputDateBox',
    'components/inputCheckBox/myinputCheckBox',
    //'components/zTreeSelect/zTreeSelect',
    'components/inputSelectBox/myinputSelectBox',
    'components/inputSelectBoxText/inputSelectBoxText',
    'components/listFromToolbar/mylistFromToolbar',
    'components/simpleFromToolbar/mySimpleFromToolbar',
    'components/imageShow/myImageShow',
    'components/imageShow/myFileUri',
    'components/image/myImage'
],
    function () {

        //复选框
        ko.bindingHandlers.nullableChecked = {
            //init: function (element, valueAccessor) {
            //    ko.bindingHandlers.checked.init(element, valueAccessor);
            //},
            update: function (element, valueAccessor) {
                var value = ko.utils.unwrapObservable(valueAccessor());
                if (value)
                    element.indeterminate = true;
                else
                    element.indeterminate = false;
                //ko.bindingHandlers.checked.update(element, valueAccessor);
            }
        };

        //div下的控件都不可使用
        ko.bindingHandlers.allDisable = {
            init: function (element, valueAccessor, allBindings, viewModel, bindingContext) {
                //保留元素的初始状态
                $(element).find("input:disabled").addClass("NoAuthorziation");
                $(element).find("button:disabled").addClass("NoAuthorziation");
                $(element).find("select:disabled").addClass("NoAuthorziation");
                $(element).find("textarea:disabled").addClass("NoAuthorziation");
            },
            update: function (element, valueAccessor, allBindings, viewModel, bindingContext) {
                var value = ko.unwrap(valueAccessor());
                if (value) {
                    //$(element).find("my-inputdatebox:not([class*='NoAuthorziation'])").attr("disabled", true);
                    //$(element).find("my-inputcheckbox:not([class*='NoAuthorziation'])").attr("disabled", true);
                    //var attr = $(element).find("my-inputselectbox:not([class*='NoAuthorziation'])").attr("params");
                    //attr = attr + ",enable:true"
                    //$(element).find("my-inputselectbox:not([class*='NoAuthorziation'])").attr("params", attr);

                    $(element).find("button:not([class*='NoAuthorziation'])").attr("disabled", true);
                    $(element).find("textarea:not([class*='NoAuthorziation'])").attr("disabled", true);
                    $(element).find("input:not([class*='NoAuthorziation'])").attr("disabled", true);
                    $(element).find("select:not([class*='NoAuthorziation'])").attr("disabled", true);

                    if ($(element).find("div[class*='MagicBox-GridView']").hasClass("NoAuthorziation") === false)
                        $(element).find("div[class*='MagicBox-GridView']").addClass("MagicBoxDisabled");

                }
                else {
                    $(element).find("button:not([class*='NoAuthorziation'])").attr("disabled", false);
                    $(element).find("textarea:not([class*='NoAuthorziation'])").attr("disabled", false);
                    $(element).find("input:not([class*='NoAuthorziation'])").attr("disabled", false);
                    $(element).find("select:not([class*='NoAuthorziation'])").attr("disabled", false);

                    if ($(element).find("div[class*='MagicBox-GridView']").hasClass("NoAuthorziation") === false)
                        $(element).find("div[class*='MagicBox-GridView']").removeClass("MagicBoxDisabled");
                }
            }
        };

        //日期绑定值
        ko.bindingHandlers.dateTimePicker = {
            init: function (element, valueAccessor, allBindingsAccessor) {
                //debugger
                //initialize datepicker with some optional options
                var options = allBindingsAccessor().dateTimePickerOptions || {};
                $(element).datetimepicker(options);

                //when a user changes the date, update the view model
                ko.utils.registerEventHandler(element, "dp.change", function (event) {
                    var value = valueAccessor();
                    //debugger
                    if (ko.isObservable(value)) {
                        if (event.date !== null && event.date instanceof Date) {
                            value(event.date.toDate());
                        } else {
                            if (typeof event.date === "boolean") {
                                value(null);
                            } else {
                                value(event.date.format("YYYY-MM-DD"));
                            }
                        }
                    }
                });

                $(element).datetimepicker(options).on("dp.error", function (ev) {
                    var observable = valueAccessor();
                    console.log(ev.date.toString()); // only for debug.
                    observable("");
                });

                ko.utils.domNodeDisposal.addDisposeCallback(element, function () {
                    var picker = $(element).data("DateTimePicker");
                    if (picker) {
                        picker.destroy();
                    }
                });
            },
            update: function (element, valueAccessor, allBindings, viewModel, bindingContext) {

                //debugger
                var picker = $(element).data("DateTimePicker");
                //when the view model is updated, update the widget
                if (picker) {
                    var koDate = ko.utils.unwrapObservable(valueAccessor());

                    if (koDate) {
                        picker.date(koDate);
                    }
                }
            }
        };

        /*
        * 控制数据的小数点位数
        */
        ko.extenders.numeric = function (target, precision) {
            //create a writable computed observable to intercept writes to our observable
            var result = ko.pureComputed({
                read: target,  //always return the original observables value
                write: function (newValue) {
                    var current = target(),
                        roundingMultiplier = Math.pow(10, precision),
                        newValueAsNum = isNaN(newValue) ? 0 : +newValue,
                        valueToWrite = Math.round(newValueAsNum * roundingMultiplier) / roundingMultiplier;

                    //only write if it changed
                    if (valueToWrite !== current) {
                        target(valueToWrite);
                    } else {
                        //if the rounded value is the same, but a different value was written, force a notification for the current field
                        if (newValue !== current) {
                            target.notifySubscribers(valueToWrite);
                        }
                    }
                }
            }).extend({ notify: 'always' });

            //initialize with current value to make sure it is rounded appropriately
            result(target());

            //return the new computed observable
            return result;
        };

        //注册输入选择框
        ko.components.register('my-inputselectbox', {
            viewModel: myInputSelectBoxViewModel,
            template: Common.Utilities.getHtmlString("components/inputSelectBox/myInputSelectBox.html")
        });

        //注册输入选择框
        ko.components.register('my-inputselectboxtext', {
            viewModel: myInputSelectBoxViewModel,
            template: Common.Utilities.getHtmlString("components/inputSelectBoxText/inputSelectBoxText.html")
        });

        //注册日期选择框
        ko.components.register('my-inputdatebox', {
            viewModel: myInputDateBoxViewModel,
            template: Common.Utilities.getHtmlString("components/inputDateBox/myInputDateBox.html")
        });

        //注册复选框
        ko.components.register('my-inputcheckbox', {
            viewModel: myInputCheckBoxViewModel,
            template: Common.Utilities.getHtmlString("components/inputCheckBox/myInputCheckBox.html")
        });

        //注册zTree
        //ko.components.register('my-ztreeselect', {
        //    viewModel: myzTreeSelectViewModel,
        //    template: Common.Utilities.getHtmlString("components/zTreeSelect/zTreeSelect.html")
        //});

        //注册列表工具条 @组件不能使用大写字母，他娘的@
        ko.components.register('my-listfromtoolbar', {
            viewModel: myListFromToolbarViewModel,
            template: Common.Utilities.getHtmlString("components/listFromToolbar/mylistFromToolbar.html")
        });

        //注册简单窗体工具条 @组件不能使用大写字母，他娘的@
        ko.components.register('my-simplefromtoolbar', {
            viewModel: mySimpleFromToolbarViewModel,
            template: Common.Utilities.getHtmlString("components/simpleFromToolbar/mySimpleFromToolbar.html")
        });

        //注册上传组件
        ko.components.register('my-upload', {
            viewModel: myFileUploadViewModel,
            template: Common.Utilities.getHtmlString("components/fileUpload/myUpload.html")
        });

        //选择文件按钮
        ko.components.register('my-buttonfile', {
            viewModel: myButtonFileViewModel,
            template: Common.Utilities.getHtmlString("components/buttonFile/myButtonFile.html")
        });

        //注册富文本组件
        ko.components.register('my-richeditor', {
            viewModel: {
                createViewModel: function (params, componentInfo) {

                    var editor = new window.wangEditor("#" + componentInfo.element.id);

                    // 隐藏“网络图片”tab
                    editor.customConfig.showLinkImg = false;
                    //editor.customConfig.uploadImgShowBase64 = true;  // 使用 base64 保存图片
                    // 配置服务器端地址
                    editor.customConfig.uploadImgServer = 'api/Upload/PostWangImage';

                    var flag = true;
                    editor.customConfig.onchange = function (html) {
                        if (flag) {
                            flag = false;
                            params.bindText(html);
                            flag = true;
                        }
                    };

                    editor.create();

                    if (params.height) $("#" + componentInfo.element.id + " .w-e-text-container").css("height", params.height);

                    ko.computed({
                        read: function () {
                            if (Common.Utilities.isEmpty(params.bindText()) === false) {
                                editor.txt.html(params.bindText());

                            }
                        },
                        disposeWhen: function () {
                            if (Common.Utilities.isEmpty(params.bindText()) === false) {
                                editor.txt.html(params.bindText());
                                return true;
                            } else {
                                return false;
                            }
                        }
                    });
                    // - 'params' is an object whose key/value pairs are the parameters
                    //   passed from the component binding or custom element
                    // - 'componentInfo.element' is the element the component is being
                    //   injected into. When createViewModel is called, the template has
                    //   already been injected into this element, but isn't yet bound.
                    // - 'componentInfo.templateNodes' is an array containing any DOM
                    //   nodes that have been supplied to the component. See below.
                    //debugger
                    // Return the desired view model instance, e.g.:
                    return new myRichEditorViewModel(params);
                }
            },
            template: Common.Utilities.getHtmlString("components/richEditor/myRichEditor.html")
        });

        //图片预览
        ko.components.register('my-imageshow', {
            viewModel: myImageShowViewModel,
            template: Common.Utilities.getHtmlString("components/imageShow/myImageShow.html")
        });

        //图片操作控件
        ko.components.register('my-image', {
            viewModel: myImageViewModel,
            template: Common.Utilities.getHtmlString("components/image/myImage.html")
        });

        //文件连接控件
        ko.components.register('my-fileuri', {
            viewModel: myFileUriViewModel,
            template: Common.Utilities.getHtmlString("components/imageShow/myFileUri.html")
        });

    });