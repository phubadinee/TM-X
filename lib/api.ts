export interface Measurement {
    id: number;
    measurement_id: string;
    number_alpl: number;
    value_x: number;
    value_y: number;
    result: "PASS" | "FAIL";
    image_path: string;
    timestamp: string;
    // Part Details
    part_number: string;
    handler: string;
    description: string;
    vendor: string;
    nominal_x: number;
    nominal_y: number;
    upper_tol: number;
    lower_tol: number;
    po_number: number;
    owner: string;
}

const API_BASE_URL = "http://localhost:4000";

export async function getMeasurements(): Promise<Measurement[]> {
    const response = await fetch(`${API_BASE_URL}/measurements`, {
        cache: "no-store",
    });
    if (!response.ok) {
        throw new Error("Failed to fetch measurements");
    }
    return response.json();
}
