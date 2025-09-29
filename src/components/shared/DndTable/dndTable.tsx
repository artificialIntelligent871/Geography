import React, { useState, useEffect, useRef } from "react";
import {
  Table,
  TableHeader,
  TableBody,
  TableHead,
  TableRow,
  TableCell,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Pencil,
  Trash,
  ChevronUp,
  ChevronDown,
  GripVertical,
  CheckCircle2,
  XCircle,
  Trophy,
  ThumbsDown,
  KeyRound,
  EyeIcon,
  ArrowUpDown,
} from "lucide-react";

import { DndProvider, useDrag, useDrop } from "react-dnd";
import { HTML5Backend } from "react-dnd-html5-backend";

import { SpinnerIcon } from "../Icons";
import FormCheckbox from "../Form/FormCheckbox/FormCheckbox";
import Pagination from "../Pagination/Pagination";
import { getUserPermission } from "@/features/selectors/auth.selector";
import { useSelector } from "react-redux";
import {
  Tooltip,
  TooltipTrigger,
  TooltipContent,
} from "@/components/ui/tooltip";

interface TableProps<T extends Record<string, unknown>> {
  tableData?: T[];
  columns?: Partial<Record<keyof T, string>>;
  primaryKey: keyof T;
  onEdit?: (item: T) => void;
  onDelete?: (item: T) => void;
  moduleKey?: string;
  paginationDetails?: PaginationFilter & {
    sortBy?: string;
    sortOrder?: "asc" | "desc";
  };
  setPaginationFilter?: (
    filter: PaginationFilter & {
      sortBy?: string;
      sortOrder?: "asc" | "desc";
    },
  ) => void;
  isLoading?: boolean;
  isActionButton?: boolean | ((item: T) => boolean);
  additionalButton?: React.ReactNode;
  onAdditionButton?: (item: T) => void;
  customActions?: (row: T) => {
    headers: { title: string; width: number }[];
    cells: React.ReactNode[];
  };
  showIndexColumn?: boolean;
  multiSelect?: boolean;
  selectedValue?: T[] | T;
  handleChange?: (selected: T[] | T) => void;
  localStorageId: string;
  onOrderUpdate?: (updatedItem: { id: string; index: number }) => void;
  resetButtonConfig?: {
    text: string;
    variant?:
      | "default"
      | "destructive"
      | "outline"
      | "secondary"
      | "ghost"
      | "link";
    className?: string;
  };
  winLossActions?: (item: T) => {
    isWin: boolean;
    isLoss: boolean;
    onSetWin: () => void;
    onRemoveWin: () => void;
    onSetLoss: () => void;
    onRemoveLoss: () => void;
  };
  defaultActions?: (item: T) => {
    isDefault: boolean;
    onSetDefault: () => void;
    onRemoveDefault: () => void;
  };
  extraActions?: (item: T) => React.ReactNode;
  viewButton?: boolean;
  showViewButton?: boolean;
  onViewButton?: (item: T) => void;
  sortableColumns?: string[];
}
interface ResizableTableProps {
  children: React.ReactNode;
}
interface ResizableTableHeaderProps {
  children: React.ReactNode;
}
interface ResizableTableHeadProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
  onClick?: () => void;
}
interface DraggableRowProps {
  id: string;
  index: number;
  moveRow: (dragIndex: number, hoverIndex: number) => void;
  children: React.ReactNode; // Add this line
  onOrderUpdate?: (updatedItem: { id: string; index: number }) => void;
}

const DND_ITEM_TYPE = "ROW";
const DEFAULT_COLUMN_WIDTH = 150;

const ResizableTable = ({ children }: ResizableTableProps) => {
  return (
    <Table className="w-full border-collapse table-fixed">{children}</Table>
  );
};

const ResizableTableHeader = ({ children }: ResizableTableHeaderProps) => {
  return <TableHeader className="relative">{children}</TableHeader>;
};

const ResizableTableHead = ({
  children,
  style,
  className,
  onClick,
}: ResizableTableHeadProps) => {
  return (
    <TableHead
      style={style}
      className={`relative select-none ${className || ""}`}
      onClick={onClick}
    >
      <div className="flex items-center justify-between">{children}</div>
    </TableHead>
  );
};

function DraggableRow({
  id,
  index,
  moveRow,
  children,
  onOrderUpdate,
}: DraggableRowProps) {
  const ref = useRef<HTMLTableRowElement>(null);

  const [{ isDragging }, drag] = useDrag({
    type: DND_ITEM_TYPE,
    item: () => ({ id, index }),
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  });

  const [, drop] = useDrop({
    accept: DND_ITEM_TYPE,
    hover(item: { id: number; index: number }, monitor) {
      if (!ref.current) return;

      const dragIndex = item.index;
      const hoverIndex = index;

      if (dragIndex === hoverIndex) return;

      const hoverBoundingRect = ref.current?.getBoundingClientRect();
      const hoverMiddleY =
        (hoverBoundingRect.bottom - hoverBoundingRect.top) / 2;
      const clientOffset = monitor.getClientOffset();
      const hoverClientY = clientOffset!.y - hoverBoundingRect.top;

      if (dragIndex < hoverIndex && hoverClientY < hoverMiddleY) return;
      if (dragIndex > hoverIndex && hoverClientY > hoverMiddleY) return;

      moveRow(dragIndex, hoverIndex);
      item.index = hoverIndex;
    },
    drop(item: { id: number; index: number }) {
      if (onOrderUpdate) {
        onOrderUpdate({ id: String(item.id), index: item.index });
      }
    },
  });

  drag(drop(ref));

  return (
    <TableRow
      ref={ref}
      className={`cursor-move ${isDragging ? "opacity-50" : "opacity-100"}`}
    >
      {children}
    </TableRow>
  );
}

const DndTable = <T extends Record<string, unknown>>({
  tableData = [],
  columns = {},
  primaryKey,
  onEdit,
  onDelete,
  customActions,
  paginationDetails,
  setPaginationFilter,
  isLoading = false,
  isActionButton = false,
  additionalButton,
  onAdditionButton,
  viewButton = false,
  showViewButton = false, // default: hidden
  onViewButton,
  showIndexColumn = false,
  multiSelect,
  selectedValue = [],
  handleChange,
  onOrderUpdate,
  moduleKey = "",
  winLossActions,
  defaultActions,
  extraActions,
  sortableColumns,
}: TableProps<T>) => {
  const [rows, setRows] = useState<T[]>(tableData);
  const tableRef = useRef<HTMLDivElement>(null);

  const permission = useSelector(getUserPermission)?.[moduleKey];

  const columnKeys = Object.keys(columns ?? {});
  const showCheckboxes = multiSelect || (!!selectedValue && !!handleChange);

  useEffect(() => {
    setRows(tableData);
  }, [tableData]);

  const moveRow = (dragIndex: number, hoverIndex: number) => {
    setRows((prevRows) => {
      const updatedRows = [...prevRows];
      const [movedRow] = updatedRows.splice(dragIndex, 1);
      updatedRows.splice(hoverIndex, 0, movedRow);

      // if (onOrderUpdate) {
      //   onOrderUpdate({
      //     id: String(movedRow[primaryKey]),
      //     index: hoverIndex
      //   });
      // }

      return updatedRows;
    });
  };

  const handleCheckboxChange = (item: T, isChecked: boolean) => {
    const selectedItems = Array.isArray(selectedValue) ? selectedValue : [];

    if (multiSelect) {
      const updatedSelection = isChecked
        ? [...selectedItems, item]
        : selectedItems.filter(
            (selected) => selected[primaryKey] !== item[primaryKey],
          );
      handleChange?.(updatedSelection);
    } else {
      if (isChecked) handleChange?.(item);
    }
  };

  // Add sorting logic similar to DataTable
  const handleSort = (columnKey: string) => {
    if (
      !sortableColumns ||
      !sortableColumns.includes(columnKey) ||
      !setPaginationFilter
    )
      return;

    const currentSortBy = paginationDetails?.sortBy;
    const currentSortOrder = paginationDetails?.sortOrder || "asc";

    let newSortOrder: "asc" | "desc" = "asc";

    if (currentSortBy === columnKey) {
      newSortOrder = currentSortOrder === "asc" ? "desc" : "asc";
    } else {
      newSortOrder = "asc";
    }

    setPaginationFilter({
      ...paginationDetails,
      sortBy: columnKey,
      sortOrder: newSortOrder,
      currentPage: 1,
    });
  };

  const getSortIcon = (columnKey: string) => {
    if (!sortableColumns || !sortableColumns.includes(columnKey)) return null;

    const currentSortBy = paginationDetails?.sortBy;
    const currentSortOrder = paginationDetails?.sortOrder;

    if (currentSortBy === columnKey) {
      return currentSortOrder === "asc" ? (
        <ChevronUp className="w-4 h-4 ml-1" />
      ) : (
        <ChevronDown className="w-4 h-4 ml-1" />
      );
    }

    return <ArrowUpDown className="w-4 h-4 ml-1 opacity-50" />;
  };

  return (
    <Card className="w-full p-2 mb-5 overflow-hidden">
      <div
        className="overflow-x-auto max-h-[calc(100svh-183px)] tb:max-h-[calc(100svh-260px)] w-full"
        ref={tableRef}
        style={{ overflowX: "auto" }}
      >
        <div style={{ minWidth: "100%" }}>
          <DndProvider backend={HTML5Backend}>
            <ResizableTable>
              <ResizableTableHeader>
                <TableRow>
                  <ResizableTableHead
                    style={{ width: "40px" }}
                    children={undefined}
                  >
                    {/* Drag handle column */}
                  </ResizableTableHead>
                  {showCheckboxes && (
                    <ResizableTableHead
                      style={{ width: "40px" }}
                      children={undefined}
                    >
                      {/* Checkbox column */}
                    </ResizableTableHead>
                  )}
                  {showIndexColumn && (
                    <ResizableTableHead style={{ width: "80px" }}>
                      #
                    </ResizableTableHead>
                  )}
                  {columnKeys.map((clm, i) => (
                    <ResizableTableHead
                      key={clm + i}
                      style={{ width: `${DEFAULT_COLUMN_WIDTH}px` }}
                      className={
                        sortableColumns && sortableColumns.includes(clm)
                          ? "cursor-pointer select-none"
                          : ""
                      }
                      onClick={() => handleSort(clm)}
                    >
                      <div className="flex items-center">
                        {columns[clm]}
                        {getSortIcon(clm)}
                      </div>
                    </ResizableTableHead>
                  ))}
                  {customActions && (
                    <>
                      {customActions(rows[0] || {}).headers.map(
                        (header, index) => (
                          <ResizableTableHead
                            key={`custom-header-${index}`}
                            style={{
                              width: `${header.width}px`,
                              minWidth: `${header.width}px`,
                              maxWidth: `${header.width}px`,
                            }}
                          >
                            {header.title}
                          </ResizableTableHead>
                        ),
                      )}
                    </>
                  )}
                  {isActionButton && (
                    <ResizableTableHead
                      style={{ width: "100px" }}
                      className="sticky right-0 z-10 bg-primary text-white px-2 py-2 text-xs md:text-sm"
                    >
                      Actions
                    </ResizableTableHead>
                  )}
                </TableRow>
              </ResizableTableHeader>
              <TableBody>
                {isLoading ? (
                  <TableRow>
                    <TableCell colSpan={10} className="py-6">
                      <div className="flex justify-center items-center h-20">
                        <div className="animate-spin">
                          <SpinnerIcon />
                        </div>
                      </div>
                    </TableCell>
                  </TableRow>
                ) : rows.length ? (
                  rows.map((item, index) => (
                    <DraggableRow
                      key={item[primaryKey] as React.Key}
                      id={String(item[primaryKey])}
                      index={index}
                      moveRow={moveRow}
                      onOrderUpdate={onOrderUpdate}
                    >
                      <TableCell style={{ width: "40px" }}>
                        <GripVertical className="w-6 h-6 text-gray-500 cursor-grab" />
                      </TableCell>
                      {showCheckboxes && (
                        <TableCell style={{ width: "40px" }}>
                          <FormCheckbox
                            id={`${String(item[primaryKey])}-checkbox`}
                            onChange={(e) =>
                              handleCheckboxChange(item, e.target.checked)
                            }
                            checked={
                              multiSelect
                                ? (selectedValue as T[]).some(
                                    (selected) =>
                                      selected[primaryKey] === item[primaryKey],
                                  )
                                : (selectedValue as T)?.[primaryKey] ===
                                  item[primaryKey]
                            }
                          />
                        </TableCell>
                      )}
                      {showIndexColumn && (
                        <TableCell
                          style={{ width: "80px" }}
                          className="text-center p-0"
                        >
                          <div className="flex flex-col items-center gap-0">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-5 w-5"
                              onClick={() => moveRow(index, index - 1)}
                              disabled={index === 0}
                            >
                              <ChevronUp className="h-3 w-3" />
                            </Button>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-5 w-5"
                              onClick={() => moveRow(index, index + 1)}
                              disabled={index === rows.length - 1}
                            >
                              <ChevronDown className="h-3 w-3" />
                            </Button>
                          </div>
                        </TableCell>
                      )}
                      {columnKeys.map((clm) => (
                        <TableCell
                          key={`${item[primaryKey]}_${clm}`}
                          className="whitespace-normal break-words"
                          style={{
                            width: `${DEFAULT_COLUMN_WIDTH}px`,
                            minWidth: `${DEFAULT_COLUMN_WIDTH}px`,
                            maxWidth: `${DEFAULT_COLUMN_WIDTH}px`,
                          }}
                        >
                          {String(item[clm] || " - ")}
                        </TableCell>
                      ))}
                      {customActions && (
                        <>
                          {customActions(item).cells.map((cell, index) => (
                            <TableCell
                              key={`custom-cell-${index}`}
                              style={{
                                width: `${customActions(rows[0] || {}).headers[index].width}px`,
                                minWidth: `${customActions(rows[0] || {}).headers[index].width}px`,
                                maxWidth: `${customActions(rows[0] || {}).headers[index].width}px`,
                              }}
                              className="mx-5"
                            >
                              {cell}
                            </TableCell>
                          ))}
                        </>
                      )}
                      {isActionButton && (
                        <TableCell
                          style={{ width: "100px" }}
                          className="text-left sticky right-0 z-10 bg-white whitespace-nowrap px-2 py-2"
                        >
                          <div className="flex gap-1 items-center justify-end flex-nowrap">
                            {/* Render extraActions FIRST */}
                            {extraActions?.(item)}
                            {/* Default/Remove Default */}
                            {defaultActions &&
                              (() => {
                                const {
                                  isDefault,
                                  onSetDefault,
                                  onRemoveDefault,
                                } = defaultActions(item);
                                return isDefault ? (
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        variant="destructive"
                                        size="sm"
                                        className="h-8 w-8 p-0"
                                        onClick={onRemoveDefault}
                                      >
                                        <XCircle className="w-4 h-4" />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>
                                      Remove Default
                                    </TooltipContent>
                                  </Tooltip>
                                ) : (
                                  <Tooltip>
                                    <TooltipTrigger asChild>
                                      <Button
                                        variant="outline"
                                        size="sm"
                                        className="h-8 w-8 p-0"
                                        onClick={onSetDefault}
                                      >
                                        <CheckCircle2 className="w-4 h-4" />
                                      </Button>
                                    </TooltipTrigger>
                                    <TooltipContent>Set Default</TooltipContent>
                                  </Tooltip>
                                );
                              })()}
                            {/* Win/Loss Actions */}
                            {winLossActions &&
                              (() => {
                                const {
                                  isWin,
                                  isLoss,
                                  onSetWin,
                                  onRemoveWin,
                                  onSetLoss,
                                  onRemoveLoss,
                                } = winLossActions(item);
                                return (
                                  <>
                                    {/* Win/Remove Win */}
                                    {isWin ? (
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <Button
                                            variant="destructive"
                                            size="sm"
                                            className="h-8 w-8 p-0"
                                            onClick={onRemoveWin}
                                          >
                                            <Trophy className="w-4 h-4 text-yellow-500" />
                                          </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                          Remove Win
                                        </TooltipContent>
                                      </Tooltip>
                                    ) : (
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-8 w-8 p-0"
                                            onClick={onSetWin}
                                          >
                                            <Trophy className="w-4 h-4" />
                                          </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>Set Win</TooltipContent>
                                      </Tooltip>
                                    )}
                                    {/* Loss/Remove Loss */}
                                    {isLoss ? (
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <Button
                                            variant="destructive"
                                            size="sm"
                                            className="h-8 w-8 p-0"
                                            onClick={onRemoveLoss}
                                          >
                                            <ThumbsDown className="w-4 h-4 text-red-500" />
                                          </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                          Remove Loss
                                        </TooltipContent>
                                      </Tooltip>
                                    ) : (
                                      <Tooltip>
                                        <TooltipTrigger asChild>
                                          <Button
                                            variant="outline"
                                            size="sm"
                                            className="h-8 w-8 p-0"
                                            onClick={onSetLoss}
                                          >
                                            <ThumbsDown className="w-4 h-4" />
                                          </Button>
                                        </TooltipTrigger>
                                        <TooltipContent>
                                          Set Loss
                                        </TooltipContent>
                                      </Tooltip>
                                    )}
                                  </>
                                );
                              })()}
                            {/* Permission button (additionalButton) - MOVE HERE BEFORE EDIT */}
                            {additionalButton && permission?.Edit && (
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 w-8 p-0"
                                    onClick={() => onAdditionButton?.(item)} // Use optional chaining
                                  >
                                    <KeyRound className="w-4 h-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>Permission</TooltipContent>
                              </Tooltip>
                            )}
                            {/* Edit button */}
                            {(typeof isActionButton === "function"
                              ? isActionButton(item)
                              : true) &&
                              permission?.Edit && (
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="h-8 w-8 p-0"
                                      onClick={() => onEdit && onEdit(item)}
                                    >
                                      <Pencil className="w-4 h-4" />
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>Edit</TooltipContent>
                                </Tooltip>
                              )}
                            {/* Delete button */}
                            {(typeof isActionButton === "function"
                              ? isActionButton(item)
                              : true) &&
                              permission?.Delete && (
                                <Tooltip>
                                  <TooltipTrigger asChild>
                                    <Button
                                      variant="outline"
                                      size="sm"
                                      className="h-8 w-8 p-0 text-red-600"
                                      onClick={() => onDelete && onDelete(item)}
                                    >
                                      <Trash className="w-4 h-4" />
                                    </Button>
                                  </TooltipTrigger>
                                  <TooltipContent>Delete</TooltipContent>
                                </Tooltip>
                              )}
                            {/* View button */}
                            {showViewButton && viewButton && (
                              <Tooltip>
                                <TooltipTrigger asChild>
                                  <Button
                                    variant="outline"
                                    size="sm"
                                    className="h-8 w-8 p-0"
                                    onClick={() => onViewButton?.(item)} // Use optional chaining
                                  >
                                    <EyeIcon className="w-4 h-4" />
                                  </Button>
                                </TooltipTrigger>
                                <TooltipContent>View</TooltipContent>
                              </Tooltip>
                            )}
                          </div>
                        </TableCell>
                      )}
                    </DraggableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={10} className="text-center">
                      No Data Available
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </ResizableTable>
          </DndProvider>
        </div>
      </div>
      {paginationDetails && (
        <div className="pt-4">
          <Pagination
            paginationDetails={paginationDetails}
            setPaginationFilter={setPaginationFilter}
          />
        </div>
      )}
    </Card>
  );
};

export default DndTable;
