import test from "node:test";
import assert from "node:assert/strict";
import { loadApp } from "./helper.mjs";

const app = loadApp([
  "state", "computeMetrics", "computeFindrisc", "computeFeverDose", "computeHbpm", "computeEgfr", "computePackYears",
  "classifyHomeBp", "trimVitalsPerType", "MAX_VITALS_PER_TYPE", "evaluateLabPanel", "buildLabUnitPreset"
]);

test("để trống thì không công cụ nào ra kết quả", () => {
  [app.computeMetrics, app.computeFindrisc, app.computeFeverDose, app.computeEgfr, app.computePackYears]
    .forEach(fn => assert.equal(fn().valid, false, fn.name));
  assert.equal(app.computeHbpm().count, 0);
});

test("eGFR theo CKD-EPI 2021", () => {
  // Tính độc lập từ công thức Inker 2021 để đối chiếu
  const expected = (sex, age, mg) => {
    const k = sex === "female" ? 0.7 : 0.9;
    const a = sex === "female" ? -0.241 : -0.302;
    return Math.round(142 * Math.min(mg / k, 1) ** a * Math.max(mg / k, 1) ** -1.2 * 0.9938 ** age * (sex === "female" ? 1.012 : 1));
  };
  const cases = [["male", 50, 1.0], ["female", 50, 1.0], ["male", 70, 2.5], ["female", 30, 0.6], ["male", 85, 6]];
  cases.forEach(([sex, age, mg]) => {
    app.state.egfr = { sex, age: String(age), creatinine: String(mg), unit: "mg" };
    const res = app.computeEgfr();
    assert.equal(res.valid, true);
    assert.equal(res.egfr ?? res.egfrVal ?? res.value, expected(sex, age, mg), `${sex} ${age} ${mg}`);
  });
  app.state.egfr = { sex: "male", age: "50", creatinine: "0.9", unit: "umol" };
  assert.equal(app.computeEgfr().valid, false, "0,9 µmol/L là nhập nhầm đơn vị");
  app.state.egfr = { sex: "male", age: "12", creatinine: "60", unit: "umol" };
  assert.equal(app.computeEgfr().valid, false, "không áp dụng cho trẻ em");
});

test("liều hạ sốt: 15 mg/kg paracetamol, 10 mg/kg ibuprofen, có trần", () => {
  const dose = (weightKg, ageGroup, dengueSuspect = "no") => {
    app.state.fever = { weightKg, ageGroup, dengueSuspect };
    return app.computeFeverDose();
  };
  const kid = dose("14", "2y-6y");
  assert.equal(kid.valid, true);
  assert.equal(kid.paraMax, 210);
  assert.equal(kid.ibuMax, 140);
  assert.ok(kid.paraDailySafe <= 14 * 60);
  const adult = dose("60", "adult");
  assert.equal(adult.paraMax, 900);
  assert.ok(adult.paraDailySafe <= 4000);
  assert.ok(dose("120", "adult").paraMax <= 1000);
  // Trẻ dưới 3 tháng: không tính liều dù chưa nhập cân nặng
  assert.equal(dose("", "under-3m").valid, false);
  assert.equal(dose("5", "under-3m").valid, false);
  // Tuổi và cân nặng không khớp thì phải hỏi lại
  assert.equal(dose("14", "adult").valid, false);
  assert.equal(dose("14", "3m-6m").valid, false);
  assert.equal(dose("2", "2y-6y").valid, false);
});

test("huyết áp tại nhà: trung bình, bỏ ngày đầu, báo động", () => {
  app.state.hbpm = { readingsText: "150/95 152/97\n130/80 128/78\n126/78\n124/76", excludeDay1: "yes" };
  let res = app.computeHbpm();
  assert.equal(res.excludedFirst, true);
  assert.equal(res.avgSys, 127);
  assert.equal(res.avgDia, 78);
  app.state.hbpm = { readingsText: "185/110", excludeDay1: "no" };
  assert.equal(app.computeHbpm().hasCrisis, true);
  app.state.hbpm = { readingsText: "115/75", excludeDay1: "no" };
  res = app.computeHbpm();
  assert.equal(res.isElevatedByEscOnly, true);
  app.state.hbpm = { readingsText: "ngày 12/03 không đo", excludeDay1: "no" };
  assert.equal(app.computeHbpm().count, 0, "ngày tháng không phải huyết áp");
});

test("bao-năm thuốc lá và tiêu chuẩn USPSTF", () => {
  app.state.packyears = { age: "60", cigsPerDay: "20", yearsSmoked: "30", quitStatus: "current", yearsQuit: "" };
  let res = app.computePackYears();
  assert.equal(res.packYears, 30);
  assert.equal(res.ldctEligible, true);
  app.state.packyears = { age: "60", cigsPerDay: "20", yearsSmoked: "25", quitStatus: "former", yearsQuit: "16" };
  assert.equal(app.computePackYears().ldctEligible, false);
  app.state.packyears = { age: "40", cigsPerDay: "20", yearsSmoked: "45", quitStatus: "current", yearsQuit: "" };
  assert.equal(app.computePackYears().valid, false);
});

test("sổ đo: mỗi loại có giới hạn riêng, loại này không đẩy mất loại kia", () => {
  const bp = Array.from({ length: app.MAX_VITALS_PER_TYPE + 5 }, (_, i) => ({ id: `b${i}`, type: "bp", ts: 1e6 - i }));
  const weight = [{ id: "w1", type: "weight", ts: 1 }];
  const kept = app.trimVitalsPerType(bp.concat(weight));
  assert.equal(kept.filter(x => x.type === "bp").length, app.MAX_VITALS_PER_TYPE);
  assert.equal(kept.filter(x => x.type === "weight").length, 1);
});

test("xét nghiệm: số nhập nhầm đơn vị phải bị hỏi lại, không được báo bình thường", () => {
  const panel = (values, units) => app.evaluateLabPanel({
    sex: "male", age: "45", fasting: true, pregnancy: "none",
    units: Object.assign(app.buildLabUnitPreset("si"), units || {}), unitConfirmed: {}, values
  });
  const flagged = res => res.suspectInputs.length + res.invalidInputs.length > 0;
  assert.ok(flagged(panel({ glucose: "100" })), "100 mmol/L");
  assert.ok(flagged(panel({ glucose: "5.5" }, { glucose: "conv" })), "5,5 mg/dL");
  assert.ok(flagged(panel({ tc: "200" })), "200 mmol/L");
  assert.ok(flagged(panel({ creatinine: "0.9" })), "0,9 µmol/L");
  assert.ok(!flagged(panel({ glucose: "5.2" })));
  assert.ok(!flagged(panel({ creatinine: "90" })));
});
