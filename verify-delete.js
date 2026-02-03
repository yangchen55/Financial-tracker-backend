
// import fetch from 'node-fetch'; // Using global fetch

const BASE_URL = 'http://localhost:3000/api/v1';

async function run() {
    try {
        // 1. Signup a temp user
        const email = `test-${Date.now()}@test.com`;
        const signupRes = await fetch(`${BASE_URL}/auth/signup`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: email,
                username: "testuser",
                password: "password123"
            })
        });
        const signupData = await signupRes.json();

        // 2. Login to get token (if signup doesn't return it logic might vary, usually assumes login flow)
        // Check if signup returns success or if we need to login

        const loginRes = await fetch(`${BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                email: email,
                password: "password123"
            })
        });
        const loginData = await loginRes.json();

        if (loginData.status !== 'success') {
            console.error("Login failed", loginData);
            return;
        }

        const token = loginData.accessJWT; // Based on jwt response usually
        // Let's verify token key from rest.http or similar? No, I'll print loginData to be sure if it fails.
        // Actually, let's assume standard response or check it.
        // Looking at file 14 (authControllers), it sends { status: "success", message, accessJWT }

        const headers = {
            'Content-Type': 'application/json',
            'Authorization': token
        };

        // 3. Create 2 transactions
        const tTemp = {
            type: "income",
            amount: 100,
            tDate: "2026-02-03",
            description: "Test T"
        };

        const t1 = await fetch(`${BASE_URL}/transactions`, { method: 'POST', headers, body: JSON.stringify(tTemp) }).then(r => r.json());
        console.log("Create T1 response:", JSON.stringify(t1, null, 2));
        const t2 = await fetch(`${BASE_URL}/transactions`, { method: 'POST', headers, body: JSON.stringify(tTemp) }).then(r => r.json());
        console.log("Create T2 response:", JSON.stringify(t2, null, 2));

        let id1 = t1.transaction?._id || t1.transaction?.insertedId;
        let id2 = t2.transaction?._id || t2.transaction?.insertedId;

        if (!id1 || !id2) {
            console.error("Could not get IDs");
            // try to fetch all transactions to get IDs
            const getAll = await fetch(`${BASE_URL}/transactions`, { headers }).then(r => r.json());
            console.log("All transactions:", JSON.stringify(getAll, null, 2));
            if (getAll.transactions && getAll.transactions.length >= 2) {
                id1 = getAll.transactions[0]._id;
                id2 = getAll.transactions[1]._id;
            } else {
                return;
            }
        }

        console.log(`Created transactions: ${id1}, ${id2}`);

        // 4. Delete them
        const deleteRes = await fetch(`${BASE_URL}/transactions`, {
            method: 'DELETE',
            headers,
            body: JSON.stringify({ transactionIds: [id1, id2] })
        });
        const deleteData = await deleteRes.json();
        console.log("Delete response:", deleteData);

        if (deleteData.status === 'success' && deleteData.message.includes('2 transactions deleted')) {
            console.log("SUCCESS: Deleted multiple transactions.");
        } else {
            console.error("FAILURE: Response did not match expected.", deleteData);
        }

    } catch (e) {
        console.error("Error in verification:", e);
    }
}

run();
