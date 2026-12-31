// const res = await fetch("https://dummyjson.com/users/add", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ firstName: "Sara", lastName: "Ali" }),
// });
// const newUser = await res.json();
// await fetch("https://dummyjson.com/users/1", {
//   method: "PATCH",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ lastName: "Updated" }),
// });
// await fetch("https://dummyjson.com/users/1", { method: "DELETE" });
// //كل واحدة منهم لازم تعمليلها response.ok وtry/catch زي اللي عملتيه.
// /*
// 3. الـ Headers والـ Token
// Content-Type: application/json يعني "الـ body اللي بعتهولك JSON".
// Authorization: Bearer <token> هو اللي بيثبت إنك مسجلة دخول.
// */
// // 1) Login: بنبعت البيانات ونستلم token
// const res = await fetch("https://dummyjson.com/auth/login", {
//   method: "POST",
//   headers: { "Content-Type": "application/json" },
//   body: JSON.stringify({ username: "emilys", password: "emilyspass" }),
// });
// const { accessToken } = await res.json();

// // 2) نستخدمه في أي request محمي
// const me = await fetch("https://dummyjson.com/auth/me", {
//   headers: { Authorization: `Bearer ${accessToken}` },
// });
const BASE_URL = "https://dummyjson.com";

// دالة مشتركة عشان منكررش try/catch
async function request(path, options = {}) {
  try {
    const response = await fetch(BASE_URL + path, options);

    if (!response.ok) {
      console.log("Request failed, status:", response.status);
      return null;
    }

    return await response.json();
  } catch (error) {
    console.log("Error:", error.message);
    return null;
  }
}

function addUser(user) {
  return request("/users/add", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(user),
  });
}

function updateUser(id, data) {
  return request(`/users/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
}

function deleteUser(id) {
  return request(`/users/${id}`, { method: "DELETE" });
}

function login(username, password) {
  return request("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ username, password }),
  });
}

function getMe(token) {
  return request("/auth/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
}

async function main() {
  console.log(await addUser({ firstName: "Sara", lastName: "Ali" }));
  console.log(await updateUser(1, { lastName: "Hassan" }));
  console.log(await deleteUser(1));

  const user = await login("emilys", "emilyspass");
  // if (user) console.log(await getMe(user.accessToken));
  if (user) {
  console.log("token:", user.accessToken);
  const me = await getMe(user.accessToken);
  if (me) console.log("welcome , token is correct", me.firstName + " " + me.lastName);
}

  // await getMe("wrong-token"); // هنا هيطبع الـ status
}

main();