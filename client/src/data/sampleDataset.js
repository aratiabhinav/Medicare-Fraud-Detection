export const sampleDatasetHeaders = [
    "claim_id",
    "provider_name",
    "claim_type",
    "region",
    "claim_amount",
    "diagnosis_code",
    "beneficiary_age",
    "prior_flags",
];
export const sampleDatasetRows = [
    ["MC-2048", "Sunrise Internal Care", "Outpatient", "Florida", "12450.50", "E11.9", "74", "1"],
    ["MC-2049", "North Harbor Clinic", "Inpatient", "Texas", "3820.00", "I10", "66", "0"],
    ["MC-2050", "Bluewave Diagnostic Group", "DME", "California", "9675.25", "J44.9", "71", "2"],
];
export const sampleDatasetCsv = [sampleDatasetHeaders, ...sampleDatasetRows].map((row) => row.join(",")).join("\n");
