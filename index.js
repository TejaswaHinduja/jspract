// const rawLogs = [
//   { sessionId: 's1', messages: 45, customerId: null, timestamp: '2024-01-15' },
//   { sessionId: 's2', messages: 120, customerId: 'C556', timestamp: '2024-01-16' },
//   { sessionId: 's3', messages: 0, customerId: 'C201', timestamp: '2024-01-16' },
//   { sessionId: 's4', messages: 78, customerId: 'C556', timestamp: '2024-01-17' }
// ]
// Task: Write pseudo-code that returns an array of valid session summaries. 
// Filter out sessions with zero messages or missing customerId. 
// For each valid session, compute engagementScore = messages × 10 and 
// return objects with sessionId, customerId, and engagementScore.

function filterlogs(input){
    for(let i=0;i<input.length;i++){
        if(input[i].customerId==null || input[i].messages==0){
            input[i].remove();
        }
    }
    for(let i=0;i<input.length;i++){
        let engagementScore=input[i].messages*10;
        input[i].push(engagementScore)
        // return {
        //     sessionId:input.sessionId,
        //     customerId:input.customerId,
        //     engagementScore
        // }
    }
    
}