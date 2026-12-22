import 'dotenv/config'
import {Agent, run, tool} from '@openai/agents'
import {z} from 'zod'
import axios  from 'axios';




const getWeatherTool = tool({
    name: 'get_weather',
    description:'return the current weather information for the given city',
    parameters: z.object({
        city: z.string().describe('name of the city'),
    }),
    execute: async function ({city}) {
        const url = `https://wttr.in/${city.toLowerCase()}?format=%C+%t`;
        const response = await axios.get(url, {responseType:'text'})
        console.log("response data : ",response.data);
        return `the weather of the ${city} is ${response.data} `;
    }
});

const weather_agent= new Agent({
    name:'Weather Agent',
    instructions:'You are an weather agent that provides weather to the user with respect to the location',
    tools:[getWeatherTool]
});

async function main(query='') {
    const result = await run(weather_agent, query);
    console.log(`Result: `, result.finalOutput);
}

main('what is the weather report of Delhi');