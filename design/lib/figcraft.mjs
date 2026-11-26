import { execFileSync } from "node:child_process";
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, resolve } from "node:path";

const CLI = "C:/Program Files/FigCraft/figcraft-cli.exe";

export const frame = (props = {}, ...children) => ({ kind: "frame", props, children: children.flat().filter(Boolean) });
export const text = (characters, props = {}) => ({ kind: "text", characters: String(characters), props });
export const rect = (props = {}) => ({ kind: "rect", props });

function emit(node, parent, steps, counter) {
  const id = counter.next++;
  if (node.kind === "text") {
    steps.push({ command: "text.create", params: { text: node.characters, x: 0, y: 0, parent, props: node.props } });
    return id;
  }
  const type = node.kind === "rect" ? "rectangle" : "frame";
  const { name, ...props } = node.props;
  const params = { type, name, props };
  if (parent !== undefined) params.parent = parent;
  steps.push({ command: "node.create", params });
  for (const child of node.children ?? []) emit(child, id, steps, counter);
  return id;
}

export function render({ boards, out }) {
  const outAbs = resolve(out);
  mkdirSync(outAbs, { recursive: true });
  const steps = [{ command: "file.new", params: { name: "portfolio" } }];
  const counter = { next: 2 };
  const ids = [];
  let x = 0;
  for (const { name, tree } of boards) {
    tree.props = { ...tree.props, name, x, y: 0 };
    ids.push({ name, id: emit(tree, undefined, steps, counter) });
    x += (tree.props.width ?? 1440) + 200;
  }
  for (const { name, id } of ids) {
    steps.push({ command: "file.export", params: { ids: [id], format: "png", scale: 1, path: `${outAbs}/${name}.png`.replaceAll("\\", "/") } });
  }
  steps.push({ command: "file.save", params: { path: `${outAbs}/design.figcraft`.replaceAll("\\", "/") } });
  const scriptPath = `${outAbs}/script.json`;
  writeFileSync(scriptPath, JSON.stringify(steps, null, 1));
  const log = execFileSync(CLI, ["run", scriptPath], { encoding: "utf8" });
  const failed = log.split("\n").filter((l) => l.includes('"ok":false'));
  if (failed.length) throw new Error(failed.join("\n"));
  return ids;
}
