## Project Title: AD 311 Technical Interview Prep: Ticketing System Simulation
#### By: Amde Wubshet

### FAQ: 
- Time Complexity: O(n log n) (Linearithmic time). 
- Space Complexity: 1(n) (Constant Space).

#### How does the script work? 
- The script requires an input of arrays representing a yearly growth percentage of a company's revenue in non-decreasing order, and returns the same array with each entry representing the squared growth percentages (also sorted in non-decreasing order.)  
    - The first part of the function executes a for loop that reiterates for the length of the input array. Each element gets multiplied into itself, representing a integer being squared.  
    - The second part of the function is what's being returned, as the .sort() method arranges the returned array in a non-decreasing order.

### Test Cases: 
- testcase1 = [-5, -2, 0, 3, 10] // Expected Output: [0, 4, 9, 25, 100]
- testcase2 = [-8, -3, 2, 4, 12] // Expected Output: [4, 9, 16, 64, 144]
- testcase3 = [-8.43, -3.8, 0.2, 2.3, 19.2] // Expected Output: [0.04, 5.29, 14.44, 71.0649, 368.64]

### Edge Cases: 
- edgecase1 = [-(5 ** (1/2)), -(2 ** (1/2)), 0 ** (1/2), 3 ** (1/2), 10 ** (1/2)] // Expected Output: [0, 2, 3, 5, 10]
- edgecase2 = ["-2", "0", "5", "8"] // Expected Output: [0, 4, 25, 64] 
- edgecase3 = 3 // Expected Output: Error  

### Flowchart
![alt text](https://github.com/amdemw206-coder/FinacialGrowthFunction_AD311/blob/main/screenshots/TIPW6.drawio.png)




