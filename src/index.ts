import { readConfig, setUser } from "./config.js";

function main() {
    setUser("Max Rager");
    const data = readConfig();
    console.log(data);
}

main();
