// Nạp dữ liệu và phần tính toán của ứng dụng vào Node, không cần trình duyệt.
import fs from "node:fs";
import path from "node:path";
import vm from "node:vm";
import { fileURLToPath } from "node:url";

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
export const read = file => fs.readFileSync(path.join(ROOT, file), "utf8");

// Đúng danh sách và thứ tự tệp mà index.html nạp; main.js chỉ gắn sự kiện giao diện nên bỏ qua
export function listScripts() {
  return [...read("index.html").matchAll(/<script defer src="\.\/([^"?]+)/g)].map(m => m[1]);
}

export function loadApp(names) {
  const store = {};
  const ctx = {
    console, setTimeout, clearTimeout, Int16Array,
    localStorage: {
      getItem: k => (k in store ? store[k] : null),
      setItem: (k, v) => { store[k] = String(v); },
      removeItem: k => { delete store[k]; }
    }
  };
  ctx.window = ctx;
  vm.createContext(ctx);
  const src = listScripts().filter(f => f !== "js/main.js").map(read).join("\n;\n");
  vm.runInContext(`${src}\n;globalThis.__app = { ${names.join(", ")} };`, ctx, { filename: "app.js" });
  return ctx.__app;
}

// Kết quả từ vm có prototype riêng; chuyển thành dữ liệu thường để so sánh sâu
export const plain = value => JSON.parse(JSON.stringify(value));
