scwin.com = "common_main";
scwin.comMainTest = {
	"test3": "comMainTest",
	"test4": [1, 2, 3, 4]
};
scwin.comMainSetter = function(prop, value) {
	scwin.comMainTest[prop] = value;
};
await $p.jsAsync(["js/wframe_scopeInherit_WAEA-202_common_main1.js", "js/wframe_scopeInherit_WAEA-202_common_main2.js"], {
	"noCache": true,
	"scopeVariable": "scwin",
	"await": true
});
