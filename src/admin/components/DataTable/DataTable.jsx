import React, { useState, useMemo } from 'react';
import { Pencil, Trash2, Plus, Search as SearchIcon, Inbox } from 'lucide-react';
import Pagination from '../Pagination/Pagination';
import './DataTable.css';

const PAGE_SIZE = 10;

/**
 * Barcha admin sahifalarida ishlatiladigan umumiy jadval:
 * - qidiruv ichki state bilan ishlaydi (`columns[].key` bo'yicha, yoki
 *   `searchKeys` berilsa faqat o'sha maydonlar bo'yicha)
 * - `onAdd` berilmasa "Qo'shish" tugmasi umuman ko'rsatilmaydi (o'lik
 *   tugma o'rniga)
 * - `onEdit`/`onDelete` berilmagan ustunlar ham xuddi shunday yashiriladi
 * - `renderActions(row)` berilsa standart tahrirlash/o'chirish o'rniga
 *   to'liq maxsus amallar chiziladi (masalan kvitansiyani ko'rish)
 */
const DataTable = ({
  columns,
  data = [],
  loading = false,
  onEdit,
  onDelete,
  onAdd,
  addLabel = "Qo'shish",
  searchPlaceholder = 'Qidirish...',
  searchKeys,
  renderActions,
  emptyMessage = "Ma'lumot topilmadi",
}) => {
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    const term = search.trim().toLowerCase();
    if (!term) return data;
    const keys = searchKeys || columns.map((c) => c.key).filter(Boolean);
    return data.filter((row) =>
      keys.some((key) => String(row[key] ?? '').toLowerCase().includes(term))
    );
  }, [data, search, searchKeys, columns]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageData = filtered.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const hasActions = Boolean(onEdit || onDelete || renderActions);

  return (
    <div className="datatable-container glass-panel">
      <div className="table-header-actions">
        <div className="table-search-wrapper">
          <SearchIcon size={16} className="table-search-icon" />
          <input
            type="text"
            placeholder={searchPlaceholder}
            className="table-search"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setPage(1); }}
          />
        </div>
        {onAdd && (
          <button className="btn-primary" onClick={onAdd}>
            <Plus size={16} /> {addLabel}
          </button>
        )}
      </div>
      <div className="table-responsive">
        <table className="data-table">
          <thead>
            <tr>
              {columns.map((col, index) => (
                <th key={index}>{col.header}</th>
              ))}
              {hasActions && <th>Amallar</th>}
            </tr>
          </thead>
          <tbody>
            {loading ? (
              Array.from({ length: 5 }).map((_, i) => (
                <tr key={i}>
                  <td colSpan={columns.length + (hasActions ? 1 : 0)}>
                    <div className="table-skel-bar" />
                  </td>
                </tr>
              ))
            ) : pageData.length === 0 ? (
              <tr>
                <td colSpan={columns.length + (hasActions ? 1 : 0)} className="empty-state">
                  <Inbox size={28} strokeWidth={1.25} />
                  <span>{emptyMessage}</span>
                </td>
              </tr>
            ) : (
              pageData.map((row, rowIndex) => (
                <tr key={row.id ?? rowIndex}>
                  {columns.map((col, colIndex) => (
                    <td key={colIndex}>
                      {col.render ? col.render(row) : row[col.key]}
                    </td>
                  ))}
                  {hasActions && (
                    <td className="actions-cell">
                      {renderActions ? (
                        renderActions(row)
                      ) : (
                        <>
                          {onEdit && (
                            <button className="action-btn edit" onClick={() => onEdit(row)} aria-label="Tahrirlash">
                              <Pencil size={15} />
                            </button>
                          )}
                          {onDelete && (
                            <button className="action-btn delete" onClick={() => onDelete(row)} aria-label="O'chirish">
                              <Trash2 size={15} />
                            </button>
                          )}
                        </>
                      )}
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {!loading && (
        <Pagination currentPage={currentPage} totalPages={totalPages} onPageChange={setPage} />
      )}
    </div>
  );
};

export default DataTable;
