import { test } from "node:test";
import assert from "node:assert/strict";
import { renderPart } from "../js/summary-render.js";

test("소제목과 목차에 소수점 구분 번호 전체를 표시한다", () => {
  const previous = globalThis.document;
  const node = () => ({
    children: [],
    appendChild(child) { this.children.push(child); },
    replaceChildren() { this.children = []; },
    remove() {},
  });
  globalThis.document = { createElement: node };
  try {
    const container = node();
    const { toc } = renderPart(container, {
      title: "Airflow",
      markdown: "## 1.1 Airflow란?\n## 1.13. Airflow Decorators\n## 1.19 SparkSubmitOperator\n## 2. 기존 번호",
    }, 0, 1);
    assert.deepEqual(toc.map(({ number, text }) => [number, text]), [
      ["1.1", "Airflow란?"],
      ["1.13", "Airflow Decorators"],
      ["1.19", "SparkSubmitOperator"],
      ["2", "기존 번호"],
    ]);
    const sections = container.children.slice(2);
    assert.deepEqual(sections.map(s => s.children[0].children[0].textContent), ["1.1", "1.13", "1.19", "2"]);
  } finally {
    globalThis.document = previous;
  }
});
