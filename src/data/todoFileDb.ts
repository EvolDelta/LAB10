import fs from "fs";
import path from "path";
import { TodoItem } from "./seed";

const filePath = path.join(process.cwd(), "src", "data", "todos.json");

function readData(): TodoItem[] {
  try {
    const text = fs.readFileSync(filePath, "utf-8");
    return JSON.parse(text) as TodoItem[];
  } catch (e) {
    return [];
  }
}

function writeData(items: TodoItem[]) {
  fs.writeFileSync(filePath, JSON.stringify(items, null, 2), "utf-8");
}

export function getTodos(): TodoItem[] {
  return readData();
}

export function addTodo(name: string) {
  const items = readData();
  const maxId = items.reduce((m, it) => Math.max(m, it.id), 0);
  items.push({ id: maxId + 1, name });
  writeData(items);
}

export function deleteTodo(id: number) {
  const items = readData().filter((it) => it.id !== id);
  writeData(items);
}
