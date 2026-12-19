// Danh sách chương: dữ liệu nạp vào CSDL (seed) và bố cục nhánh hiển thị trên web.
import type { Branch } from "@/lib/branch";
import { chapter16, entries16 } from "./ch16/entries";
import { questions16 } from "./ch16/questions";
import { BRANCHES as BR16 } from "./ch16/branches";
import { chapter17 } from "./ch17/chapter";
import { questions17 } from "./ch17/questions";
import { BRANCHES as BR17 } from "./ch17/branches";
import { chapter18 } from "./ch18/chapter";
import { questions18 } from "./ch18/questions";
import { BRANCHES as BR18 } from "./ch18/branches";

export const CHAPTERS = [
  { chapter: chapter16, entries: entries16, questions: questions16, branches: BR16 },
  { chapter: chapter17, entries: [], questions: questions17, branches: BR17 },
  { chapter: chapter18, entries: [], questions: questions18, branches: BR18 },
];

export const branchesOf = (slug: string): Branch[] => CHAPTERS.find((c) => c.chapter.slug === slug)?.branches ?? [];
