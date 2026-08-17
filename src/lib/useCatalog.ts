import { useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { FacetKey, Filters, SortId } from "../types";
import { filtersToParams, parseFilters, parseQuery, parseSort } from "./catalog";

export function useCatalogParams() {
  const [params, setParams] = useSearchParams();
  const filters = useMemo(() => parseFilters(params), [params]);
  const sort = useMemo(() => parseSort(params), [params]);
  const q = useMemo(() => parseQuery(params), [params]);

  const replace = useCallback((nextFilters: Filters, nextSort: SortId, nextQ: string) => {
    setParams(filtersToParams(nextFilters, nextSort, nextQ), { replace: true });
  }, [setParams]);

  const toggle = useCallback((facet: FacetKey, value: string) => {
    const selected = filters[facet];
    const nextSet = selected.includes(value) ? selected.filter((v) => v !== value) : [...selected, value];
    replace({ ...filters, [facet]: nextSet }, sort, q);
  }, [filters, sort, q, replace]);

  const remove = useCallback((facet: FacetKey, value: string) => {
    replace({ ...filters, [facet]: filters[facet].filter((v) => v !== value) }, sort, q);
  }, [filters, sort, q, replace]);

  const clear = useCallback(() => {
    setParams(new URLSearchParams(), { replace: true });
  }, [setParams]);

  const setSort = useCallback((next: SortId) => replace(filters, next, q), [filters, q, replace]);

  const setQuery = useCallback((next: string) => replace(filters, sort, next), [filters, sort, replace]);

  return { filters, sort, q, toggle, remove, clear, setSort, setQuery };
}
