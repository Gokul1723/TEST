
import { parse } from 'tldts';

export function DateDifference(startDateStr, endDateStr) {
    const startDate = new Date(startDateStr);
    const endDate = new Date(endDateStr);
    const timeDiff = endDate.getTime() - startDate.getTime();
    return Math.ceil(timeDiff / (1000 * 60 * 60 * 24));
}

export function FormatToLongDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
}

export function calculateProratedCharge(
    oldPlanPrice,
    oldPlanStartDate,
    oldPlanEndDate,
    newPlanPrice,
    switchDate = new Date()
) {
    const start = new Date(oldPlanStartDate);
    const end = new Date(oldPlanEndDate);
    const now = new Date(switchDate);

    if (now >= end) {
        console.error('Plan already expired')
        return {};
    }

    const totalTime = end - start;
    const unusedTime = end - now;

    const totalDays = totalTime / (1000 * 60 * 60 * 24);
    const unusedDays = unusedTime / (1000 * 60 * 60 * 24);

    const unusedRatio = unusedDays / totalDays;
    const credit = (oldPlanPrice * unusedRatio).toFixed(2);

    const totalCharge = (newPlanPrice - credit).toFixed(2);

    return {
        unUsedDays: unusedDays.toFixed(2),
        credit,
        totalCharge
    };
}

export function generateOrgNameFromEmail(email) {
    const domain = email.split('@')[1]?.toLowerCase();
    if (!domain) return null;

    const parsed = parse(domain);
    if (!parsed || !parsed.domainWithoutSuffix) {
        return null;
    }

    const org = parsed.domainWithoutSuffix;
    return org.toLowerCase();
}