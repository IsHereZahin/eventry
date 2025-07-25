"use client";

import useDebounce from "@/app/hooks/useDebounce";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export default function Search() {
    const searchParams = useSearchParams();
    const pathName = usePathname();
    const router = useRouter();

    const doSearch = useDebounce({ callback: (term) => {
        const params = new URLSearchParams(searchParams);
        if (term) {
            params.set("search", term);
        } else {
            params.delete("search");
        }
        router.replace(`${pathName}?${params.toString()}`);
    }, delay: 500 });

    function handleSearch(term) {
        doSearch(term);
    }

    return (
        <input
            type="text"
            placeholder="Search..."
            onChange={(e) => handleSearch(e.target.value)}
            defaultValue={searchParams.get("search") ?? ""}
            className="bg-[#27292F] border border-[#CCCCCC]/20 py-1 px-2 rounded-md"
        />
    );
}