"use client"

import { motion } from "framer-motion"

interface Column {
  key: string
  header: string
  className?: string
}

interface DataTableProps {
  columns: Column[]
  data: Record<string, string | number | React.ReactNode>[]
  className?: string
}

export function DataTable({ columns, data, className = "" }: DataTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`overflow-x-auto ${className}`}
    >
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b border-border/50">
            {columns.map((col, i) => (
              <th
                key={col.key}
                className={`px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground ${col.className || ""}`}
              >
                <motion.span
                  initial={{ opacity: 0, y: -10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.05 }}
                >
                  {col.header}
                </motion.span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, rowIndex) => (
            <motion.tr
              key={rowIndex}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: rowIndex * 0.05 }}
              className="border-b border-border/30 hover:bg-secondary/30 transition-colors"
            >
              {columns.map((col) => (
                <td
                  key={col.key}
                  className={`px-4 py-3 text-sm text-foreground/90 ${col.className || ""}`}
                >
                  {row[col.key]}
                </td>
              ))}
            </motion.tr>
          ))}
        </tbody>
      </table>
    </motion.div>
  )
}
