// src/utils/wasteDatabase.js
import { Recycle, Leaf, Trash2 } from "lucide-react";

export const wasteDatabase = {
    recyclable: {
        keywords: [
            'plastic bottle', 'water bottle', 'soda bottle', 'glass bottle', 
            'aluminum can', 'soda can', 'beer can', 'paper', 'cardboard', 
            'newspaper', 'magazine', 'metal can', 'tin can', 'steel can', 
            'glass jar', 'plastic container', 'milk carton', 'cereal box', 
            'wine bottle', 'yogurt container', 'shampoo bottle', 'detergent bottle', 
            'office paper', 'notebook'
        ],
        icon: Recycle,
        category: 'Recyclable'
    },
    compostable: {
        keywords: [
            'apple core', 'banana peel', 'orange peel', 'vegetable scraps', 
            'fruit scraps', 'coffee grounds', 'tea bags', 'eggshells', 'bread', 
            'pasta', 'rice', 'lettuce', 'tomato', 'onion', 'potato peel', 
            'carrot', 'broccoli', 'leaves', 'grass clippings', 'flower', 
            'plant', 'food waste', 'organic waste'
        ],
        icon: Leaf,
        category: 'Compostable'
    },
    trash: {
        keywords: [
            'plastic bag', 'styrofoam', 'cigarette butt', 'diapers', 
            'cat litter', 'broken glass', 'mirrors', 'ceramics', 'light bulb', 
            'batteries', 'electronics', 'medical waste', 'hazardous material', 
            'paint', 'chemicals', 'rubber', 'leather', 'mixed materials'
        ],
        icon: Trash2,
        category: 'General Waste'
    }
};
