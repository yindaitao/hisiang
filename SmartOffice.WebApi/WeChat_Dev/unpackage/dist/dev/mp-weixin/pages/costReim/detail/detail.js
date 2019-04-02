(global["webpackJsonp"] = global["webpackJsonp"] || []).push([["pages/costReim/detail/detail"],{

/***/ "../../../../../../../../MagicWork/OAUniApp/SmartOffice/main.js?{\"page\":\"pages%2FcostReim%2Fdetail%2Fdetail\"}":
/*!***********************************************************************************************!*\
  !*** C:/MagicWork/OAUniApp/SmartOffice/main.js?{"page":"pages%2FcostReim%2Fdetail%2Fdetail"} ***!
  \***********************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
__webpack_require__(/*! uni-pages */ "../../../../../../../../MagicWork/OAUniApp/SmartOffice/pages.json");
var _mpvuePageFactory = _interopRequireDefault(__webpack_require__(/*! mpvue-page-factory */ "./node_modules/@dcloudio/vue-cli-plugin-uni/packages/mpvue-page-factory/index.js"));
var _detail = _interopRequireDefault(__webpack_require__(/*! ./pages/costReim/detail/detail.vue */ "../../../../../../../../MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue"));function _interopRequireDefault(obj) {return obj && obj.__esModule ? obj : { default: obj };}
Page((0, _mpvuePageFactory.default)(_detail.default));

/***/ }),

/***/ "../../../../../../../../MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue":
/*!**************************************************************************!*\
  !*** C:/MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue ***!
  \**************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _detail_vue_vue_type_template_id_1ed025d4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./detail.vue?vue&type=template&id=1ed025d4& */ "../../../../../../../../MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=template&id=1ed025d4&");
/* harmony import */ var _detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./detail.vue?vue&type=script&lang=js& */ "../../../../../../../../MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=script&lang=js&");
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__[key]; }) }(__WEBPACK_IMPORT_KEY__));
/* harmony import */ var _Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../../../../Users/Administrator/Documents/Dev Tools/HBuilderX.1.6.2.20190220.full/HBuilderX/plugins/uniapp-cli/node_modules/vue-loader/lib/runtime/componentNormalizer.js */ "./node_modules/vue-loader/lib/runtime/componentNormalizer.js");





/* normalize component */

var component = Object(_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_runtime_componentNormalizer_js__WEBPACK_IMPORTED_MODULE_2__["default"])(
  _detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_1__["default"],
  _detail_vue_vue_type_template_id_1ed025d4___WEBPACK_IMPORTED_MODULE_0__["render"],
  _detail_vue_vue_type_template_id_1ed025d4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"],
  false,
  null,
  null,
  null
  
)

/* hot reload */
if (false) { var api; }
component.options.__file = "MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue"
/* harmony default export */ __webpack_exports__["default"] = (component.exports);

/***/ }),

/***/ "../../../../../../../../MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=script&lang=js&":
/*!***************************************************************************************************!*\
  !*** C:/MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=script&lang=js& ***!
  \***************************************************************************************************/
/*! no static exports found */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_18_0_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Users/Administrator/Documents/Dev Tools/HBuilderX.1.6.2.20190220.full/HBuilderX/plugins/uniapp-cli/node_modules/babel-loader/lib!../../../../../../Users/Administrator/Documents/Dev Tools/HBuilderX.1.6.2.20190220.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!../../../../../../Users/Administrator/Documents/Dev Tools/HBuilderX.1.6.2.20190220.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--18-0!../../../../../../Users/Administrator/Documents/Dev Tools/HBuilderX.1.6.2.20190220.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!../../../../../../Users/Administrator/Documents/Dev Tools/HBuilderX.1.6.2.20190220.full/HBuilderX/plugins/uniapp-cli/node_modules/vue-loader/lib??vue-loader-options!./detail.vue?vue&type=script&lang=js& */ "./node_modules/babel-loader/lib/index.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader/index.js?!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader/index.js?!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/vue-loader/lib/index.js?!../../../../../../../../MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=script&lang=js&");
/* harmony import */ var _Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_18_0_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default = /*#__PURE__*/__webpack_require__.n(_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_18_0_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__);
/* harmony reexport (unknown) */ for(var __WEBPACK_IMPORT_KEY__ in _Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_18_0_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__) if(__WEBPACK_IMPORT_KEY__ !== 'default') (function(key) { __webpack_require__.d(__webpack_exports__, key, function() { return _Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_18_0_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0__[key]; }) }(__WEBPACK_IMPORT_KEY__));
 /* harmony default export */ __webpack_exports__["default"] = (_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_babel_loader_lib_index_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_12_1_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_18_0_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_script_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_script_lang_js___WEBPACK_IMPORTED_MODULE_0___default.a); 

/***/ }),

/***/ "../../../../../../../../MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=template&id=1ed025d4&":
/*!*********************************************************************************************************!*\
  !*** C:/MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=template&id=1ed025d4& ***!
  \*********************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_template_id_1ed025d4___WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! -!../../../../../../Users/Administrator/Documents/Dev Tools/HBuilderX.1.6.2.20190220.full/HBuilderX/plugins/uniapp-cli/node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!../../../../../../Users/Administrator/Documents/Dev Tools/HBuilderX.1.6.2.20190220.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!../../../../../../Users/Administrator/Documents/Dev Tools/HBuilderX.1.6.2.20190220.full/HBuilderX/plugins/uniapp-cli/node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!../../../../../../Users/Administrator/Documents/Dev Tools/HBuilderX.1.6.2.20190220.full/HBuilderX/plugins/uniapp-cli/node_modules/vue-loader/lib??vue-loader-options!./detail.vue?vue&type=template&id=1ed025d4& */ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader/index.js?!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/vue-loader/lib/index.js?!../../../../../../../../MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=template&id=1ed025d4&");
/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "render", function() { return _Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_template_id_1ed025d4___WEBPACK_IMPORTED_MODULE_0__["render"]; });

/* harmony reexport (safe) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return _Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_loaders_templateLoader_js_vue_loader_options_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_vue_cli_plugin_uni_packages_webpack_preprocess_loader_index_js_ref_17_0_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_dcloudio_webpack_uni_mp_loader_lib_template_js_Users_Administrator_Documents_Dev_Tools_HBuilderX_1_6_2_20190220_full_HBuilderX_plugins_uniapp_cli_node_modules_vue_loader_lib_index_js_vue_loader_options_detail_vue_vue_type_template_id_1ed025d4___WEBPACK_IMPORTED_MODULE_0__["staticRenderFns"]; });



/***/ }),

/***/ "./node_modules/babel-loader/lib/index.js!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader/index.js?!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader/index.js?!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/vue-loader/lib/index.js?!../../../../../../../../MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=script&lang=js&":
/*!**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/babel-loader/lib!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--12-1!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--18-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/script.js!./node_modules/vue-loader/lib??vue-loader-options!C:/MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=script&lang=js& ***!
  \**************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! no static exports found */
/***/ (function(module, exports, __webpack_require__) {

"use strict";
/* WEBPACK VAR INJECTION */(function(uni) {Object.defineProperty(exports, "__esModule", { value: true });exports.default = void 0;var _default =























































































































































{
  data: function data() {
    return {
      isCard: true,
      scroll: 0,
      NumArray: ['一', '二', '三', '四', '五', '六', '七', '八', '九', '十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十'],
      numList: [{
        name: '费用报销' },
      {
        name: '部门经理审核' },
      {
        name: '经理审核' },
      {
        name: '总经理审核' }],

      num: 1,
      itemData: {},
      pageIndex: 0,
      entitys: [] };

  },
  methods: {
    deleteItem: function deleteItem() {
      var item = this.entitys[0];
      item.UIStatus = "Delete";
      item.ReimbursementLines.forEach(function (_item) {
        _item.UIStatus = "Delete";
      });
      var _this = this;
      uni.showModal({
        title: '操作提示',
        content: '确定删除选中项?',
        success: function success(res) {
          if (res.confirm) {
            console.log(item);
            console.log('开始删除');
            _this.$mbservices.Request(_this.$webapi.submitCostForm, 'POST', item, function (succ) {
              console.log(succ);
              if (succ.statusCode === 200) {
                var cache = [];
              }
            }, function (err) {
              console.log(err);
            });
          }
        } });

    },
    getDetailData: function getDetailData() {
      this.pageIndex = parseInt(this.pageIndex) + 1;
      var ajaxJSON = {
        pageIndex: this.pageIndex,
        rowsPerPage: '10',
        type: "Initialize",
        Parameter: {
          LoadChildren: 'Load',
          Conditions: [{
            FieldName: "CreatorId",
            Operation: "EQUAL",
            ConditionValue: parseInt(uni.getStorageSync('JSUserInfo').UserId),
            Relationship: "AND" },
          {
            FieldName: "DocEntry",
            Operation: "EQUAL",
            ConditionValue: parseInt(this.itemData.DocEntry),
            Relationship: "AND" },
          {
            FieldName: "DocNum",
            Operation: "EQUAL",
            ConditionValue: this.itemData.DocNum,
            Relationship: "AND" }] } };



      uni.showLoading({
        title: '拼命加载中...' });

      var _this = this;
      this.$mbservices.Request(this.$webapi.getReimList, 'POST', ajaxJSON, function (ret) {
        if (!ret.data.data) {
          _this.dataList = [];
          uni.showToast({
            title: '查无数据' });

          return false;
        }
        setTimeout(function () {
          ret.data.data.forEach(function (item) {
            if (item.ApproveStatus === 'Pending') {
              item.AApproveStatus = "待审核";
            }
            if (item.ApproveStatus === 'Approved') {
              item.AApproveStatus = "已批准";
            }
            if (item.ApproveStatus === 'Rejected') {
              item.AApproveStatus = "已拒绝";
            }
            item.Amount = parseFloat(item.Amount).toFixed(2);
            _this.entitys.push(item);
          });
          console.log('看详细数据');
          console.log(_this.entitys);

          uni.hideLoading();
        }, 1000);
      }, function (ret) {
        uni.showToast({
          title: ret.errMsg,
          icon: 'none',
          success: function success() {
            setTimeout(function () {
              uni.navigateBack();
            }, 1000);
          } });

      });

    } },

  onLoad: function onLoad(e) {
    console.log(e);
    this.itemData = JSON.parse(e.data);
    this.getDetailData();
  } };exports.default = _default;
/* WEBPACK VAR INJECTION */}.call(this, __webpack_require__(/*! ./node_modules/@dcloudio/uni-mp-weixin/dist/index.js */ "./node_modules/@dcloudio/uni-mp-weixin/dist/index.js")["default"]))

/***/ }),

/***/ "./node_modules/vue-loader/lib/loaders/templateLoader.js?!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader/index.js?!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/vue-loader/lib/index.js?!../../../../../../../../MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=template&id=1ed025d4&":
/*!************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************!*\
  !*** ./node_modules/vue-loader/lib/loaders/templateLoader.js??vue-loader-options!./node_modules/@dcloudio/vue-cli-plugin-uni/packages/webpack-preprocess-loader??ref--17-0!./node_modules/@dcloudio/webpack-uni-mp-loader/lib/template.js!./node_modules/vue-loader/lib??vue-loader-options!C:/MagicWork/OAUniApp/SmartOffice/pages/costReim/detail/detail.vue?vue&type=template&id=1ed025d4& ***!
  \************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************************/
/*! exports provided: render, staticRenderFns */
/***/ (function(module, __webpack_exports__, __webpack_require__) {

"use strict";
__webpack_require__.r(__webpack_exports__);
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "render", function() { return render; });
/* harmony export (binding) */ __webpack_require__.d(__webpack_exports__, "staticRenderFns", function() { return staticRenderFns; });
var render = function() {
  var _vm = this
  var _h = _vm.$createElement
  var _c = _vm._self._c || _h
  return _c(
    "view",
    [
      _c(
        "custom",
        { attrs: { bgColor: "bg-gradual-pink", mpcomid: "16487957-0" } },
        [_vm._v("费用报销明细")]
      ),
      _c("view", { staticClass: "cu-bar bg-white solid-bottom margin-top" }, [
        _vm._m(0),
        _c(
          "view",
          { staticClass: "action" },
          [
            _c(
              "button",
              {
                staticClass: "cu-btn bg-green shadow",
                attrs: { eventid: "16487957-0" },
                on: { tap: _vm.deleteItem }
              },
              [_vm._v("删除")]
            )
          ],
          1
        )
      ]),
      _c("view", { staticClass: "bg-white padding" }, [
        _c(
          "view",
          { staticClass: "cu-steps" },
          _vm._l(_vm.numList, function(item, index) {
            return _c(
              "view",
              {
                key: index,
                staticClass: "cu-item",
                class: index > _vm.num ? "" : "text-blue"
              },
              [
                _c("text", {
                  staticClass: "num",
                  class: index == 2 ? "err" : "",
                  attrs: { "data-index": index + 1 }
                }),
                _vm._v(_vm._s(item.name))
              ]
            )
          })
        )
      ]),
      _c("view", { staticClass: "cu-bar bg-white solid-bottom margin-top" }, [
        _vm._m(1),
        _c("view", { staticClass: "action" }, [
          _vm._v("总金额："),
          _c("view", { staticClass: "cu-tag round bg-olive light" }, [
            _vm._v(_vm._s(_vm.entitys[0].Amount))
          ])
        ])
      ]),
      _vm._l(_vm.entitys[0].ReimbursementLines, function(item, index1) {
        return _c(
          "view",
          {
            key: index1,
            staticClass: "cu-card dynamic margin-top",
            class: _vm.isCard ? "no-card" : ""
          },
          [
            _c("view", { staticClass: "cu-item shadow" }, [
              _c("view", { staticStyle: { position: "relative" } }, [
                _c(
                  "view",
                  {
                    staticClass: "cu-tag bg-blue",
                    staticStyle: {
                      position: "absolute",
                      top: "10px",
                      right: "10px"
                    }
                  },
                  [_vm._v("费用报销明细(" + _vm._s(_vm.NumArray[index1]) + ")")]
                ),
                _c("view", { staticClass: "content padding-tb-sm" }, [
                  _c("view", [
                    _c("text", {
                      staticClass: "icon-list text-blue margin-right-xs"
                    }),
                    _vm._v(_vm._s(item.ReimbursementTypeName) + " 报销")
                  ]),
                  _c("view", { staticClass: "text-gray text-sm" }, [
                    _c("text", {
                      staticClass: "icon-timefill margin-right-xs"
                    }),
                    _vm._v(_vm._s(item.DocDate))
                  ]),
                  _c("view", { staticClass: "text-gray text-sm" }, [
                    _c("text", { staticClass: "icon-coin margin-right-xs" }),
                    _vm._v("备注：" + _vm._s(item.Remarks))
                  ])
                ])
              ]),
              _c(
                "view",
                {
                  staticClass: "grid flex-sub padding-lr",
                  class: _vm.isCard ? "col-3 grid-square" : "col-1"
                },
                _vm._l(_vm.isCard ? 3 : 1, function(item, index) {
                  return _c("view", {
                    key: index,
                    staticClass: "bg-img",
                    class: _vm.isCard ? "" : "only-img",
                    staticStyle: {
                      "background-image":
                        "url('http://192.168.0.109:8080/Images/timg.jpg')"
                    }
                  })
                })
              ),
              _c(
                "view",
                { staticClass: "text-gray text-sm text-right padding" },
                [
                  _c("view", { staticClass: "cu-capsule round" }, [
                    _c("view", { staticClass: "cu-tag bg-cyan " }, [
                      _vm._v("明细" + _vm._s(index1 + 1) + "总金额")
                    ]),
                    _c("view", { staticClass: "cu-tag line-cyan" }, [
                      _vm._v(_vm._s(item.Amount))
                    ])
                  ])
                ]
              )
            ])
          ]
        )
      })
    ],
    2
  )
}
var staticRenderFns = [
  function() {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("view", { staticClass: "action" }, [
      _c("text", { staticClass: "icon-title text-orange" }),
      _vm._v("流程步骤")
    ])
  },
  function() {
    var _vm = this
    var _h = _vm.$createElement
    var _c = _vm._self._c || _h
    return _c("view", { staticClass: "action" }, [
      _c("text", { staticClass: "icon-title text-orange" }),
      _vm._v("报销明细")
    ])
  }
]
render._withStripped = true



/***/ })

},[["../../../../../../../../MagicWork/OAUniApp/SmartOffice/main.js?{\"page\":\"pages%2FcostReim%2Fdetail%2Fdetail\"}","common/runtime","common/vendor"]]]);
//# sourceMappingURL=../../../../.sourcemap/mp-weixin/pages/costReim/detail/detail.js.map