import { Box, Button, IconButton, Typography } from '@mui/material';
import { TbFileTypePdf } from 'react-icons/tb';
import React, { useState, useEffect } from 'react';
import { MaterialReactTable, useMaterialReactTable } from 'material-react-table';

const CustomTable = ({ columns, data, component, handleExportRows, hours, onTableInstance, key, selectedType }) => {

    const [Hours, setHours] = useState(hours);
    const table = useMaterialReactTable({
        data: data,
        columns: columns,
        enableExpandAll: false,
        enableExpanding: selectedType === 3 || selectedType === 4 || selectedType === 5,
        ...(selectedType === 3 || selectedType === 5 ? {
            columns,
            data: data.length > 0 && data,
            enableExpanding: true,
            getRowCanExpand: (row) => (selectedType === 3 ? !!row.original.comments?.length : !!row.original.tasks?.length),
            renderDetailPanel: ({ row }) => <DetailPanel row={row} />,
            muiTableBodyRowProps: ({ row }) => ({
                sx: {
                    cursor: row.getCanExpand() ? 'pointer' : 'default',
                },
            }),
        } : {
        }),

        displayColumnDefOptions: {
            'mrt-row-expand': {
                size: 30,
                minSize: 30,
                maxSize: 40,
            },
        },
        enableGlobalFilter: ((component !== 'Report') && (component !== 'Project Report') && (component !== 'Project Create') && (component !== 'Allocation') && (component !== "InvoiceReport")),
        enableFullScreenToggle: false,
        enableColumnFilters: false,
        enableDensityToggle: false,
        enableColumnVisibility: false,
        enableHiding: false,
        defaultDisplayColumn: {
            enableColumnOrdering: true,
            enableColumnResizing: true,
            minSize: 100,
        },
        initialState: {
            pagination: { pageSize: 100, pageIndex: 0 },
            sorting: [
                {
                    id: 'comments_Date',
                    desc: true,
                },
            ],
        },
        renderTopToolbarCustomActions: (component === 'Report' || component === 'Allocation' || component === 'Project Report' || component === 'Project Create') ?
            ({ table }) => (
                <Box
                    sx={{
                        display: 'flex',
                        gap: '16px',
                        padding: '8px',
                        flexWrap: 'wrap',
                        justifyContent: 'end',
                        width: '100%',
                        height: '70px',
                        alignItems: 'center'
                    }}
                >
                    <label className='text-[13px] font-[600] text-[#555]' style={{ marginRight: '10px' }}>Total Hours : {Hours}</label>
                </Box>
            ) : (component === "InvoiceReport") ? ({ table }) => (
                <Box
                    sx={{
                        display: 'flex',
                        gap: '16px',
                        padding: '8px',
                        flexWrap: 'wrap',
                        justifyContent: 'end',
                        width: '100%',
                    }}
                >
                    <Button
                        onClick={() =>
                            handleExportRows(table.getPrePaginationRowModel().rows)
                        } startIcon={<TbFileTypePdf />}
                    >
                        generate
                    </Button>
                </Box>
            ) : null,
    });

    useEffect(() => {
        if (onTableInstance) {
            onTableInstance(table);
        }
    }, [table]);

    useEffect(() => {
        if (
            table &&
            (component === 'Report' || component === 'Allocation' || component === 'Project Report' || component === 'Project Create')
        ) {
            const visibleRows = table.getRowModel().rows;
            const filteredRows = selectedType === 4
                ? visibleRows.filter(row => row.depth === 0)
                : visibleRows;
            const totalHours = filteredRows.reduce((sum, row) => {
                const value = row.getValue('Hours');
                if (typeof value === 'number') {
                    return sum + value;
                }
                const floatVal = parseFloat(value);
                return isNaN(floatVal) ? sum : sum + floatVal;
            }, 0);
            const formatted = parseFloat(totalHours.toFixed(2));
            setHours(formatted);
        }
    }, [table?.getRowModel().rows]);

    return (
        <div className={"material_Expand"}>
            <MaterialReactTable
                table={table}
                key={key}
                muiTableHeadCellProps={{
                    sx: {
                        backgroundColor: '#FEE2E2',
                        color: '#991B1B',
                        fontWeight: 600,
                    },
                }}
                muiTableFooterProps={{
                    sx: {
                        backgroundColor: '#f3f4f6', // Footer BG
                        color: '#374151',           // Footer text
                        borderTop: '1px solid #e5e7eb',
                    },
                }}
                muiTablePaginationProps={{
                    rowsPerPageOptions: [5, 10, 20],
                }}
                muiTableBodyRowProps={(row) => ({
                    sx: {
                        fontWeight: row.getValue('project') === 'Total' ? 700 : 'normal',
                    },
                })}
                getSubRows={(row) => row.subRows || []}
            />
        </div>
    );
};

export default CustomTable;