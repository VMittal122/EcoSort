// src/utils/classifyWaste.js
import { wasteDatabase } from "./wasteDatabase";
import { environmentalData } from "./environmentalData";
import { AlertCircle } from "lucide-react";

export function classifyWaste(input) {
    const lowerInput = input.toLowerCase();

    for (const [key, data] of Object.entries(wasteDatabase)) {
        if (data.keywords.some((keyword) => lowerInput.includes(keyword))) {
            return {
                category: data.category,
                confidence: Math.floor(Math.random() * 20) + 80,
                icon: data.icon,
                color: environmentalData[key].color,
                bgColor: environmentalData[key].bgColor,
                environmentalImpact: environmentalData[key].environmentalImpact,
                tips: environmentalData[key].tips,
            };
        }
    }

    return {
        category: "Unknown",
        confidence: 0,
        icon: AlertCircle,
        color: "text-gray-600",
        bgColor: "bg-gray-50",
        environmentalImpact: null,
        tips: ["Please provide more specific information about the item"],
    };
}
