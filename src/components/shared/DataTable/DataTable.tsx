import React from "react";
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
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
import {
  Pencil,
  Trash,
  ChevronUp,
  ChevronDown,
  KeyRound,
  EyeIcon,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import Pagination from "../Pagination/Pagination";
import FormCheckbox from "../Form/FormCheckbox/FormCheckbox";
import { SpinnerIcon } from "../Icons";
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
  onRowClick?: (item: T) => void;
  canDelete?: (item: T) => boolean;
  paginationDetails?: PaginationFilter & {
    sortBy?: string;
    sortOrder?: "asc" | "desc";
  };
  setPaginationFilter?: (
    filter: PaginationFilter & {
      sortBy?: string;
      sortOrder?: "asc" | "desc";
    }
  ) => void;
  isLoading?: boolean;
  isActionButton?: (item: T) => boolean;
  additionalButton?: React.ReactNode;
  viewButton?: React.ReactNode;
  onAdditionButton?: (item: T) => void;
  isEditDelete?: boolean;
  onViewButton?: (item: T) => void;
  detailPageLink?: string;
  detailsPage?: boolean;
  onMoveRowUp?: (index: number) => void;
  onMoveRowDown?: (index: number) => void;
  showIndexColumn?: boolean;
  customActions?: (row: T) => React.ReactNode;
  multiSelect?: boolean;
  selectedValue?: T[] | T;
  onCheckbox?: (selectedItems: T[]) => void;
  handleChange?: (selected: T[] | T) => void;
  localStorageId?: string;
  dropdownColumns?: Record<
    string,
    {
      options: { label: string; value: string }[];
      onChange: (item: T, value: string) => void;
    }
  >;
  sortableColumns?: string[];
  onToggleActive?: (item: T) => void;
  showActiveToggle?: boolean;
}

const TableData = <T extends Record<string, unknown>>({
  tableData = [],
  columns = {},
  primaryKey,
  onEdit,
  onDelete,
  onRowClick,
  canDelete,
  customActions,
  paginationDetails,
  setPaginationFilter,
  isLoading = false,
  isActionButton,
  onAdditionButton = () => {},
  onViewButton = () => {},
  additionalButton,
  viewButton,
  onMoveRowUp,
  onMoveRowDown,
  showIndexColumn = false,
  multiSelect = false,
  selectedValue = [],
  handleChange,
  onCheckbox,
  isEditDelete = true,
  dropdownColumns = {},
  sortableColumns = [],
  onToggleActive,
  showActiveToggle = false,
}: TableProps<T>) => {
  const columnKeys = Object.keys(columns ?? {});

  const showCheckboxes =
    multiSelect || (!!selectedValue && !!handleChange && !!onCheckbox);

  const handleCheckboxChange = (item: T, isChecked: boolean) => {
    const selectedItems = Array.isArray(selectedValue) ? selectedValue : [];

    if (multiSelect) {
      const updatedSelection = isChecked
        ? [...selectedItems, item]
        : selectedItems.filter((selected) => {
            const selectedId =
              typeof selected === "object" && selected !== null
                ? selected[primaryKey]
                : selected;
            return selectedId !== item[primaryKey];
          });

      handleChange?.(updatedSelection);
      onCheckbox?.(updatedSelection);
    } else {
      if (isChecked) {
        handleChange?.(item);
        onCheckbox?.([item]);
      } else {
        handleChange?.([] as T[]);
        onCheckbox?.([]);
      }
    }
  };

  const handleRowClickOrCheckbox = (item: T) => {
    if (onRowClick) {
      onRowClick(item);
    } else if (showCheckboxes) {
      const isCurrentlySelected = multiSelect
        ? Array.isArray(selectedValue) &&
          selectedValue.some((selected) => {
            const selectedId =
              typeof selected === "object" && selected !== null
                ? selected[primaryKey]
                : selected;
            return selectedId === item[primaryKey];
          })
        : (selectedValue as T)?.[primaryKey] === item[primaryKey];

      handleCheckboxChange(item, !isCurrentlySelected);
    }
  };

  const handleSort = (columnKey: string) => {
    if (!sortableColumns.includes(columnKey) || !setPaginationFilter) return;

    const currentSortBy = paginationDetails?.sortBy;
    const currentSortOrder = paginationDetails?.sortOrder || "asc";
    const newSortOrder: "asc" | "desc" =
      currentSortBy === columnKey && currentSortOrder === "asc"
        ? "desc"
        : "asc";

    setPaginationFilter({
      ...paginationDetails,
      sortBy: columnKey,
      sortOrder: newSortOrder,
      currentPage: 1,
    });
  };

  const getSortIcon = (columnKey: string) => {
    if (!sortableColumns.includes(columnKey)) return null;

    const { sortBy, sortOrder } = paginationDetails || {};
    if (sortBy === columnKey) {
      return sortOrder === "asc" ? (
        <ArrowUp className="w-4 h-4 ml-1" />
      ) : (
        <ArrowDown className="w-4 h-4 ml-1" />
      );
    }

    return <ArrowUpDown className="w-4 h-4 ml-1 opacity-50" />;
  };

  const getActiveState = (item: T) =>
    (item as { isDeactivated?: boolean }).isDeactivated;

  return (
    <Card className="w-full p-2 mb-5">
      <div className="overflow-x-auto">
        <Table className="w-full">
          <TableHeader>
            <TableRow>
              {showCheckboxes && <TableHead className="w-[40px] pl-6" />}
              {showIndexColumn && <TableHead className="w-[80px]">#</TableHead>}

              {columnKeys.map((clm, index) => (
                <TableHead
                  key={clm}
                  className={`${
                    clm === "srNo"
                      ? "w-[40px] pl-6"
                      : index === 1
                        ? "min-w-[150px] pl-8"
                        : "min-w-[150px]"
                  } ${
                    sortableColumns.includes(clm)
                      ? "cursor-pointer select-none"
                      : ""
                  }`}
                  onClick={() => handleSort(clm)}
                >
                  <div className="flex items-center">
                    {columns[clm]}
                    {getSortIcon(clm)}
                  </div>
                </TableHead>
              ))}
              <TableHead className="w-[100px] sticky right-0 text-left pr-6 bg-primary">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={
                    columnKeys.length +
                    (showCheckboxes ? 1 : 0) +
                    (showIndexColumn ? 1 : 0) +
                    1
                  }
                >
                  <div className="flex justify-center items-center h-20">
                    <div className="animate-spin">
                      <SpinnerIcon />
                    </div>
                  </div>
                </TableCell>
              </TableRow>
            ) : tableData.length ? (
              tableData.map((item, index) => (
                <TableRow
                  key={item[primaryKey] as React.Key}
                  className={`${
                    onRowClick || showCheckboxes ? "cursor-pointer" : ""
                  } ${
                    onRowClick || showCheckboxes
                      ? "hover:bg-gray-100"
                      : "hover:bg-gray-50"
                  } ${index % 2 === 0 ? "bg-gray-25" : "bg-white"} ${
                    getActiveState(item) ? "bg-gray-200 hover:bg-gray-300" : ""
                  }`}
                  onClick={() => handleRowClickOrCheckbox(item)}
                >
                  {showCheckboxes && (
                    <TableCell
                      className="text-center p-0 whitespace-nowrap pl-6"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <FormCheckbox
                        id={`${String(item[primaryKey])}-checkbox`}
                        className="w-[19px] aspect-square tb:w-[18px]"
                        containerClass="p-2 tb:p-3 mt-0 tb:mt-0"
                        onChange={(e) =>
                          handleCheckboxChange(item, e.target.checked)
                        }
                        checked={
                          multiSelect
                            ? Array.isArray(selectedValue) &&
                              selectedValue.some((selected) => {
                                const selectedId =
                                  typeof selected === "object" &&
                                  selected !== null
                                    ? selected[primaryKey]
                                    : selected;
                                return selectedId === item[primaryKey];
                              })
                            : (selectedValue as T)?.[primaryKey] ===
                              item[primaryKey]
                        }
                      />
                    </TableCell>
                  )}

                  {showIndexColumn && (
                    <TableCell
                      className="text-center p-0"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <div className="flex flex-col items-center gap-0">
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-5 w-5"
                          onClick={() => onMoveRowUp?.(index)}
                          disabled={index === 0}
                        >
                          <ChevronUp className="h-3 w-3" />
                        </Button>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-5 w-5"
                          onClick={() => onMoveRowDown?.(index)}
                          disabled={index === tableData.length - 1}
                        >
                          <ChevronDown className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  )}

                  {columnKeys.map((clm, idx) => (
                    <TableCell
                      key={`${item[primaryKey]}_${clm}`}
                      className={`whitespace-nowrap ${
                        clm === "srNo"
                          ? "pl-6 pr-4"
                          : idx === 1
                            ? "pl-8 pr-4"
                            : "px-4"
                      }`}
                    >
                      {dropdownColumns[clm] ? (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 min-w-[100px] justify-between"
                            >
                              {String(item[clm] || "Select")}
                              <ChevronDown className="w-4 h-4 ml-2" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="start">
                            {dropdownColumns[clm].options.map((option) => (
                              <DropdownMenuItem
                                key={option.value}
                                onClick={() =>
                                  dropdownColumns[clm].onChange(
                                    item,
                                    option.value
                                  )
                                }
                              >
                                {option.label}
                              </DropdownMenuItem>
                            ))}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      ) : (
                        String(item[clm] || " - ")
                      )}
                    </TableCell>
                  ))}

                  <TableCell
                    className="text-left sticky right-0 pr-6 bg-white"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex gap-1 items-center justify-start">
                      {isEditDelete && isActionButton?.(item) && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => onEdit?.(item)}
                            >
                              <Pencil className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Edit</TooltipContent>
                        </Tooltip>
                      )}
                      {isEditDelete &&
                        isActionButton?.(item) &&
                        (!canDelete || canDelete(item)) && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                variant="outline"
                                size="sm"
                                className="h-8 w-8 p-0 text-red-600"
                                onClick={() => onDelete?.(item)}
                              >
                                <Trash className="w-4 h-4" />
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>Delete</TooltipContent>
                          </Tooltip>
                        )}
                      {showActiveToggle &&
                        isActionButton?.(item) &&
                        (!canDelete || canDelete(item)) && (
                          <Tooltip>
                            <TooltipTrigger asChild>
                              <Button
                                size="sm"
                                className={`h-8 w-auto px-2 ${
                                  getActiveState(item)
                                    ? "bg-primary hover:bg-primary"
                                    : "bg-red-700/80 hover:bg-red-700"
                                }`}
                                onClick={() => onToggleActive?.(item)}
                              >
                                {getActiveState(item) ? "Active" : "Inactive"}
                              </Button>
                            </TooltipTrigger>
                            <TooltipContent>
                              {getActiveState(item)
                                ? "Set Inactive"
                                : "Set Active"}
                            </TooltipContent>
                          </Tooltip>
                        )}
                      {customActions?.(item)}
                      {additionalButton && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => onAdditionButton(item)}
                            >
                              <KeyRound className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>Permission</TooltipContent>
                        </Tooltip>
                      )}
                      {viewButton && (
                        <Tooltip>
                          <TooltipTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="h-8 w-8 p-0"
                              onClick={() => onViewButton(item)}
                            >
                              <EyeIcon className="w-4 h-4" />
                            </Button>
                          </TooltipTrigger>
                          <TooltipContent>View</TooltipContent>
                        </Tooltip>
                      )}
                    </div>
                  </TableCell>
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={
                    columnKeys.length +
                    (showCheckboxes ? 1 : 0) +
                    (showIndexColumn ? 1 : 0) +
                    1
                  }
                  className="text-center"
                >
                  No Data Available
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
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

export default TableData;
