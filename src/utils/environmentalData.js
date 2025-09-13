// src/utils/environmentalData.js
export const environmentalData = {
    recyclable: {
        color: "text-green-600",
        bgColor: "bg-green-50",
        environmentalImpact: "Recycling reduces landfill waste and saves energy.",
        tips: [
            "Rinse containers before recycling",
            "Remove caps if required by local guidelines",
            "Avoid recycling hazardous material containers",
        ],
    },
    compostable: {
        color: "text-yellow-600",
        bgColor: "bg-yellow-50",
        environmentalImpact:
            "Composting returns nutrients to the soil and cuts methane emissions.",
        tips: [
            "Mix with dry leaves for better compost",
            "Turn compost pile regularly",
            "Don’t compost diseased plants",
        ],
    },
    trash: {
        color: "text-red-600",
        bgColor: "bg-red-50",
        environmentalImpact:
            "Trash often ends up in landfills or oceans, harming ecosystems.",
        tips: [
            "Dispose in household waste bin",
            "Check special disposal for electronics",
            "Choose reusable alternatives in future",
        ],
    },
};
