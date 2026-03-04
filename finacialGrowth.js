
function calculateGrowth(growthPercentages){
    for(i = 0; i < growthPercentages.length; i++){
        growthPercentages[i] = growthPercentages[i] * growthPercentages[i] 
    }
    return growthPercentages.sort((a, b) => a - b)
} 

