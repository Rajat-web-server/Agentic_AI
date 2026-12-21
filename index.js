import 'dotenv/config'
import { Agent, run } from '@openai/agents'


const helloAgent = new Agent ({
      name: 'hello Agent',
      instructions: 'Say my Name!!'
})

run(helloAgent, 'Hey There, My name is Rajat')
    .then((result)=>{
        console.log(result.finalOutput);
    })
