import { useState } from "react";

export default function DataTable({ columns, data, footer, footerMergeUntil, footerAlign }) {
    const [query, setQuery] = useState("");

    const filtered = data.filter((row) => {
        const searchableText = Object.values(row)
            .filter((v) => typeof v === "string" || typeof v === "number")
            .join(" ")
            .toLowerCase();

        return searchableText.includes(query.toLowerCase());
    });

    return (
        <div className="bg-white p-4 shadow rounded-xl border">
            <div className="mb-4">
                <input
                    type="text"
                    placeholder="Search..."
                    className="w-full p-2 rounded border"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                />
            </div>

            <table className="w-full border-collapse">
                <thead>
                    <tr className="bg-blue-50">
                        {columns.map((col) => (
                            <th key={col.key} className="border p-2 text-left font-semibold">
                                {col.label}
                            </th>
                        ))}
                    </tr>
                </thead>

                <tbody>
                    {filtered.map((row, index) => (
                        <tr key={index} className="hover:bg-blue-100">
                            {columns.map((col) => (
                                <td key={col.key} className="border p-2">
                                    {row[col.key]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
                {footer && (
                    <tfoot>
                        <tr className="bg-blue-50">
                            {(() => {
                                const footerCellClass = `border p-2 font-semibold${footerAlign === 'center' ? ' text-center' : ''}`;
                                if (!footerMergeUntil) {
                                    return columns.map((col) => (
                                        <td key={col.key} className={footerCellClass}>
                                            {footer[col.key] ?? ''}
                                        </td>
                                    ));
                                }

                                const startIndex = columns.findIndex((col) => footer[col.key] !== undefined && footer[col.key] !== '');
                                const endIndex = columns.findIndex((col) => col.key === footerMergeUntil);

                                if (startIndex === -1 || endIndex === -1 || endIndex < startIndex) {
                                    return columns.map((col) => (
                                        <td key={col.key} className={footerCellClass}>
                                            {footer[col.key] ?? ''}
                                        </td>
                                    ));
                                }

                                const cells = [];
                                const mergedContent = footer[columns[startIndex].key] ?? '';
                                cells.push(
                                    <td key={`merged-${columns[startIndex].key}`} colSpan={endIndex - startIndex + 1} className={footerCellClass}>
                                        {mergedContent}
                                    </td>
                                );

                                for (let i = endIndex + 1; i < columns.length; i++) {
                                    const col = columns[i];
                                    cells.push(
                                        <td key={col.key} className={footerCellClass}>
                                            {footer[col.key] ?? ''}
                                        </td>
                                    );
                                }

                                return cells;
                            })()}
                        </tr>
                    </tfoot>
                )}
            </table>
        </div>
    );
}
