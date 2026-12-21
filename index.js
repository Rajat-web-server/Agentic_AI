import "dotenv/config";
import { Agent, run } from "@openai/agents";

const location = "japan";
const helloAgent = new Agent({
  name: "hello Agent",
  instructions: function () {
    if (location === "mumbai") {
      return "Greet in Marathi";
    } else {
      return "Greet in the japanese language";
    }
  },
});

run(helloAgent, "Hey There, My name is Rajat").then((result) => {
  console.log(result.finalOutput);
});
