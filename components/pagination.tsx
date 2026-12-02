import { Button } from "./ui";
export function Pagination({ page, pageCount, onPage }: { page: number; pageCount: number; onPage: (page: number) => void }) {
  return <div className="mt-5 flex items-center justify-between border-t border-border pt-4"><p className="tnum text-xs text-muted-foreground">Page {page} of {pageCount}</p><div className="flex gap-2"><Button variant="secondary" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</Button><Button variant="secondary" disabled={page >= pageCount} onClick={() => onPage(page + 1)}>Next</Button></div></div>;
}
