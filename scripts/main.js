var result = {a: "не запускалось", b: "не запускалось"};

try {
    var a = extend(Block, "jstest-a", {});
    a.buildVisibility = BuildVisibility.shown;
    a.alwaysUnlocked = true;
    a.category = Category.crafting;
    a.requirements = ItemStack.with();
    a.size = 2;
    result.a = "OK";
} catch (e) {
    result.a = "ОШИБКА: " + e;
}

try {
    var b = extend(StorageBlock, "jstest-b", {});
    b.buildVisibility = BuildVisibility.shown;
    b.alwaysUnlocked = true;
    b.category = Category.crafting;
    b.requirements = ItemStack.with();
    b.size = 2;
    b.hasItems = true;
    b.configurable = true;
    b.config(Item, (tile, item) => { tile.sel = item; });
    b.buildType = prov(() => {
        return new JavaAdapter(StorageBlock.StorageBuild, {
            buildConfiguration(table) {
                table.add("test");
            }
        });
    });
    result.b = "OK";
} catch (e) {
    result.b = "ОШИБКА: " + e;
}

Events.on(ClientLoadEvent, () => {
    Vars.ui.menufrag.addButton("JS test", Icon.info, () => {
        var d = new BaseDialog("JS test");
        d.cont.add("A (extend Block): " + result.a).row();
        d.cont.add("B (extend + JavaAdapter): " + result.b).row();
        d.addCloseButton();
        d.show();
    });
});
