const BASE_URL = "http://localhost:4000";

async function login(email, password) {
  try {
    const response = await fetch(`${BASE_URL}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log(response.status, data.message);
      return null;
    }

    return data;
  } catch (error) {
    console.log("Network error:", error.message);
    return null;
  }
}
// async function getPatients(token) {
//   try {
//     const response = await fetch(`${BASE_URL}/patients`, {
//       headers: { Authorization: `Bearer ${token}` },
//     });

//     const data = await response.json();

//     if (!response.ok) {
//       console.log(response.status, data.message);
//       return null;
//     }

//     return data;
//   } catch (error) {
//     console.log("Network error:", error.message);
//     return null;
//   }
// }
// async function main() {
//   const session = await login("reception@clinic.com", "Reception123");
//   console.log(session);
// }

// main();

// const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// async function main() {
//   const session = await login("reception@clinic.com", "Reception123");
//   if (!session) return;

//   const first = await getPatients(session.accessToken);
//   console.log(first?.meta);

//   console.log("Waiting 61 seconds...");
//   await sleep(61000);

//   await getPatients(session.accessToken);
// }

// main();

async function createPatient(token, patient) {
  try {
    const response = await fetch(`${BASE_URL}/patients`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(patient),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log(response.status, data.message, data.errors);
      return null;
    }

    return data;
  } catch (error) {
    console.log("Network error:", error.message);
    return null;
  }
}

async function deletePatient(token, id) {
  try {
    const response = await fetch(`${BASE_URL}/patients/${id}`, {
      method: "DELETE",
      headers: { Authorization: `Bearer ${token}` },
    });

    if (!response.ok) {
      const data = await response.json();
      console.log(response.status, data.message);
      return false;
    }
    console.log(`Patient with ID ${id} deleted successfully.`);
    return true;
  } catch (error) {
    console.log("Network error:", error.message);
    return false;
  }
}

// async function main() {
//   const session = await login("admin@clinic.com", "Admin123");
//   if (!session) return;
//   const token = session.accessToken;

//   // wrong phone
//   await createPatient(token, { name: "Sara Ali", age: 29, phone: "123" });

//   // correct data
//   const patient = await createPatient(token, {
//     name: "Sara Ali",
//     age: 29,
//     phone: "01012345678",
//   });
//   console.log(patient);

//   if (patient) await deletePatient(token, patient.id);
// }

// main();

async function refreshTokens(session) {
  try {
    const response = await fetch(`${BASE_URL}/auth/refresh`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ refreshToken: session.refreshToken }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.log(response.status, data.message);
      return false;
    }

    // save the new tokens
    session.accessToken = data.accessToken;
    session.refreshToken = data.refreshToken;
    return true;
  } catch (error) {
    console.log("Network error:", error.message);
    return false;
  }
}

async function getPatientsAuto(session) {
  try {
    const send = () =>
      fetch(`${BASE_URL}/patients`, {
        headers: { Authorization: `Bearer ${session.accessToken}` },
      });

    let response = await send();

    if (response.status === 401) {
      console.log("Token expired, refreshing...");
      const refreshed = await refreshTokens(session);
      if (!refreshed) return null;
      response = await send(); // try again once
    }

    const data = await response.json();

    if (!response.ok) {
      console.log(response.status, data.message);
      return null;
    }

    return data;
  } catch (error) {
    console.log("Network error:", error.message);
    return null;
  }
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function main() {
  const session = await login("reception@clinic.com", "Reception123");
  if (!session) return;

  const first = await getPatientsAuto(session);
  console.log(first?.meta);
  console.log(first);

  console.log("Waiting 61 seconds...");
  await sleep(61000);

  const second = await getPatientsAuto(session);
  console.log(second?.meta);
  console.log(second);
}
main();