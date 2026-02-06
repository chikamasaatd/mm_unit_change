export const UNIT_DATA = {
    mass: {
        units: [
            { id: 'kyattha', name: 'Kyattha (Tical)', factor: 16.3293, target: 'g' },
            { id: 'peittha', name: 'Peittha (Viss)', factor: 1.63293, target: 'kg' }
        ],
        metric: [
            { id: 'g', name: 'Grams (g)', factor: 1 },
            { id: 'kg', name: 'Kilograms (kg)', factor: 1000 }
        ]
    },
    length: {
        units: [
            { id: 'letthit', name: 'Let thit', factor: 1.905, target: 'cm' },
            { id: 'htwa', name: 'Htwa', factor: 22.86, target: 'cm' },
            { id: 'taung', name: 'Taung', factor: 45.72, target: 'cm' },
            { id: 'lan', name: 'Lan', factor: 1.8288, target: 'm' }
        ],
        metric: [
            { id: 'cm', name: 'Centimeters (cm)', factor: 1 },
            { id: 'm', name: 'Meters (m)', factor: 100 },
            { id: 'km', name: 'Kilometers (km)', factor: 100000 }
        ]
    },
    volume: {
        units: [
            { id: 'pyae', name: 'Pyi', factor: 2.557, target: 'L' },
            { id: 'tin', name: 'Tin (Basket)', factor: 40.914, target: 'L' }
        ],
        metric: [
            { id: 'ml', name: 'Milliliters (ml)', factor: 0.001 },
            { id: 'l', name: 'Liters (L)', factor: 1 }
        ]
    }
};
