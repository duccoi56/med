import test from "node:test";
import assert from "node:assert/strict";
import { loadApp } from "./helper.mjs";

const app = loadApp([
  "DISEASES", "NUTRIENTS", "TIPS", "VN_CLINICAL_FOODS", "SCREENING_AGES", "DAILY_TIP_IDS", "AGE_PATH_VISUALS",
  "LINE_ICONS", "SYSTEM_VISUALS", "TIP_PILLAR_VISUALS", "NUTRIENT_TIER_VISUALS", "FOOD_GROUP_VISUALS", "findTip", "getDailyTip"
]);

test("mẹo hôm nay luôn có bài và không lấy bài cấp cứu", () => {
  app.DAILY_TIP_IDS.forEach(id => {
    const tip = app.findTip(id);
    assert.ok(tip, `không có mẹo ${id}`);
    assert.ok(!tip.isEmergency, `${id} là bài cấp cứu`);
  });
  assert.ok(app.getDailyTip());
});

test("mọi nhóm nội dung đều có biểu tượng", () => {
  const groups = [
    [app.DISEASES, "system", app.SYSTEM_VISUALS],
    [app.TIPS, "pillar", app.TIP_PILLAR_VISUALS],
    [app.NUTRIENTS, "tier", app.NUTRIENT_TIER_VISUALS],
    [app.VN_CLINICAL_FOODS, "group", app.FOOD_GROUP_VISUALS]
  ];
  groups.forEach(([list, key, visuals]) => list.forEach(item => {
    assert.ok(visuals[item[key]], `${item.id}: chưa có biểu tượng cho "${item[key]}"`);
  }));
  groups.flatMap(([, , visuals]) => Object.values(visuals)).forEach(([icon]) => assert.ok(app.LINE_ICONS[icon], icon));
  app.SCREENING_AGES.forEach(age => assert.ok(app.AGE_PATH_VISUALS[age.id], age.id));
});
