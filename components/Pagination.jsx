import { Button } from "@/components/ui/button";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
} from "@/components/ui/pagination";

export default function TablePagination({ total, page, setPage }) {
  const pageNum = Math.ceil(total / 10);
  return (
    <div className="mt-6">
      <Pagination>
        <PaginationContent>
          <PaginationItem>
            <Button
              disabled={page == pageNum}
              onClick={() => setPage((p) => p + 1)}
              className="cursor-pointer px-5 bg-stone-600 text-stone-50"
            >
              بعدی
            </Button>
          </PaginationItem>

          <PaginationItem>
            <span className="px-4 text-sm">
              صفحه {page} از {pageNum}
            </span>
          </PaginationItem>

          <PaginationItem>
            <Button
              disabled={page == 1}
              onClick={() => setPage((p) => p - 1)}
              className="cursor-pointer px-5 bg-stone-600 text-stone-50"
            >
              قبلی
            </Button>
          </PaginationItem>
        </PaginationContent>
      </Pagination>
    </div>
  );
}
