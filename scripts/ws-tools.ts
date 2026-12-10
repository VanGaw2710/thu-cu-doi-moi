/**
 * Danh sách tool thao tác workspace — 1 nguồn cho MCP server (scripts/ws-mcp.ts) và CLI (scripts/ws.ts).
 * Gọi thẳng src/lib/store (cùng lớp đọc / ghi với UI) → không có logic thứ 2 phải maintain.
 * Đặt WORKSPACE_ROOT theo vị trí file này TRƯỚC khi nạp store → chạy từ thư mục nào cũng đúng repo.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
process.env.WORKSPACE_ROOT ||= ROOT;

const store = {
  project: await import('../src/lib/store/project.ts'),
  flows: await import('../src/lib/store/flows.ts'),
  mutations: await import('../src/lib/store/mutations.ts'),
  lint: await import('../src/lib/store/proto-lint.ts'),
  notes: await import('../src/lib/store/notes.ts'),
};

type Json = Record<string, unknown>;
export type Tool = { name: string; description: string; inputSchema: Json; run: (args: Json) => Promise<unknown> };

const str = (v: unknown) => (typeof v === 'string' ? v : '');
const strList = (v: unknown) => (Array.isArray(v) ? v.map(String) : undefined);

/** Port dev đọc từ package.json (`next dev -p NNNN`) → link mở được ngay */
async function baseUrl() {
  const pkg = JSON.parse(await readFile(path.join(ROOT, 'package.json'), 'utf8')) as { scripts?: Record<string, string> };
  const port = pkg.scripts?.dev?.match(/-p\s+(\d+)/)?.[1] ?? '4190';
  return `http://localhost:${port}`;
}

const s = (props: Json, required: string[] = []) => ({ type: 'object', properties: props, required, additionalProperties: false });
const T = { type: 'string' } as const;

export const tools: Tool[] = [
  {
    name: 'ws_overview',
    description: 'Đọc toàn cảnh workspace: dự án (project.md), tài liệu (library.md), timeline (kèm index để sửa), flow + state (kèm link xem). Gọi đầu tiên trước khi ghi.',
    inputSchema: s({}),
    async run() {
      const base = await baseUrl();
      const [project, library, timeline, flows] = await Promise.all([
        store.project.getProject(), store.project.getLibrary(), store.project.getTimeline(), store.flows.getFlows(),
      ]);
      return {
        url: base,
        project: { ...project, context: project.context.slice(0, 800) },
        library,
        timeline: timeline.map((t, index) => ({ index, ...t })),
        flows: flows.map((f) => ({
          id: f.id, title: f.title, group: f.group,
          states: f.states.map((st) => ({ id: st.id, title: st.title, path: st.path, breakpoints: st.breakpoints, inspectable: st.inspectable, view: `${base}/flow/${f.id}/${st.id}` })),
        })),
      };
    },
  },
  {
    name: 'ws_check',
    description: 'Kiểm mọi file project/: lỗi frontmatter, docs id không có trong library, link /flow sai, file prototype thiếu, mục research (project/research/*.json: schema, ảnh kho, id R… / rule NN/g, ref bước). Gọi sau khi sửa file bằng tay.',
    inputSchema: s({}),
    async run() {
      const problems = await store.mutations.checkWorkspace();
      return { ok: !problems.some((p) => p.level === 'error'), problems };
    },
  },
  {
    name: 'ws_timeline',
    description: 'Thêm / sửa / xoá 1 mục timeline.md. add: cần item. update: cần index + screen (tên hiện tại, để chặn sửa nhầm) + item (chỉ field muốn đổi). remove: cần index + screen. status: todo · doing · review · done. month: YYYY-MM. docs: id trong library.md.',
    inputSchema: s({
      action: { type: 'string', enum: ['add', 'update', 'remove'] },
      index: { type: 'integer', minimum: 0 },
      screen: T,
      item: s({ month: T, screen: T, status: { type: 'string', enum: ['todo', 'doing', 'review', 'done'] }, link: T, docs: { type: 'array', items: T } }),
    }, ['action']),
    async run(a) {
      const item = (a.item ?? {}) as Json;
      const input = { month: str(item.month), screen: str(item.screen), status: str(item.status) || undefined, link: str(item.link) || undefined, docs: strList(item.docs) };
      const m = store.mutations;
      if (a.action === 'add') return m.addTimelineItem(input);
      if (typeof a.index !== 'number' || !str(a.screen)) throw new Error('update / remove cần index + screen');
      if (a.action === 'remove') return m.removeTimelineItem(a.index, str(a.screen));
      const patch = Object.fromEntries(Object.entries({ ...input, link: item.link === undefined ? undefined : str(item.link) }).filter(([k, v]) => v !== undefined && (v !== '' || k === 'link')));
      return m.updateTimelineItem(a.index, str(a.screen), patch);
    },
  },
  {
    name: 'ws_library_add',
    description: 'Thêm 1 tài liệu vào library.md. id: a-z0-9-, duy nhất. href: URL https hoặc đường dẫn trong repo. type: PRD · SAS · Note · BRD · Research · Repo · Khác. date: YYYY-MM-DD (mặc định hôm nay).',
    inputSchema: s({ id: T, title: T, href: T, type: T, date: T }, ['id', 'title']),
    run: (a) => store.mutations.addLibraryItem({ id: str(a.id), title: str(a.title), href: str(a.href), type: str(a.type), date: str(a.date) }),
  },
  {
    name: 'ws_doc_save',
    description: 'Ghi phần thân 1 tài liệu .md của library (giữ nguyên frontmatter) — chỉ file trong project/. base (tuỳ chọn) = phần thân lúc bắt đầu sửa: file đã đổi khác thì từ chối. Đề xuất sửa từ drawer tài liệu (hộp thư /qc) thì áp bằng node scripts/qc.ts apply <id>.',
    inputSchema: s({ id: T, body: T, base: T }, ['id', 'body']),
    run: (a) => store.mutations.saveLibraryDoc(str(a.id), str(a.body), typeof a.base === 'string' ? a.base : undefined),
  },
  {
    name: 'ws_flow_state_add',
    description: 'Thêm 1 state (màn) vào flow; flow chưa có thì tạo (flowTitle). group: tên nhóm ở side panel (cây Nhóm → Flow → Màn) — khai là đặt / đổi nhóm của flow. Bỏ trống path → project/demos/{flow}/{id}.html, tạo file khung nếu chưa có. path phải nằm trong project/demos/ (cho phép #hash), route của chính app (/, /?query — cùng origin, không tạo file) hoặc URL https (chỉ xem). breakpoints mặc định [375, 390].',
    inputSchema: s({ flow: T, flowTitle: T, group: T, id: T, title: T, path: T, breakpoints: { type: 'array', items: { type: 'integer' } } }, ['flow', 'id', 'title']),
    async run(a) {
      const r = await store.mutations.addFlowState(str(a.flow), {
        id: str(a.id), title: str(a.title), path: str(a.path),
        breakpoints: Array.isArray(a.breakpoints) ? a.breakpoints.map(Number) : undefined,
      }, { flowTitle: str(a.flowTitle), group: str(a.group) });
      return { ...r, view: `${await baseUrl()}/flow/${r.flow.id}/${str(a.id)}` };
    },
  },
  {
    name: 'ws_lint_state',
    description: 'Soát token tĩnh 1 state prototype: liệt kê token --* của prototype và mọi mã màu trong CSS nó nạp — khớp token (gợi ý var) hay hardcode "chưa đặt tên".',
    inputSchema: s({ flow: T, state: T }, ['flow', 'state']),
    run: (a) => store.lint.lintState(str(a.flow), str(a.state)),
  },
  {
    name: 'ws_note',
    description: 'Ghi chú mode Note (NOTE RULE) của 1 state — file project/flows/{flow}/notes/{state}.json. list: đọc. add: cần note.title + note.sel (CSS selector trong prototype). update: cần id + field muốn đổi. remove: cần id. 4 mục rule: ctx (bối cảnh hiển thị) · why (lý do xuất hiện) · layout (lý do chọn layout) · states (case / trạng thái). refs: id trong library.md.',
    inputSchema: s({
      flow: T, state: T,
      action: { type: 'string', enum: ['list', 'add', 'update', 'remove'] },
      id: T,
      note: s({ title: T, sel: T, tag: T, text: T, ctx: T, why: T, layout: T, states: { type: 'array', items: T }, refs: { type: 'array', items: T } }),
    }, ['flow', 'state', 'action']),
    async run(a) {
      const flow = str(a.flow), state = str(a.state), id = str(a.id);
      if (a.action === 'list') return store.notes.getNotes(flow, state);
      const n = (a.note ?? {}) as Json;
      const input = Object.fromEntries(Object.entries(n).map(([k, v]) => [k, Array.isArray(v) ? v.map(String) : str(v)]));
      if (a.action === 'add') return store.mutations.saveNote(flow, state, input);
      if (!id) throw new Error('update / remove cần id');
      return a.action === 'remove' ? store.mutations.removeNote(flow, state, id) : store.mutations.saveNote(flow, state, input, id);
    },
  },
];
