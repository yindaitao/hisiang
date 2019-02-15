// Support three module loading scenarios
if (typeof define === 'function' && define['amd']) {
    // [2] AMD anonymous module
    define();
}
var MagicBox = MagicBox || {};
MagicBox.Tree = {};
MagicBox.Tree.initializer = function (treeId) {
    if (treeId === undefined)
        return;

    //选中行
    $(document).on("click", treeId + " .tree-folder-name", function (event) {
        var currentItem = $(event.currentTarget);

        $(treeId + ".tree .selectedItem").removeClass("selectedItem");
        currentItem.parent().addClass("selectedItem");
        //阻止事件冒泡
        event.stopPropagation();
    });

    //展开
    $(document).on("click", ".icon-folder-open", function (event) {
        var currentItem = $(event.currentTarget);
        var itemicon = currentItem;
        var item = currentItem.parent().parent().children(".tree-folder-content");

        var folderclose = "icon-folder-close";
        var folderopen = "icon-folder-open";
        if (item.length > 0) {
            if (itemicon.hasClass(folderclose)) {
                itemicon.removeClass(folderclose);
                itemicon.addClass(folderopen);
                item.css("display", "block");
            }
            else {
                itemicon.removeClass(folderopen);
                itemicon.addClass(folderclose);
                item.css("display", "none");
            }
        }
        event.stopImmediatePropagation();
    });

    //折叠
    $(document).on("click", ".icon-folder-close", function (event) {
        var currentItem = $(event.currentTarget);
        var itemicon = currentItem;
        var item = currentItem.parent().parent().children(".tree-folder-content")

        var folderclose = "icon-folder-close";
        var folderopen = "icon-folder-open";
        if (item.length > 0) {
            if (itemicon.hasClass(folderclose)) {
                itemicon.removeClass(folderclose);
                itemicon.addClass(folderopen);
                item.css("display", "block");
            }
            else {
                itemicon.removeClass(folderopen);
                itemicon.addClass(folderclose);
                item.css("display", "none");
            }
        }
        event.stopImmediatePropagation();
    });
};


