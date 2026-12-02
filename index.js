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
    
    return input.filter(i=>i.customerId!=null && i.messages>0).map((i)=>{
        return{
        sessionId:i.sessionId,
        customerId:i.customerId,
        engagmentscore:i.messages*10}
    })
    
}

//prices=[100,200,300]
function filterprice(input){
    return input.map((i)=>{
        return {
            original:i,
            aftergst:i*1.18
        }
    })
}

function agg(input){
    return input.reduce((i,p)=>{
        return i+p;
    },0)
}



