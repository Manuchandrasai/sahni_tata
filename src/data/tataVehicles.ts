// Tata Vehicles Data - Organized by Category and Subcategory
// Specs and catalogue details can be added later

export interface Vehicle {
  id: number;
  name: string;
  category: string;
  subcategory: string;
  images: string[];
  description: string;
  price?: string;
  specs: {
    engine?: string;
    power?: string;
    torque?: string;
    transmission?: string;
    fuelType?: string;
    mileage?: string;
    seating?: string;
    payload?: string;
    length?: string;
    width?: string;
    height?: string;
    wheelbase?: string;
    fuelTank?: string;
    cargoVolume?: string;
    gvw?: string;
    maxSpeed?: string;
    groundClearance?: string;
    loadBody?: string;
    minTcr?: string;
    steering?: string;
    brakes?: string;
    suspensionFront?: string;
    suspensionRear?: string;
    tyres?: string;
    warranty?: string;
    gradeability?: string;
    frontTrack?: string;
    rearTrack?: string;
  };
  features: string[];
  variants?: string[];
  size?: 'small' | 'large' | 'medium';
  popular?: boolean;
}

// Helper function to generate image paths based on folder structure
const getImagePaths = (category: string, subcategory: string, count: number): string[] => {
  const basePath = '/images/sahni_vehicles/tata';
  const images: string[] = [];
  
  // Map subcategory names to actual folder names (handle mismatches)
  const folderNameMap: { [key: string]: string } = {
    'Ace EV 1000': 'Ace _EV_1000', // Actual folder: "Ace _EV_1000" (space + underscore + EV + underscore + 1000)
    'Yodha 1200': 'Yodha_1200', // Actual folder uses underscore instead of space
    'Yodha 1700': 'Yodha_1700', // Actual folder uses underscore instead of space
    'Yodha 2.0': 'Yodha_2.0', // Actual folder uses underscore instead of space
  };
  
  // Get the actual folder name (use mapped name if exists, otherwise use subcategory as-is)
  // Note: Ace HT+ folder name matches subcategory, so no mapping needed
  const actualFolderName = folderNameMap[subcategory] || subcategory;
  
  // Handle special case for ace_pro_petrol which has custom image names
  if (subcategory === 'ace_pro_petrol') {
    return [
      `${basePath}/tata_ace/ace_pro_petrol/ace_patrol1.png`,
      `${basePath}/tata_ace/ace_pro_petrol/Group 51_0.png`,
      `${basePath}/tata_ace/ace_pro_petrol/Group 52.png`,
      `${basePath}/tata_ace/ace_pro_petrol/Group 53.png`,
      `${basePath}/tata_ace/ace_pro_petrol/tata-ace-pro-small-img_0.png`,
    ];
  }
  
  // Handle special case for Yodha Single Cab which has a .jpeg file
  if (subcategory === 'Yodha Single Cab') {
    return [
      `${basePath}/tata_yodha/Yodha Single Cab/1.png`,
      `${basePath}/tata_yodha/Yodha Single Cab/2.jpeg`,
    ];
  }
  
  // Handle special case for Winger cargo (different folder name)
  if (subcategory === 'Winger cargo') {
    return [
      `${basePath}/tata_yodha/Winger cargo/1.png`,
    ];
  }
  
  // Standard numbering: 1.png, 2.png, etc.
  // Use actualFolderName which handles folder name mismatches
  for (let i = 1; i <= count; i++) {
    images.push(`${basePath}/${category}/${actualFolderName}/${i}.png`);
  }
  
  return images;
};

// All Tata Vehicles - loaded from JSON
let vehiclesCache: Vehicle[] | null = null;

export const loadVehicles = async (): Promise<Vehicle[]> => {
  if (vehiclesCache) {
    return vehiclesCache;
  }
  try {
    const response = await fetch('/vehicles.json');
    const data = await response.json();
    vehiclesCache = data.vehicles || [];
    return vehiclesCache;
  } catch (error) {
    console.error('Error loading vehicles:', error);
    return [];
  }
};

// For backward compatibility, export a function that returns vehicles
export const getTataVehicles = async (): Promise<Vehicle[]> => {
  return await loadVehicles();
};

// Synchronous access - will be empty until loaded
export let tataVehicles: Vehicle[] = [];

// Helper function to get vehicle by ID
export const getVehicleById = async (id: number): Promise<Vehicle | null> => {
  const vehicles = await loadVehicles();
  return vehicles.find(v => v.id === id) || null;
};

// Helper function to get vehicles by category
export const getVehiclesByCategory = async (category: string): Promise<Vehicle[]> => {
  const vehicles = await loadVehicles();
  return vehicles.filter(v => v.category === category);
};

// Helper function to get vehicles by subcategory
export const getVehiclesBySubcategory = async (subcategory: string): Promise<Vehicle[]> => {
  const vehicles = await loadVehicles();
  return vehicles.filter(v => v.subcategory === subcategory);
};

// Get all unique categories
export const getCategories = async (): Promise<string[]> => {
  const vehicles = await loadVehicles();
  const categories = new Set(vehicles.map(v => v.category));
  return Array.from(categories);
};

// Get all unique subcategories for a category
export const getSubcategories = async (category: string): Promise<string[]> => {
  const vehicles = await loadVehicles();
  const subcategories = new Set(
    vehicles
      .filter(v => v.category === category)
      .map(v => v.subcategory)
  );
  return Array.from(subcategories);
};

