function renderSearchResults(rawQuery) {
      const q = normalizeText(rawQuery);
      const dMatches = DISEASES.filter(d => {
        const hay = normalizeText([
          d.name, d.enName, d.icd, d.system,
          d.symptoms.join(" "), d.pathogenesis, d.redFlags.join(" "),
          (d.management || []).join(" "),
          (d.diagnostics || []).join(" "),
          (d.myths || []).map(m => m.myth + " " + m.fact).join(" "),
          (d.doctorQuestions || []).join(" ")
        ].join(" "));
        return hay.includes(q);
      });

      const nMatches = NUTRIENTS.filter(n => {
        const hay = normalizeText([
          n.name, n.enName, n.tier, n.goals.join(" "),
          n.role, n.interactions || "", n.absorption || "", n.deficiency || "",
          n.foods.map(f => f.name).join(" ")
        ].join(" "));
        return hay.includes(q);
      });

      const tMatches = TIPS.filter(t => {
        const hay = normalizeText([t.title, t.pillar, t.action, t.mechanism, t.cautions || "", t.emergencyRule || ""].join(" "));
        return hay.includes(q);
      });

      const drMatches = DRUG_INTERACTIONS.filter(dr => {
        const hay = normalizeText([
          dr.name, dr.examples, dr.category, dr.severity,
          dr.summary, dr.avoidList.join(" "), dr.spacingRule, dr.depletionRisk
        ].join(" "));
        return hay.includes(q);
      });

      const total = dMatches.length + nMatches.length + drMatches.length + tMatches.length;
      if (total === 0) {
        return `
          <div class="empty-state">
            ${ICONS.searchEmpty}
            <p class="empty-title">Không tìm thấy kết quả cho "${escapeHtml(rawQuery)}"</p>
            <p class="empty-desc">Thử tìm theo triệu chứng (ợ nóng, đau đầu), xét nghiệm (HbA1c, TSH, NS1), sơ cứu (BE-FAST, Oresol, bỏng, sốt xuất huyết), tầm soát (nhũ ảnh, DEXA) hoặc tên thuốc (Warfarin, Metformin).</p>
          </div>
        `;
      }

      return `
        <div class="section-header">
          <h2 class="section-title">Kết quả tìm kiếm</h2>
          <span class="section-count">${total} mục khớp</span>
        </div>
        ${dMatches.length ? `
          <div class="section-header"><h3 class="section-title" style="font-size:15px;">Bệnh lý</h3><span class="section-count">${dMatches.length}</span></div>
          <div class="ios-group">${dMatches.map(renderDiseaseRow).join("")}</div>
        ` : ""}
        ${nMatches.length ? `
          <div class="section-header"><h3 class="section-title" style="font-size:15px;">Dinh dưỡng &amp; Hoạt chất</h3><span class="section-count">${nMatches.length}</span></div>
          <div class="ios-group">${nMatches.map(renderNutrientRow).join("")}</div>
        ` : ""}
        ${drMatches.length ? `
          <div class="section-header"><h3 class="section-title" style="font-size:15px;">Tương tác thuốc &amp; vi chất</h3><span class="section-count">${drMatches.length}</span></div>
          <div class="ios-group">${drMatches.map(renderDrugRow).join("")}</div>
        ` : ""}
        ${tMatches.length ? `
          <div class="section-header"><h3 class="section-title" style="font-size:15px;">Giao thức thực hành</h3><span class="section-count">${tMatches.length}</span></div>
          <div class="ios-group">${tMatches.map(renderTipRow).join("")}</div>
        ` : ""}
      `;
    }

    // =========================================================================
