const container = document.getElementById("userContainer");

async function fetchUsers() {
  try {
    container.innerHTML = "<p>Loading users...</p>";

    const res = await fetch("https://api.freeapi.app/api/v1/public/randomusers");
    const json = await res.json();

    console.log("API RESPONSE:", json);

    // 🔥 MOST ROBUST EXTRACTION
    let users = [];

    if (Array.isArray(json)) {
      users = json;
    } 
    else if (Array.isArray(json?.data)) {
      users = json.data;
    } 
    else if (Array.isArray(json?.data?.data)) {
      users = json.data.data;
    } 
    else if (Array.isArray(json?.data?.data?.users)) {
      users = json.data.data.users;
    } 
    else if (Array.isArray(json?.data?.results)) {
      users = json.data.results;
    }

    console.log("EXTRACTED USERS:", users);

    if (!users.length) {
      throw new Error("Users array is empty or not found");
    }

    renderUsers(users);

  } catch (err) {
    console.error(err);
    container.innerHTML = "<p style='color:red'>No users found 😢</p>";
  }
}

function renderUsers(users) {
  container.innerHTML = "";

  users.forEach(user => {
    const card = document.createElement("div");
    card.className = "card";

    const name =
      `${user?.name?.first || ""} ${user?.name?.last || ""}`.trim();

    const image =
      user?.picture?.large ||
      user?.picture ||
      "https://via.placeholder.com/100";

    card.innerHTML = `
      <img src="${image}" />
      <h3>${name || "No Name"}</h3>
      <p>${user?.email || "No Email"}</p>
    `;

    container.appendChild(card);
  });
}

fetchUsers();