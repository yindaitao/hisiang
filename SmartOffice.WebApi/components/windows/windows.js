define(function () {
    return function ($) {
        // viewform CLASS DEFINITION

        var viewform = function (element, options) {
            this.options = options;
            this.$element = $(element);
            this.$backdrop = this.isShown = null;

            if (this.options.remote) this.$element.load(this.options.remote);
            /*窗体拖拽及层叠*/
            this.$element.on("mousedown.viewform-header", ".viewform-header", $.proxy(function (e) { this.dragOn(e); }, this));
            this.$element.on('mouseup.viewform-header', ".viewform-header", $.proxy(function (e) { this.dragOff(e.currentTarget); }, this));
            $(document).on('mousedown.viewform', '.viewform', $.proxy(function (e) { this.emerge(e.currentTarget); }, this));

        }

        viewform.DEFAULTS = {
            backdrop: true
            , keyboard: true
            , show: true
        }

        //viewform.prototype.toggle = function (_relatedTarget) {
        //    return this[!this.isShown ? 'show' : 'hide'](_relatedTarget)
        //}

        viewform.prototype.show = function (_relatedTarget) {
            var that = this
            var e = $.Event('show.bs.viewform', { relatedTarget: _relatedTarget })

            this.$element.trigger(e)

            if (this.isShown || e.isDefaultPrevented()) return

            this.isShown = true

            //this.escape()

            //Vincent.yin 2015-08-16
            //this.$element.on('click.dismiss.viewform', '[data-dismiss="viewform"]', $.proxy(this.hide, this))

            this.backdrop(function () {
                var transition = $.support.transition && that.$element.hasClass('fade')

                if (!that.$element.parent().length) {
                    that.$element.appendTo(document.body) // don't move modals dom position
                }

                that.$element.show()

                if (transition) {
                    that.$element[0].offsetWidth // force reflow
                }

                that.$element
                    .addClass('in')
                    .attr('aria-hidden', false)

                //that.enforceFocus()

                var e = $.Event('shown.bs.viewform', { relatedTarget: _relatedTarget })

                transition ?
                    that.$element.find('.viewform-dialog') // wait for viewform to slide in
                        .one($.support.transition.end, function () {
                            that.$element.focus().trigger(e)
                        })
                        .emulateTransitionEnd(300) :
                    that.$element.focus().trigger(e)
            })
            //that.removeBackdrop()


        }

        //viewform.prototype.hide = function (e) {
        //    if (e) e.preventDefault()

        //    e = $.Event('hide.bs.viewform')

        //    this.$element.trigger(e)

        //    if (!this.isShown || e.isDefaultPrevented()) return

        //    this.isShown = false

        //    this.escape()

        //    $(document).off('focusin.bs.viewform')

        //    this.$element
        //        .removeClass('in')
        //        .attr('aria-hidden', true)
        //        .off('click.dismiss.viewform')

        //    $.support.transition && this.$element.hasClass('fade') ?
        //        this.$element
        //            .one($.support.transition.end, $.proxy(this.hideModal, this))
        //            .emulateTransitionEnd(300) :
        //        this.hideModal()
        //}

        //viewform.prototype.enforceFocus = function () {
        //    $(document)
        //        .off('focusin.bs.viewform') // guard against infinite focus loop
        //        .on('focusin.bs.viewform', $.proxy(function (e) {
        //            if (this.$element === undefined) {
        //                e.target.focus();
        //            } else if (this.$element[0] !== e.target && !this.$element.has(e.target).length) {
        //                this.$element.focus();
        //            } else {
        //                e.target.focus();
        //            }
        //        }, this))
        //}

        //viewform.prototype.escape = function () {
        //    if (this.isShown && this.options.keyboard) {
        //        this.$element.on('keyup.dismiss.bs.viewform', $.proxy(function (e) {
        //            e.which === 27 && this.hide()
        //        }, this))
        //    } else if (!this.isShown) {
        //        this.$element.off('keyup.dismiss.bs.viewform')
        //    }
        //}

        //viewform.prototype.hideModal = function () {
        //    var that = this
        //    this.$element.hide()
        //    this.backdrop(function () {
        //        that.removeBackdrop()
        //        that.$element.trigger('hidden.bs.viewform')
        //    })
        //}

        viewform.prototype.removeBackdrop = function () {
            this.$backdrop && this.$backdrop.remove()
            this.$backdrop = null
        }

        viewform.prototype.backdrop = function (callback) {
            var that = this
            var animate = this.$element.hasClass('fade') ? 'fade' : ''

            if (this.isShown && this.options.backdrop) {
                var doAnimate = $.support.transition && animate

                this.$backdrop = $('<div class="viewform-backdrop ' + animate + '" />')
                    .appendTo(this.$element.parent());

                var zindex = this.$element.parent().find("div.viewform.fade").css("z-index");
                this.$element.parent().find(".viewform-backdrop").css({ "z-index": zindex });
                this.$element.parent().find("div.viewform.fade").css({ "z-index": new Number(zindex) + 1 });

                this.$element.on('click.dismiss.viewform', $.proxy(function (e) {
                    if (e.target !== e.currentTarget) return
                    this.options.backdrop === 'static'
                        ? this.$element[0].focus.call(this.$element[0])
                        : this.hide.call(this)
                }, this))

                if (doAnimate) this.$backdrop[0].offsetWidth // force reflow

                this.$backdrop.addClass('in')

                if (!callback) return

                doAnimate ?
                    this.$backdrop
                        .one($.support.transition.end, callback)
                        .emulateTransitionEnd(150) :
                    callback()

            } else if (!this.isShown && this.$backdrop) {
                this.$backdrop.removeClass('in')

                $.support.transition && this.$element.hasClass('fade') ?
                    this.$backdrop
                        .one($.support.transition.end, callback)
                        .emulateTransitionEnd(150) :
                    callback()

            } else if (callback) {
                callback()
            }
        }

        viewform.flag = false;
        /*开始拖动*/
        viewform.prototype.dragOn = function (e) {
            viewform.flag = true;
            var offX = e.pageX - $(e.currentTarget).offset().left;
            var offY = e.pageY - $(e.currentTarget).offset().top;
            //console.log("offx:" + offX);
            //console.log("offY:" + offX);
            var theViewform = $(e.currentTarget).parents(".viewform");

            $(document).bind("mousemove.viewform", function (ev) {
                if (viewform.flag) {
                    var _x = ev.pageX - offX;//获得X轴方向移动的值
                    var _y = ev.pageY - offY;//获得Y轴方向移动的值
                    //console.log("_x:" + _x);
                    //console.log("_y:" + _y);
                    /*最高至header*/
                    if ($(".viewform-backdrop").length > 0) {
                        if (_y <= $(".viewform-backdrop fade in").innerHeight()) {
                            _y = $(".viewform-backdrop fade in").innerHeight();
                        }
                    } else {
                        if (_y >= $("body").innerHeight()) {
                            _y = $("body").innerHeight();
                        } else if (_y <= 35) {
                            _y = 35;
                        }
                    }

                    theViewform.css("left", _x + "px");
                    theViewform.css("top", _y + "px");
                }
            })
        }

        /*停止拖动*/
        viewform.prototype.dragOff = function (e) {
            document.onmouseup = function () {
                viewform.flag = false;
            };
            $(document).unbind("mousemove.viewform");
            $(document).mousemove = null;
        }

        /*点击浮出*/
        viewform.prototype.emerge = function (e) {
            var zindexCurrent = $(e).css("z-index");
            var zindexs = new Array();
            $("div.viewform.fade.in").each(function () {
                zindexs.push($(this).css("z-index"));
            })
            zindexs.sort();
            if (zindexCurrent < zindexs[zindexs.length - 1]) {
                var newzindex = new Number(zindexs[zindexs.length - 1]) + 1;
                $(e).css("z-index", newzindex);
                app.currentView(e.id);
            }
        }

        // viewform PLUGIN DEFINITION
        // =======================

        //var old = $.fn.viewform

        $.fn.viewform = function (option, _relatedTarget) {
            return this.each(function () {
                var $this = $(this);
                var data = $this.data('bs.viewform');//获取标签的data数据
                var options = $.extend({}, viewform.DEFAULTS, $this.data(), typeof option === 'object' && option);

                //如何标签的数据不存在，则向标签添加数据
                if (!data) {
                    $this.data('bs.viewform', (data = new viewform(this, options)));
                }
                if (typeof option === 'string') {
                    data[option](_relatedTarget);
                }
                else if (options.show) {
                    var zindexs = new Array();
                    var zindex = 100;
                    var top = 60;
                    var left = $(".page-sidebar").width() + 20;//  40;
                    //var left = $(".page-sidebar").width() + 600;//  40;
                    $("div.viewform.fade.in").each(function () {
                        zindexs.push({ "zindex": $(this).css("z-index"), "top": $(this).position().top, "left": $(this).position().left });
                    })

                    zindexs.sort(function (a, b) {
                        return b.zindex - a.zindex;
                    });
                    if (zindexs.length > 0) {
                        zindex = new Number(zindexs[0].zindex) + 1;
                        //top = zindexs[0].top + 15;
                        left = zindexs[0].left + 20;
                    }
                    //窗体css,位置和层级
                    var windowCss = { "z-index": zindex };
                    if (options.backdrop === "static") {
                        var centerLeft = ($(document.body).width() - $this.width()) / 2;
                        var centerTop = $(document.body).height() * 0.2;

                        windowCss = Object.assign(windowCss, { "top": centerTop, "left": centerLeft });
                    } else {
                        if (option.position) {
                            windowCss = Object.assign(windowCss, { "top": option.position.top, "left": option.position.left });

                        } else {
                            windowCss = Object.assign(windowCss, { "top": top, "left": left });
                        }
                    }
                    $this.css(windowCss);
                    data.show(_relatedTarget);
                }
            })
        }

        $.fn.viewform.Constructor = viewform


        //// viewform NO CONFLICT
        //// =================

        //$.fn.viewform.noConflict = function () {
        //    $.fn.viewform = old
        //    return this
        //}


        // viewform DATA-API
        // ==============

        $(document).on('click.bs.viewform.data-api', '[data-toggle="viewform"]', function (e) {
            var $this = $(this)
            var href = $this.attr('href')
            var $target = $($this.attr('data-target') || (href && href.replace(/.*(?=#[^\s]+$)/, ''))) //strip for ie7
            var option = $target.data('viewform') ? 'toggle' : $.extend({ remote: !/#/.test(href) && href }, $target.data(), $this.data())

            e.preventDefault()

            $target
                .viewform(option, this)
            //.one('hide', function () {
            //    $this.is(':visible') && $this.focus()
            //})
        })

        //$(document)
        //  .on('show.bs.viewform', '.viewform', function () { $(document.body).addClass('viewform-open') })
        //  .on('hidden.bs.viewform', '.viewform', function () { $(document.body).removeClass('viewform-open') })

    }(window.jQuery);
});
