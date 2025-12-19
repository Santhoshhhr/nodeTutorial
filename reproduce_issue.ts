
import { random, authentication } from "./src/helpers/index";

const runTest = () => {
    console.log("--- Reproduction Test ---");
    const password = "password123";
    const salt = random();

    console.log("Password:", password);
    console.log("Salt:", salt);

    const hash1 = authentication(salt, password);
    console.log("Hash 1 (Register):", hash1);

    const hash2 = authentication(salt, password);
    console.log("Hash 2 (Login):", hash2);

    if (hash1 === hash2) {
        console.log("SUCCESS: Hashes match.");
    } else {
        console.log("FAILURE: Hashes do not match.");
    }
    console.log("-------------------------");
}

runTest();
