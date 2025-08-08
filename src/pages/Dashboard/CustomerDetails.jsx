import React, { useState, useMemo, useEffect } from 'react'
import CustomTable from '../../commons/Tables/CustomTable';
import { data } from 'react-router-dom';

function CustomerDetails() {

    const [clientDetails, setClientDetails] = useState([]);
    const columns = useMemo(() => [
        {
            accessorKey: 'clientEmail',
            header: 'Client Email',
            size: 5,
            enableColumnActions: false,
            muiTableHeadCellProps: {
                align: 'center',
            },
        },
        {
            accessorKey: 'appName',
            header: 'App Name',
            size: 5,
            enableColumnActions: false,
            muiTableHeadCellProps: {
                align: 'center',
            },
        },
        {
            accessorKey: 'plan',
            header: 'Plan',
            size: 5,
            enableColumnActions: false,
            muiTableHeadCellProps: {
                align: 'center',
            },
        },
        {
            accessorKey: 'amount',
            header: 'Amount',
            size: 5,
            enableColumnActions: false,
            muiTableHeadCellProps: {
                align: 'center',
            },
            muiTableBodyCellProps: {
                style: {
                    textAlign: 'right',
                },
            },
        },
        {
            accessorKey: 'lastBillingDate',
            header: 'Last Billing Date',
            size: 5,
            enableColumnActions: false,
            muiTableHeadCellProps: {
                align: 'center',
            },
        },
        {
            accessorKey: 'nextBillingDate',
            header: 'Next Billing Date',
            size: 5,
            enableColumnActions: false,
            muiTableHeadCellProps: {
                align: 'center',
            },
        },
        {
            accessorKey: 'promocode',
            header: 'Promocode',
            size: 5,
            enableColumnActions: false,
            muiTableHeadCellProps: {
                align: 'center',
            },
        },
        {
            accessorKey: 'billingFrequency',
            header: 'Billing Frequency',
            size: 5,
            enableColumnActions: false,
            muiTableHeadCellProps: {
                align: 'center',
            },
        },
        {
            accessorKey: 'status',
            header: 'Status',
            size: 5,
            enableColumnActions: false,
            muiTableHeadCellProps: {
                align: 'center',
            },
        },
    ], [clientDetails]);

    useEffect(() => {
        setClientDetails([
            {
                id: 1,
                clientId: 'C001',
                clientEmail: 'client1@example.com',
                appName: 'App Tracker',
                plan: 'Pro',
                amount: 49.99,
                lastBillingDate: '2025-06-01',
                nextBillingDate: '2025-07-01',
                promocode: 'SUMMER20',
                billingFrequency: 'Monthly',
                status: 'Active',
            },
            {
                id: 2,
                clientId: 'C002',
                clientEmail: 'client2@example.com',
                appName: 'Finance Pro',
                plan: 'Basic',
                amount: 19.99,
                lastBillingDate: '2025-06-15',
                nextBillingDate: '2025-07-15',
                promocode: null,
                billingFrequency: 'Monthly',
                status: 'Active',
            },
            {
                id: 3,
                clientId: 'C003',
                clientEmail: 'client3@example.com',
                appName: 'HR Suite',
                plan: 'Enterprise',
                amount: 199.99,
                lastBillingDate: '2025-05-30',
                nextBillingDate: '2025-06-30',
                promocode: 'HR25',
                billingFrequency: 'Monthly',
                status: 'Suspended',
            },
            {
                id: 4,
                clientId: 'C004',
                clientEmail: 'client4@example.com',
                appName: 'SalesPro',
                plan: 'Standard',
                amount: 99.99,
                lastBillingDate: '2025-06-10',
                nextBillingDate: '2025-07-10',
                promocode: 'DEAL10',
                billingFrequency: 'Monthly',
                status: 'Active',
            },
            {
                id: 5,
                clientId: 'C005',
                clientEmail: 'client5@example.com',
                appName: 'Marketing Hub',
                plan: 'Basic',
                amount: 29.99,
                lastBillingDate: '2025-06-20',
                nextBillingDate: '2025-07-20',
                promocode: null,
                billingFrequency: 'Monthly',
                status: 'Canceled',
            },
            {
                id: 6,
                clientId: 'C006',
                clientEmail: 'client6@example.com',
                appName: 'ProjectTime',
                plan: 'Pro',
                amount: 59.99,
                lastBillingDate: '2025-06-05',
                nextBillingDate: '2025-07-05',
                promocode: 'TIME15',
                billingFrequency: 'Monthly',
                status: 'Active',
            },
            {
                id: 7,
                clientId: 'C007',
                clientEmail: 'client7@example.com',
                appName: 'Analytics360',
                plan: 'Standard',
                amount: 79.99,
                lastBillingDate: '2025-06-12',
                nextBillingDate: '2025-07-12',
                promocode: null,
                billingFrequency: 'Monthly',
                status: 'Trial',
            },
            {
                id: 8,
                clientId: 'C008',
                clientEmail: 'client8@example.com',
                appName: 'Invoicer',
                plan: 'Basic',
                amount: 15.00,
                lastBillingDate: '2025-06-22',
                nextBillingDate: '2025-07-22',
                promocode: 'INVOICE5',
                billingFrequency: 'Monthly',
                status: 'Active',
            },
            {
                id: 9,
                clientId: 'C009',
                clientEmail: 'client9@example.com',
                appName: 'TimeTrack',
                plan: 'Pro',
                amount: 45.00,
                lastBillingDate: '2025-06-18',
                nextBillingDate: '2025-07-18',
                promocode: null,
                billingFrequency: 'Monthly',
                status: 'Suspended',
            },
            {
                id: 10,
                clientId: 'C010',
                clientEmail: 'client10@example.com',
                appName: 'SupportDesk',
                plan: 'Enterprise',
                amount: 250.00,
                lastBillingDate: '2025-06-25',
                nextBillingDate: '2025-07-25',
                promocode: 'BIG50',
                billingFrequency: 'Monthly',
                status: 'Active',
            },
        ])
    }, []);

    return (
        <>
            <div className='w-full h-full flex flex-col items-center'>
                <div className='w-[95%] '>
                    <CustomTable
                        columns={columns}
                        data={clientDetails}
                    />
                </div>

            </div>

        </>
    )
}

export default CustomerDetails;
