// Marichi Labs syncs WhatsApp conversation data to its HRM module for agent productivity tracking. 
// The sync must fetch daily chat summaries from the messaging API, then batch-enrich them with employee records 
// from the HR database, and finally write performance metrics to a time-series store.

// Givens:

// fetchChatSummaries(date) returns a Promise resolving to an array of {chatId, agentId, messageCount}
// getEmployeeDetails(agentId) returns a Promise resolving to {department, hireDate}
// writeMetrics(record) returns a Promise that resolves when a single metric is persisted
// All 10,000+ daily records must be processed without exceeding 50 concurrent DB connections
// Task: Write the pseudocode for syncDailyMetrics(date) that orchestrates this pipeline with proper concurrency control,
// error handling for individual record failures, and ensures all writes complete before the function resolves.



try{
    
   
    async function syncDailyMetrics(date){
        const {chatId,agentId,messageCount}=await fetchChatSummaries(date)

        const {dept,hireDate}=await getEmployeeDetails(agentId)

        const batch
    }



}catch(e){

}