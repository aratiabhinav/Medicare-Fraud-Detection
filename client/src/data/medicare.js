export const demoAnalysis = {
    metrics: {
        accuracy: 94.8,
        f1: 91.6,
        auc: 96.1,
    },
    trends: [
        { time: "08:00", accuracy: 90.2, f1: 86.4, auc: 91.5 },
        { time: "09:30", accuracy: 91.8, f1: 88.1, auc: 92.6 },
        { time: "11:00", accuracy: 92.9, f1: 89.4, auc: 93.8 },
        { time: "12:30", accuracy: 93.7, f1: 90.7, auc: 94.9 },
        { time: "14:00", accuracy: 94.8, f1: 91.6, auc: 96.1 },
    ],
    predictions: [
        { id: "MC-1042", provider: "Sunrise Internal Care", claimType: "Outpatient", region: "Florida", score: 0.91, label: "Fraud" },
        { id: "MC-1043", provider: "North Harbor Clinic", claimType: "Inpatient", region: "Texas", score: 0.17, label: "Non-Fraud" },
        { id: "MC-1044", provider: "Bluewave Diagnostic Group", claimType: "DME", region: "California", score: 0.82, label: "Fraud" },
        { id: "MC-1045", provider: "Green Valley Associates", claimType: "Home Health", region: "Ohio", score: 0.24, label: "Non-Fraud" },
        { id: "MC-1046", provider: "Pioneer Specialty Partners", claimType: "Physician", region: "New York", score: 0.67, label: "Fraud" },
    ],
    analytics: {
        modelStatus: "Monitoring live submissions",
        dataset: "CMS claims + provider reference set",
        recordsProcessed: 18240,
        trainingWindow: "Rolling 90-day refresh",
        lastTrained: "Today, 07:45 AM",
    },
};
