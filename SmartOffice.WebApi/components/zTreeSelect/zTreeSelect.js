// Support three module loading scenarios
if (typeof define === 'function' && define['amd']) {
    // [2] AMD anonymous module
    define();
}
var MagicBox = MagicBox || {};
MagicBox.TreeSelect = function () {
    var self = this;

    var Setting = {
        view: {
            addHoverDom: null,
            removeHoverDom: null,
            selectedMulti: false,
            showIcon: true,
            showLine: true,
            txtSelectedEnable: true             /*是否可以选中节点文本*/
        },
        async: {
            enable: false,
            url: "",
            autoParam: [],
            contentType: "application/json",    /*[application/json]*/
            dataFilter: null,
            dataType: "JSON",                   /*[JSON]或者[TEXT]*/
            otherParam: null,                   /*[]或者{ }*/
            type: "get"                         /*[POST]或[GET]*/
        },
        check: {
            enable: true,                       /*设置 zTree 的节点上是否显示 checkbox / radio*/
            autoCheckTrigger: false,
            chkboxType: { "Y": "ps", "N": "ps" },
            chkStyle: "checkbox"                   /*[radio]或者[checkbox]*/
        },
        data: {
            simpleData: {
                enable: true,                   /*如果设置为 true，请务必设置 setting.data.simpleData 内的其他参数: idKey / pIdKey / rootPId，并且让数据满足父子关系。*/
                idKey: "id",
                pIdKey: "pId",
                rootPId: -1
            }
        },
        edit: {
            enable: false
        },
        callback: {
            onCheck: self.checkNode,
            onClick: self.onClick
        }
    };

    var parameters = {
        TreeId: null,
        Setting: Setting,
        zNodes: []
    };

    self.initializer = function (options) {
        parameters.TreeId = options === undefined || options.TreeId === undefined ? undefined : options.TreeId;
        /*Vuew*/
        parameters.Setting.view.selectedMulti = options === undefined || options.view.selectedMulti === undefined ? Setting.view.selectedMulti : options.view.selectedMulti;
        parameters.Setting.view.ajaxDataFilter = self.ajaxDataFilter;
        /*check*/
        parameters.Setting.check.enable = options === undefined || options.check.enable === undefined ? Setting.check.enable : options.check.enable;
        parameters.Setting.check.autoCheckTrigger = options === undefined || options.check.autoCheckTrigger === undefined ? Setting.check.autoCheckTrigger : options.check.autoCheckTrigger;
        parameters.Setting.check.chkStyle = options === undefined || options.check.chkStyle === undefined ? Setting.check.chkStyle : options.check.chkStyle;
        parameters.Setting.check.chkboxType = options === undefined || options.check.chkboxType === undefined ? Setting.check.chkboxType : options.check.chkboxType;
        /*data*/
        parameters.Setting.data.simpleData.enable = options === undefined || options.data.simpleData.enable === undefined ? Setting.data.simpleData.enable : options.data.simpleData.enable;
        /*edit*/
        parameters.Setting.edit.enable = options === undefined || options.edit.enable === undefined ? Setting.edit.enable : options.edit.enable;
        /*callback*/
        parameters.Setting.callback.onCheck = options === undefined || options.callback.onCheck === undefined ? null : options.callback.onCheck;
        parameters.Setting.callback.onClick = options === undefined || options.callback.onClick === undefined ? null : options.callback.onClick; 
        parameters.Setting.callback.beforeCheck = options === undefined || options.callback.beforeCheck === undefined ? null : options.callback.beforeCheck;
        /*zNodes*/
        parameters.zNodes = options === undefined || options.zNodes === undefined ? null : options.zNodes;
    };

    self.zNodes = ko.observable([
        { id: 1, pId: 0, name: "[core] 基本功能 演示", open: true, checked: true },
        { id: 201, pId: 2, name: "Checkbox 勾选操作" },
        { id: 206, pId: 2, name: "Checkbox nocheck 演示" },
        { id: 207, pId: 2, name: "Checkbox chkDisabled 演示" },
        { id: 208, pId: 2, name: "Checkbox halfCheck 演示" },
        { id: 202, pId: 2, name: "Checkbox 勾选统计" },
        { id: 203, pId: 2, name: "用 zTree 方法 勾选 Checkbox" },
        { id: 204, pId: 2, name: "Radio 勾选操作" },
        { id: 209, pId: 2, name: "Radio nocheck 演示" },
        { id: 210, pId: 2, name: "Radio chkDisabled 演示" },
        { id: 211, pId: 2, name: "Radio halfCheck 演示" },
        { id: 205, pId: 2, name: "用 zTree 方法 勾选 Radio" },

        { id: 2, pId: 0, name: "[excheck] 复/单选框功能 演示", open: false },

        { id: 101, pId: 1, name: "最简单的树 --  标准 JSON 数据" },
        { id: 1011, pId: 101, name: "最简单的树22222 --  标准 JSON 数据3333" },
        { id: 102, pId: 1, name: "最简单的树 --  简单 JSON 数据" },
        { id: 103, pId: 1, name: "不显示 连接线" },
        { id: 104, pId: 1, name: "不显示 节点 图标" },
        { id: 108, pId: 1, name: "异步加载 节点数据" },
        { id: 109, pId: 1, name: "用 zTree 方法 异步加载 节点数据" },
        { id: 110, pId: 1, name: "用 zTree 方法 更新 节点数据" },
        { id: 111, pId: 1, name: "单击 节点 控制" },
        { id: 112, pId: 1, name: "展开 / 折叠 父节点 控制" },
        { id: 113, pId: 1, name: "根据 参数 查找 节点" },
        { id: 114, pId: 1, name: "其他 鼠标 事件监听" },

        { id: 3, pId: 0, name: "[exedit] 编辑功能 演示", open: false },
        { id: 301, pId: 3, name: "拖拽 节点 基本控制" },
        { id: 302, pId: 3, name: "拖拽 节点 高级控制" },
        { id: 303, pId: 3, name: "用 zTree 方法 移动 / 复制 节点" },
        { id: 304, pId: 3, name: "基本 增 / 删 / 改 节点" },
        { id: 305, pId: 3, name: "高级 增 / 删 / 改 节点" },
        { id: 306, pId: 3, name: "用 zTree 方法 增 / 删 / 改 节点" },
        { id: 307, pId: 3, name: "异步加载 & 编辑功能 共存" },
        { id: 308, pId: 3, name: "多棵树之间 的 数据交互" },

        { id: 4, pId: 0, name: "大数据量 演示", open: false },
        { id: 401, pId: 4, name: "一次性加载大数据量" },
        { id: 402, pId: 4, name: "分批异步加载大数据量" },
        { id: 403, pId: 4, name: "分批异步加载大数据量" },

        { id: 5, pId: 0, name: "组合功能 演示", open: false },
        { id: 501, pId: 5, name: "冻结根节点" },
        { id: 502, pId: 5, name: "单击展开/折叠节点" },
        { id: 503, pId: 5, name: "保持展开单一路径" },
        { id: 504, pId: 5, name: "添加 自定义控件" },
        { id: 505, pId: 5, name: "checkbox / radio 共存" },
        { id: 506, pId: 5, name: "左侧菜单" },
        { id: 507, pId: 5, name: "下拉菜单" },
        { id: 509, pId: 5, name: "带 checkbox 的多选下拉菜单" },
        { id: 510, pId: 5, name: "带 radio 的单选下拉菜单" },
        { id: 508, pId: 5, name: "右键菜单 的 实现" },
        { id: 511, pId: 5, name: "与其他 DOM 拖拽互动" },
        { id: 512, pId: 5, name: "异步加载模式下全部展开" },

        { id: 6, pId: 0, name: "其他扩展功能 演示", open: false },
        { id: 601, pId: 6, name: "隐藏普通节点" },
        { id: 602, pId: 6, name: "配合 checkbox 的隐藏" },
        { id: 603, pId: 6, name: "配合 radio 的隐藏" }
    ]);

    /*数据过滤*/
    self.ajaxDataFilter = function (treeId, parentNode, responseData) {
        if (responseData) {
            for (var i = 0; i < responseData.length; i++) {
                responseData[i].name += "_filter";
            }
        }
        return responseData;
    };

    var newCount = 1;
    //添加节点
    self.addHoverDom = function (treeId, treeNode) {
        var sObj = $("#" + treeNode.tId + "_span");
        if (treeNode.editNameFlag || $("#addBtn_" + treeNode.tId).length > 0) return;
        var addStr = "<span class='button add' id='addBtn_" + treeNode.tId
            + "' title='add node' onfocus='this.blur();'></span>";
        sObj.after(addStr);
        var btn = $("#addBtn_" + treeNode.tId);
        if (btn) btn.bind("click", function () {
            var zTree = $.fn.zTree.getZTreeObj(parameters.TreeId);
            zTree.addNodes(treeNode, { id: (100 + newCount), pId: treeNode.id, name: "new node" + (newCount++) });
            return false;
        });
    };

    //删除节点
    self.removeHoverDom = function (treeId, treeNode) {
        $("#addBtn_" + treeNode.tId).unbind().remove();
    };

    //单机事件
    self.onCheck = function (event, treeId, treeNode) {
        console.log("节点选中");
        console.log(treeNode);
    };

    //
    self.onClick = function (event, treeId, treeNode, clickFlag) {
        console.log("节点单选");
        console.log(treeNode);
    };

    //获取选中节点
    self.getSelectedNodes = function (status) {
        console.log("获取选中节点11111111111111");
        var nodes = self.Obj.getCheckedNodes(status);
        return nodes;
    };

    //双机事件
    self.dbClickNode = function () { };

    //刷新节点
    self.refresh = function () {
        console.log("刷新节点");

    };

    //选中指定节点
    self.selectNode = function (treeNode, addFlag, isSilent) {
        console.log("刷新节点");
    };

    self.Obj = null;
    //执行
    self.init = function () {
        //初始化
        self.Obj = $.fn.zTree.init($("#" + parameters.TreeId), parameters.Setting, parameters.zNodes);
    };

    /*操作*/
    //获取腹肌节点
    self.GetParentNodeInfo = function (TreeNode) {
        //获取腹肌节点
    };
    //设置指定节点选中
    self.SetNodeSelected = function (treeNode, addFlag, isSilent) {
        console.log("进来了");
        treeNode.checked = !treeNode.checked;
        console.log(treeNode);
        self.Obj.selectNode(treeNode, addFlag, isSilent);
        self.Obj.refresh();
    };
    /*刷新节点*/
    self.RefreshNodes = function () {
        self.Obj.refresh();
    };
};