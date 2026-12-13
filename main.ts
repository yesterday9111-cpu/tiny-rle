import F from "node:fs";
let { MAKEFUN_INPUT_DIR: a = "/input", MAKEFUN_OUTPUT_DIR: b = "/output" } = process.env,
  c = F.readdirSync(a)[0],
  d = F.readFileSync(a + "/" + c, "utf8").split("\n"),
  e = "";
for (let f of d.slice(1)) e += f.replace(/(.)\1*/g, (g, h) => g.length + h) + "\n";
F.writeFileSync(b + "/" + c.slice(0, -2) + "out", e);
